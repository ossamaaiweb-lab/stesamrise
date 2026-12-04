import crypto from 'crypto';
import { NextFunction, Request, Response } from 'express';

const firebaseConfig = {
  projectId: process.env.FIREBASE_PROJECT_ID || 'gen-lang-client-0198873667',
  firestoreDatabaseId:
    process.env.FIREBASE_DATABASE_ID ||
    'ai-studio-atlasfixnergie-e5d8551c-3ac5-4cd9-9b3f-75240e52a0db',
};

const CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';
const BOOTSTRAPPED_ADMIN_EMAILS = new Set([
  'ossamaaiweb@gmail.com',
  'badreddineelmassoudi@gmail.com',
]);

interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache | null = null;

async function fetchGooglePublicCerts(): Promise<Record<string, string>> {
  if (certCache && certCache.expiresAt > Date.now()) {
    return certCache.certs;
  }
  const res = await fetch(CERTS_URL);
  if (!res.ok) {
    throw new Error('Unable to load Google public certificates.');
  }
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;
  const certs = (await res.json()) as Record<string, string>;
  certCache = {
    certs,
    expiresAt: Date.now() + Math.max(ttlMs, 60_000),
  };
  return certs;
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

export interface FirebaseAuthRequest extends Request {
  firebaseUser?: VerifiedFirebaseUser;
}

export async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser | null> {
  const parts = idToken.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, sigB64] = parts;
  let header: { alg?: string; kid?: string };
  let payload: {
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    email?: string;
    email_verified?: boolean;
  };

  try {
    header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8'));
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return null;
  }

  if (header.alg !== 'RS256' || !header.kid) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${firebaseConfig.projectId}`;
  if (
    payload.aud !== firebaseConfig.projectId ||
    payload.iss !== expectedIssuer ||
    !payload.sub ||
    typeof payload.exp !== 'number' ||
    payload.exp <= nowSec ||
    typeof payload.iat !== 'number' ||
    payload.iat > nowSec + 300
  ) {
    return null;
  }

  const certs = await fetchGooglePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) return null;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const signature = Buffer.from(sigB64, 'base64url');
  if (!verifier.verify(certPem, signature)) {
    return null;
  }

  const email = (payload.email || '').toLowerCase();
  if (!email || payload.email_verified !== true) {
    return null;
  }

  return {
    uid: payload.sub,
    email,
    emailVerified: true,
  };
}

async function checkAdminViaFirestoreRest(
  idToken: string,
  uid: string,
  email: string
): Promise<boolean> {
  if (BOOTSTRAPPED_ADMIN_EMAILS.has(email)) return true;

  const base = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;

  try {
    const profileRes = await fetch(`${base}/profiles/${encodeURIComponent(uid)}`, {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (profileRes.ok) {
      const doc = (await profileRes.json()) as {
        fields?: {
          active?: { booleanValue?: boolean };
          role?: { stringValue?: string };
        };
      };
      const active = doc.fields?.active?.booleanValue === true;
      const role = doc.fields?.role?.stringValue || '';
      if (active && ['super_admin', 'admin', 'editor'].includes(role)) {
        return true;
      }
    }

    const inviteRes = await fetch(`${base}/admin_invites/${encodeURIComponent(email)}`, {
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (inviteRes.ok) {
      const inviteDoc = (await inviteRes.json()) as {
        fields?: { active?: { booleanValue?: boolean } };
      };
      if (inviteDoc.fields?.active?.booleanValue === true) {
        return true;
      }
    }
  } catch {
    return false;
  }

  return false;
}

export async function requireFirebaseAdmin(
  req: FirebaseAuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }

  const token = authHeader.slice(7).trim();
  try {
    const verified = await verifyFirebaseIdToken(token);
    if (!verified) {
      res.status(401).json({ error: 'Invalid or expired Firebase ID token.' });
      return;
    }

    const authorized = await checkAdminViaFirestoreRest(token, verified.uid, verified.email);
    if (!authorized) {
      res.status(403).json({ error: 'Administrator privileges required.' });
      return;
    }

    req.firebaseUser = verified;
    next();
  } catch (err) {
    console.error('Firebase token check failed:', err);
    res.status(401).json({ error: 'Unable to verify authentication token.' });
  }
}
