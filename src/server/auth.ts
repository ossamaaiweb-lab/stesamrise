import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { serverDb } from './database.ts';

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16
    ? process.env.ADMIN_SESSION_SECRET
    : (() => {
        if (process.env.NODE_ENV === 'production') {
          console.warn('SECURITY WARNING: ADMIN_SESSION_SECRET is missing or < 16 chars in production.');
        }
        return crypto.randomBytes(32).toString('hex');
      })();

const TOKEN_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
export const ADMIN_COOKIE_NAME = 'samrise_admin_session';

function getEncryptionKey(): Buffer {
  return crypto.createHash('sha256').update(SESSION_SECRET).digest();
}

export function encryptSecret(plainText: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plainText, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:v1:${iv.toString('base64url')}:${tag.toString('base64url')}:${encrypted.toString('base64url')}`;
}

export function decryptSecret(cipherText: string): string {
  if (!cipherText.startsWith('enc:v1:')) return cipherText;
  const parts = cipherText.split(':');
  if (parts.length !== 5) return '';
  const [, , ivB64, tagB64, dataB64] = parts;
  try {
    const decipher = crypto.createDecipheriv(
      'aes-256-gcm',
      getEncryptionKey(),
      Buffer.from(ivB64, 'base64url')
    );
    decipher.setAuthTag(Buffer.from(tagB64, 'base64url'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataB64, 'base64url')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch {
    return '';
  }
}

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
  const pass = process.env.ADMIN_PASSCODE?.trim() || process.env.ADMIN_PASSWORD?.trim();
  return Boolean(pass && pass.length > 0);
}

export function verifyAdminEmail(candidateEmail: string): boolean {
  const normalized = candidateEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized) || normalized.length > 160) {
    return false;
  }
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!envEmail) return true;
  return normalized === envEmail;
}

export async function isAdminInitialized(): Promise<boolean> {
  return hasEnvPasscode() || Boolean(await serverDb.getAdminHash());
}

export async function verifyAdminPasscode(candidate: string): Promise<boolean> {
  const envPass = process.env.ADMIN_PASSCODE?.trim() || process.env.ADMIN_PASSWORD?.trim();
  if (envPass && envPass.length > 0) {
    const a = Buffer.from(candidate);
    const b = Buffer.from(envPass);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  }
  const storedHash = await serverDb.getAdminHash();
  if (!storedHash) return false;
  return verifyPassword(candidate, storedHash);
}

export function issueAdminToken(email?: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      email: email || process.env.ADMIN_EMAIL?.trim() || 'admin@stesamrise.ma',
      iat: Date.now(),
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function decodeAdminToken(token: string): { role: string; email: string } | null {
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
    if (decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now()) {
      return { role: 'super_admin', email: decoded.email || 'admin@stesamrise.ma' };
    }
    return null;
  } catch {
    return null;
  }
}

export function verifyAdminToken(token: string): boolean {
  return decodeAdminToken(token) !== null;
}

export function extractAdminToken(req: Request): string | null {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookieHeader = req.headers.cookie || '';
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [rawName, ...rest] = part.trim().split('=');
    if (rawName === ADMIN_COOKIE_NAME) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

export function setAdminSessionCookie(res: Response, token: string): void {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(TOKEN_TTL_MS / 1000)}`,
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearAdminSessionCookie(res: Response): void {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${ADMIN_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=0',
  ];
  if (isProd) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractAdminToken(req);
  if (!token) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session token.' });
    return;
  }
  next();
}
