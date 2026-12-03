import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { adminRouter } from './routes/adminRoutes.ts';
import { mediaRouter } from './routes/mediaRoutes.ts';
import { publicRouter } from './routes/publicRoutes.ts';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api/media', mediaRouter);
  app.use(express.json({ limit: '150kb' }));

  const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
  if (fs.existsSync(uploadsDir)) {
    app.use('/uploads', express.static(uploadsDir));
  }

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
