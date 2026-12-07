import crypto from 'crypto';
import express, { Request, Response, Router } from 'express';
import fs from 'fs';
import path from 'path';
import { asyncHandler } from '../asyncHandler.ts';
import { requireAdminAuth } from '../auth.ts';
import { serverDb } from '../database.ts';
import { sanitizeString } from '../validators.ts';

export const mediaRouter = Router();

const UPLOAD_DIR = path.resolve(process.cwd(), 'public', 'uploads');
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function hasValidMagicBytes(buf: Buffer, mimeType: string): boolean {
  if (mimeType === 'image/jpeg') {
    return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mimeType === 'image/svg+xml') {
    const text = buf.toString('utf8').toLowerCase();
    return (
      text.includes('<svg') &&
      !/<script|<foreignobject|<iframe|<object|<embed|<animate|<set|javascript:|on[a-z]+\s*=/i.test(text)
    );
  }
  return false;
}

mediaRouter.use(express.json({ limit: '8mb' }));

mediaRouter.get(
  '/file/:fileName',
  asyncHandler(async (req: Request, res: Response) => {
    const rawName = sanitizeString(req.params.fileName, 140);
    if (!/^[a-z0-9\-]+\.(jpg|png|webp|svg)$/i.test(rawName)) {
      res.status(400).json({ error: 'Invalid media filename.' });
      return;
    }

    const asset = await serverDb.getMediaAsset(rawName);
    if (asset) {
      const buf = Buffer.from(asset.dataBase64, 'base64');
      res.setHeader('Content-Type', asset.mimeType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      if (asset.mimeType === 'image/svg+xml') {
        res.setHeader('Content-Security-Policy', 'sandbox');
      }
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.send(buf);
      return;
    }

    const localPath = path.resolve(UPLOAD_DIR, rawName);
    if (localPath.startsWith(UPLOAD_DIR + path.sep) && fs.existsSync(localPath)) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      if (rawName.toLowerCase().endsWith('.svg')) {
        res.setHeader('Content-Security-Policy', 'sandbox');
      }
      res.sendFile(localPath);
      return;
    }

    res.status(404).json({ error: 'Media file not found.' });
  })
);

mediaRouter.post(
  '/upload',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const mimeType = sanitizeString(body.mimeType, 80).toLowerCase();
    const folderRaw = sanitizeString(body.folder, 40).toLowerCase();
    const dataBase64 = typeof body.dataBase64 === 'string' ? body.dataBase64.trim() : '';

    const ext = MIME_TO_EXT[mimeType];
    if (!ext) {
      res.status(400).json({ error: 'Unsupported image format. Allowed: JPG, PNG, WEBP, SVG.' });
      return;
    }

    if (!dataBase64 || dataBase64.length > 7_500_000) {
      res.status(400).json({ error: 'Image payload missing or exceeds 5 MB limit.' });
      return;
    }

    const buffer = Buffer.from(dataBase64, 'base64');
    if (buffer.length === 0 || buffer.length > MAX_FILE_BYTES) {
      res.status(400).json({ error: 'Decoded image exceeds 5 MB maximum size.' });
      return;
    }

    if (!hasValidMagicBytes(buffer, mimeType)) {
      res.status(400).json({ error: 'Image file content does not match declared MIME type.' });
      return;
    }

    const safeFolder = ['products', 'categories', 'brands', 'homepage', 'general'].includes(folderRaw)
      ? folderRaw
      : 'general';

    const safeFileName = `${safeFolder}-${crypto.randomUUID()}.${ext}`;

    if (process.env.DATABASE_URL?.trim()) {
      await serverDb.saveMediaAsset({
        storagePath: safeFileName,
        mimeType,
        dataBase64,
      });
      res.status(201).json({
        url: `/api/media/file/${safeFileName}`,
        storagePath: safeFileName,
        sizeBytes: buffer.length,
        mimeType,
      });
      return;
    }

    try {
      ensureUploadDir();
      const resolvedDest = path.resolve(UPLOAD_DIR, safeFileName);
      if (!resolvedDest.startsWith(UPLOAD_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid file destination.' });
        return;
      }

      fs.writeFileSync(resolvedDest, buffer);

      res.status(201).json({
        url: `/uploads/${safeFileName}`,
        storagePath: safeFileName,
        sizeBytes: buffer.length,
        mimeType,
      });
    } catch {
      res.status(503).json({
        error:
          'Stockage serveur indisponible : veuillez configurer DATABASE_URL (Neon) dans Vercel.',
      });
    }
  })
);

mediaRouter.delete(
  '/:fileName',
  requireAdminAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const rawName = sanitizeString(req.params.fileName, 140);
    if (!/^[a-z0-9\-]+\.(jpg|png|webp|svg)$/i.test(rawName)) {
      res.status(400).json({ error: 'Invalid media filename.' });
      return;
    }

    if (process.env.DATABASE_URL?.trim()) {
      await serverDb.deleteMediaAsset(rawName);
      res.json({ ok: true });
      return;
    }

    ensureUploadDir();
    const targetPath = path.resolve(UPLOAD_DIR, rawName);
    if (!targetPath.startsWith(UPLOAD_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid path.' });
      return;
    }

    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  })
);
