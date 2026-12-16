import { isAuthenticated } from './auth';

export async function guard(request) {
  if (!(await isAuthenticated())) {
    return Response.json({ error: 'Sessão expirada. Entre novamente.' }, { status: 401 });
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json({ error: 'Origem não permitida.' }, { status: 403 });
      }
    } catch {
      return Response.json({ error: 'Origem inválida.' }, { status: 403 });
    }
  }

  return null;
}

export function slugify(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function cleanText(value, max = 400) {
  return String(value ?? '').trim().slice(0, max);
}
