import crypto from 'node:crypto';
import { guard, cleanText } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';

export async function PUT(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!Array.isArray(body.testimonials)) {
      return Response.json({ error: 'Dados inválidos.' }, { status: 400 });
    }

    const db = await getDB();
    db.testimonials = body.testimonials.map((item, index) => ({
      id: item.id || crypto.randomUUID(),
      name: cleanText(item.name, 100),
      event: cleanText(item.event, 100),
      text: cleanText(item.text, 800),
      sort: index + 1,
      visible: item.visible !== false,
    }));

    await saveDB(db);
    return Response.json({ ok: true, testimonials: db.testimonials });
  } catch (error) {
    console.error('[testimonials]', error);
    return Response.json({ error: 'Não foi possível salvar os depoimentos.' }, { status: 500 });
  }
}
