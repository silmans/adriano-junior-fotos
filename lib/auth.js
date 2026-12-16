import crypto from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE = 'aj_sessao';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

const SECRET =
  process.env.SESSION_SECRET ||
  process.env.ADMIN_PASSWORD ||
  'adriano-junior-dev-secret-troque-em-producao';

if (
  process.env.NODE_ENV === 'production' &&
  !process.env.SESSION_SECRET &&
  !globalThis.__ajSecretWarning
) {
  globalThis.__ajSecretWarning = true;
  if (process.env.NEXT_PHASE !== 'phase-production-build') {
    console.warn(
      '[segurança] Defina SESSION_SECRET na Vercel para que o login do painel use uma chave própria.'
    );
  }
}

function b64url(value) {
  return Buffer.from(value).toString('base64url');
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || typeof stored !== 'string') return false;
  const [scheme, salt, hash] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !hash) return false;
  try {
    const candidate = crypto.scryptSync(String(password), salt, 64);
    const expected = Buffer.from(hash, 'hex');
    return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
  } catch {
    return false;
  }
}

export function createToken() {
  const payload = b64url(JSON.stringify({ u: 'admin', exp: Date.now() + MAX_AGE * 1000 }));
  const signature = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, signature] = token.split('.');
  const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}

export async function isAuthenticated() {
  const store = await cookies();
  return Boolean(verifyToken(store.get(COOKIE)?.value));
}

export async function setSessionCookie() {
  const store = await cookies();
  store.set(COOKIE, createToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(COOKIE, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}

/* Limite simples de tentativas de login (por instância). */
const attempts = new Map();

export function loginAllowed(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry) return true;
  if (now > entry.resetAt) {
    attempts.delete(ip);
    return true;
  }
  return entry.count < 8;
}

export function registerFailure(ip) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
  } else {
    entry.count += 1;
  }
}

export function clearFailures(ip) {
  attempts.delete(ip);
}
