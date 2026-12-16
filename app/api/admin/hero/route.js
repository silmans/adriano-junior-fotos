import { guard } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const form = await request.formData();
    const file = form.get('file');
    const target = String(form.get('target') || 'hero');

    if (!file || typeof file === 'string') {
      return Response.json({ error: 'Nenhuma imagem recebida.' }, { status: 400 });
    }

    const { saveImage } = await import('../../../../lib/storage');
    const url = await saveImage(file);
    const db = await getDB();

    if (target === 'about') {
      db.settings.aboutImage = url;
    } else {
      db.settings.heroImage = url;
    }

    await saveDB(db);
    return Response.json({ ok: true, url });
  } catch (error) {
    console.error('[hero:upload]', error);
    return Response.json(
      { error: error.message || 'Não foi possível enviar a imagem.' },
      { status: 400 }
    );
  }
}
