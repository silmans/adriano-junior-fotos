import { getDB } from '../../../../lib/store';
import {
  clearFailures,
  loginAllowed,
  registerFailure,
  setSessionCookie,
  verifyPassword,
} from '../../../../lib/auth';

export async function POST(request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'local';

    if (!loginAllowed(ip)) {
      return Response.json(
        { error: 'Muitas tentativas. Aguarde 15 minutos e tente novamente.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const password = String(body.password || '');
    if (!password) {
      return Response.json({ error: 'Informe a senha.' }, { status: 400 });
    }

    const db = await getDB();
    const envPassword = process.env.ADMIN_PASSWORD;
    const valid = envPassword
      ? password === envPassword
      : verifyPassword(password, db.settings.passwordHash);

    if (!valid) {
      registerFailure(ip);
      return Response.json({ error: 'Senha incorreta.' }, { status: 401 });
    }

    clearFailures(ip);
    await setSessionCookie();
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[login]', error);
    return Response.json({ error: 'Não foi possível entrar agora.' }, { status: 500 });
  }
}
