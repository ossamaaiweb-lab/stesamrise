import { MediaAssetRecord, MediaFolder } from '../shared/catalogTypes';
import { ADMIN_TOKEN_STORAGE_KEY, registerMediaAsset } from './apiService';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
]);

const MAX_INPUT_BYTES = 5 * 1024 * 1024; // 5 MB

export interface UploadResult {
  url: string;
  storagePath?: string;
  sizeBytes: number;
  mimeType: string;
  assetRecord: MediaAssetRecord;
}

async function optimizeImageBlob(
  file: File
): Promise<{ blob: Blob; mimeType: string; fileName: string }> {
  if (file.type === 'image/svg+xml') {
    return { blob: file, mimeType: 'image/svg+xml', fileName: file.name };
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1200;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({ blob: file, mimeType: file.type, fileName: file.name });
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const targetMime = 'image/webp';
      canvas.toBlob(
        (compressed) => {
          if (compressed && compressed.size > 0 && (compressed.size <= file.size || file.size > 1_500_000)) {
            const cleanBase = file.name.replace(/\.[^.]+$/, '');
            resolve({
              blob: compressed,
              mimeType: targetMime,
              fileName: `${cleanBase}.webp`,
            });
          } else {
            resolve({ blob: file, mimeType: file.type, fileName: file.name });
          }
        },
        targetMime,
        0.8
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ blob: file, mimeType: file.type, fileName: file.name });
    };

    img.src = objectUrl;
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read image bytes.'));
    reader.readAsDataURL(blob);
  });
}

export async function uploadOptimizedImage(
  file: File,
  folder: MediaFolder,
  onProgress?: (pct: number) => void
): Promise<UploadResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Format non pris en charge. Utilisez JPG, PNG, WebP ou SVG.');
  }
  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('La taille du fichier dépasse la limite de 5 Mo.');
  }

  const token =
    typeof window !== 'undefined' ? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) : null;
  if (!token) {
    throw new Error('Session administrateur requise pour téléverser une image.');
  }

  onProgress?.(15);
  const optimized = await optimizeImageBlob(file);
  onProgress?.(35);

  const dataBase64 = await blobToBase64(optimized.blob);
  onProgress?.(60);

  const res = await fetch('/api/media/upload', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      fileName: optimized.fileName,
      mimeType: optimized.mimeType,
      folder,
      dataBase64,
    }),
  });

  const rawText = await res.text();
  let data: {
    url?: string;
    storagePath?: string;
    sizeBytes?: number;
    error?: string;
  } = {};
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(`Erreur serveur (${res.status}) lors du téléversement de l’image.`);
  }

  if (!res.ok || !data.url) {
    throw new Error(data.error || `Échec du téléversement (${res.status}).`);
  }

  onProgress?.(90);
  const assetRecord = await registerMediaAsset({
    url: data.url,
    storagePath: data.storagePath || '',
    fileName: optimized.fileName,
    folder,
    mimeType: optimized.mimeType,
    sizeBytes: optimized.blob.size,
    uploadedBy: 'admin',
  });

  onProgress?.(100);

  return {
    url: data.url,
    storagePath: data.storagePath || '',
    sizeBytes: optimized.blob.size,
    mimeType: optimized.mimeType,
    assetRecord,
  };
}

export async function deleteUploadedFileIfLocal(storagePath?: string): Promise<void> {
  if (!storagePath || storagePath.includes('/')) return;
  const token =
    typeof window !== 'undefined' ? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) : null;
  if (!token) return;
  try {
    await fetch(`/api/media/${encodeURIComponent(storagePath)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Non-fatal cleanup
  }
}
