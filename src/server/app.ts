import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { adminRouter } from './routes/adminRoutes.ts';
import { mediaRouter } from './routes/mediaRoutes.ts';
import {
  publicRouter,
  renderProductShareHtml,
  renderRobotsTxt,
  renderSitemapXml,
} from './routes/publicRoutes.ts';

function createRateLimiter(windowMs: number, maxRequests: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (req: Request, res: Response, next: NextFunction) => {
    const ip =
      (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';
    const now = Date.now();
    const record = hits.get(ip);

    if (!record || record.resetAt <= now) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      if (hits.size > 5000) {
        for (const [k, v] of hits) {
          if (v.resetAt <= now) hits.delete(k);
        }
      }
      next();
      return;
    }

    if (record.count >= maxRequests) {
      res.status(429).json({ error: 'Too many requests. Please try again later.' });
      return;
    }

    record.count += 1;
    next();
  };
}

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  });

  app.use('/api/media', mediaRouter);
  app.use(express.json({ limit: '512kb' }));

  // Handle social crawler Open Graph & SEO file rewrites regardless of req.url
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (req.query.seoFile === 'sitemap' || req.path === '/sitemap.xml') {
      void renderSitemapXml(req, res).catch(next);
      return;
    }
    if (req.query.seoFile === 'robots' || req.path === '/robots.txt') {
      renderRobotsTxt(req, res);
      return;
    }
    if (typeof req.query.shareSlug === 'string' && req.query.shareSlug.trim()) {
      void renderProductShareHtml(req, res, req.query.shareSlug).catch(next);
      return;
    }
    next();
  });

  const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
  if (fs.existsSync(uploadsDir)) {
    app.use(
      '/uploads',
      express.static(uploadsDir, {
        setHeaders: (res, filePath) => {
          res.setHeader('X-Content-Type-Options', 'nosniff');
          if (filePath.toLowerCase().endsWith('.svg')) {
            res.setHeader('Content-Security-Policy', 'sandbox');
          }
        },
      })
    );
  }

  const authLimiter = createRateLimiter(15 * 60 * 1000, 20);
  const submitLimiter = createRateLimiter(15 * 60 * 1000, 30);

  app.use('/api/admin/login', authLimiter);
  app.use('/api/admin/bootstrap', authLimiter);
  app.use('/api/inquiries', submitLimiter);
  app.use('/api/quotes', submitLimiter);
  app.use('/api/whatsapp-orders', submitLimiter);

  app.use('/api', publicRouter);
  app.use('/api/admin', adminRouter);

  // Explicit JSON 404 for unknown API paths
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Safe JSON error handler
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Server error:', err.message);
    res.status(500).json({ error: 'Internal server error.' });
  });

  return app;
}
