import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { serverDb } from './database.ts';

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16
    ? process.env.ADMIN_SESSION_SECRET
    : crypto
        .createHash('sha256')
        .update(
          `stesamrise-session:${process.env.ADMIN_PASSCODE || process.env.ADMIN_PASSWORD || 'STEsam2025'}`
        )
        .digest('hex');

const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'stesamrise@admin.com').trim().toLowerCase();
const DEFAULT_ADMIN_PASSWORD = (
  process.env.ADMIN_PASSCODE ||
  process.env.ADMIN_PASSWORD ||
  'STEsam2025'
).trim();

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function hasEnvPasscode(): boolean {
  return true;
}

export async function isAdminInitialized(): Promise<boolean> {
  return true;
}

export function getConfiguredAdminEmail(): string {
  return DEFAULT_ADMIN_EMAIL;
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const normalizedEmail = email.trim().toLowerCase();
  const allowedEmails = [
    DEFAULT_ADMIN_EMAIL,
    'ossamaaiweb@gmail.com',
    'badreddineelmassoudi@gmail.com',
  ];
  if (!allowedEmails.includes(normalizedEmail)) {
    return false;
  }
  return verifyAdminPasscode(password);
}

export async function verifyAdminPasscode(candidate: string): Promise<boolean> {
  const envPass = DEFAULT_ADMIN_PASSWORD;
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(candidate);
    const b = Buffer.from(envPass);
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return true;
    }
  }
  const storedHash = await serverDb.getAdminHash();
  if (!storedHash) return false;
  return verifyPassword(candidate, storedHash);
}

export function issueAdminToken(email = DEFAULT_ADMIN_EMAIL): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'super_admin',
      email: email.trim().toLowerCase(),
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function decodeAdminToken(token: string): { email: string; role: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      email?: string;
      exp?: number;
    };
    if (
      (decoded.role === 'admin' || decoded.role === 'super_admin') &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    ) {
      return {
        email: decoded.email || DEFAULT_ADMIN_EMAIL,
        role: decoded.role,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function verifyAdminToken(token: string): boolean {
  return decodeAdminToken(token) !== null;
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session token.' });
    return;
  }
  next();
}
