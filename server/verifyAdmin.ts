import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Verifies a Firebase Authentication ID token (sent by the admin panel as
 * "Authorization: Bearer <token>") and checks the account is in ADMIN_EMAILS.
 * No extra dependencies: Google's public keys + node:crypto (RS256).
 */

const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
let jwksCache: { keys: Record<string, crypto.KeyObject>; expires: number } | null = null;

function projectId(): string {
  if (process.env.FIREBASE_PROJECT_ID) return process.env.FIREBASE_PROJECT_ID;
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'firebase-applet-config.json'), 'utf8'));
    return cfg.projectId;
  } catch {
    return 'gen-lang-client-0282573770';
  }
}

export function adminEmails(): string[] {
  return String(process.env.ADMIN_EMAILS || process.env.VITE_ADMIN_EMAILS || '')
    .split(',')
    .map(e => e.trim().toLowerCase())
    .filter(Boolean);
}

async function publicKeys(): Promise<Record<string, crypto.KeyObject>> {
  if (jwksCache && jwksCache.expires > Date.now()) return jwksCache.keys;
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error(`could not load Google public keys (${res.status})`);
  const { keys } = (await res.json()) as { keys: (crypto.JsonWebKey & { kid: string })[] };
  const map: Record<string, crypto.KeyObject> = {};
  for (const k of keys) map[k.kid] = crypto.createPublicKey({ key: k, format: 'jwk' });
  const maxAge = Number(/max-age=(\d+)/.exec(res.headers.get('cache-control') || '')?.[1] || 3600);
  jwksCache = { keys: map, expires: Date.now() + maxAge * 1000 };
  return map;
}

const b64url = (s: string) => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

/** Returns the admin's email if the token is valid and belongs to an admin, otherwise null. */
export async function verifyAdminToken(authorizationHeader: string | undefined): Promise<string | null> {
  const token = /^Bearer\s+(.+)$/i.exec(authorizationHeader || '')?.[1];
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const header = JSON.parse(b64url(parts[0]).toString('utf8'));
    const payload = JSON.parse(b64url(parts[1]).toString('utf8'));
    if (header.alg !== 'RS256') return null;

    const key = (await publicKeys())[header.kid];
    if (!key) return null;
    const signatureOk = crypto.verify('RSA-SHA256', Buffer.from(`${parts[0]}.${parts[1]}`), key, b64url(parts[2]));
    if (!signatureOk) return null;

    const now = Math.floor(Date.now() / 1000);
    const pid = projectId();
    if (payload.aud !== pid || payload.iss !== `https://securetoken.google.com/${pid}`) return null;
    if (typeof payload.exp !== 'number' || payload.exp < now - 60) return null;
    if (typeof payload.iat !== 'number' || payload.iat > now + 60) return null;
    if (!payload.sub || payload.email_verified !== true) return null;

    const email = String(payload.email || '').toLowerCase();
    return adminEmails().includes(email) ? email : null;
  } catch {
    return null;
  }
}
