import { guard } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';
import { hashPassword, verifyPassword } from '../../../../lib/auth';

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    if (process.env.ADMIN_PASSWORD) {
      return Response.json(
        {
          error:
            'A senha atual é definida pela variável ADMIN_PASSWORD na Vercel. Altere-a por lá.',
        },
        { status: 400 }
      );
    }

    const body = await request.json();
    const current = String(body.current || '');
    const next = String(body.next || '');

    if (next.length < 8) {
      return Response.json({ error: 'A nova senha precisa ter ao menos 8 caracteres.' }, { status: 400 });
    }

    const db = await getDB();
    if (!verifyPassword(current, db.settings.passwordHash)) {
      return Response.json({ error: 'A senha atual está incorreta.' }, { status: 400 });
    }

    db.settings.passwordHash = hashPassword(next);
    await saveDB(db);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[password]', error);
    return Response.json({ error: 'Não foi possível alterar a senha.' }, { status: 500 });
  }
}
