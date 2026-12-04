import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { MediaAssetRecord, MediaFolder } from '../shared/catalogTypes';
import { auth, storage } from './firebase';
import { registerMediaAsset } from './firestoreService';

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
      const targetMime = file.type === 'image/png' ? 'image/png' : 'image/webp';
      canvas.toBlob(
        (compressed) => {
          if (compressed && compressed.size > 0 && (compressed.size <= file.size || file.size > 2_000_000)) {
            const cleanBase = file.name.replace(/\.[^.]+$/, '');
            const ext = targetMime === 'image/png' ? 'png' : 'webp';
            resolve({
              blob: compressed,
              mimeType: targetMime,
              fileName: `${cleanBase}.${ext}`,
            });
          } else {
            resolve({ blob: file, mimeType: file.type, fileName: file.name });
          }
        },
        targetMime,
        0.82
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

async function tryFirebaseStorageUpload(
  blob: Blob,
  folder: MediaFolder,
  fileName: string,
  mimeType: string,
  onProgress?: (pct: number) => void
): Promise<{ url: string; storagePath: string } | null> {
  try {
    const safeName = fileName.replace(/[^a-zA-Z0-9._\-]/g, '_');
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const storageRef = ref(storage, storagePath);
    const task = uploadBytesResumable(storageRef, blob, { contentType: mimeType });

    return await new Promise((resolve) => {
      const timeout = setTimeout(() => {
        try {
          task.cancel();
        } catch {
          // ignore
        }
        resolve(null);
      }, 6000);

      task.on(
        'state_changed',
        (snapshot) => {
          if (snapshot.totalBytes > 0) {
            const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
            onProgress?.(Math.min(pct, 95));
          }
        },
        () => {
          clearTimeout(timeout);
          resolve(null);
        },
        async () => {
          clearTimeout(timeout);
          try {
            const url = await getDownloadURL(task.snapshot.ref);
            resolve({ url, storagePath });
          } catch {
            resolve(null);
          }
        }
      );
    });
  } catch {
    return null;
  }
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

  onProgress?.(10);
  const optimized = await optimizeImageBlob(file);
  onProgress?.(25);

  // Attempt Firebase Storage first, seamlessly fallback to authenticated server media storage
  const firebaseUpload = await tryFirebaseStorageUpload(
    optimized.blob,
    folder,
    optimized.fileName,
    optimized.mimeType,
    onProgress
  );

  let finalUrl = firebaseUpload?.url || '';
  let storagePath = firebaseUpload?.storagePath || '';

  if (!finalUrl) {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('Session administrateur requise pour téléverser une image.');
    }
    const idToken = await user.getIdToken();
    const dataBase64 = await blobToBase64(optimized.blob);
    onProgress?.(60);

    const res = await fetch('/api/media/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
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
    finalUrl = data.url;
    storagePath = data.storagePath || '';
  }

  onProgress?.(90);
  const assetRecord = await registerMediaAsset({
    url: finalUrl,
    storagePath,
    fileName: optimized.fileName,
    folder,
    mimeType: optimized.mimeType,
    sizeBytes: optimized.blob.size,
    uploadedBy: auth.currentUser?.email || 'admin',
  });

  onProgress?.(100);

  return {
    url: finalUrl,
    storagePath,
    sizeBytes: optimized.blob.size,
    mimeType: optimized.mimeType,
    assetRecord,
  };
}

export async function deleteUploadedFileIfLocal(storagePath?: string): Promise<void> {
  if (!storagePath || storagePath.includes('/')) return;
  const user = auth.currentUser;
  if (!user) return;
  try {
    const idToken = await user.getIdToken();
    await fetch(`/api/media/${encodeURIComponent(storagePath)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${idToken}` },
    });
  } catch {
    // Non-fatal cleanup
  }
}
