import { guard, cleanText } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';

const FIELDS = [
  'siteName',
  'role',
  'heroKicker',
  'heroTitle',
  'heroText',
  'heroImage',
  'aboutTitle',
  'aboutText',
  'aboutImage',
  'whatsapp',
  'phoneDisplay',
  'instagram',
  'instagramHandle',
  'email',
  'city',
  'years',
  'weddings',
  'sessions',
];

export async function PATCH(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const db = await getDB();

    for (const field of FIELDS) {
      if (body[field] === undefined) continue;
      const max = field === 'aboutText' || field === 'heroText' ? 3000 : 400;
      db.settings[field] = cleanText(body[field], max);
    }

    if (!db.settings.whatsapp.replace(/\D/g, '')) {
      return Response.json({ error: 'O WhatsApp não pode ficar vazio.' }, { status: 400 });
    }

    await saveDB(db);
    return Response.json({ ok: true, settings: db.settings });
  } catch (error) {
    console.error('[settings]', error);
    return Response.json({ error: 'Não foi possível salvar as configurações.' }, { status: 500 });
  }
}
