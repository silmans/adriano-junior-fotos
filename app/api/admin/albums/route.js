import crypto from 'node:crypto';
import { guard, slugify, cleanText } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';
import { deleteImage } from '../../../../lib/storage';

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const name = cleanText(body.name, 80);
    if (!name) return Response.json({ error: 'Informe o nome do álbum.' }, { status: 400 });

    const db = await getDB();
    let slug = slugify(name) || `album-${Date.now()}`;
    while (db.albums.some((album) => album.slug === slug)) {
      slug = `${slug}-${crypto.randomBytes(2).toString('hex')}`;
    }

    const album = {
      id: slug,
      slug,
      name,
      subtitle: cleanText(body.subtitle, 120),
      description: cleanText(body.description, 800),
      cover: '/img/photos/hero-capa.jpg',
      sort: db.albums.length + 1,
      visible: true,
      photos: [],
    };

    db.albums.push(album);
    await saveDB(db);
    return Response.json({ ok: true, album });
  } catch (error) {
    console.error('[album:create]', error);
    return Response.json({ error: 'Não foi possível criar o álbum.' }, { status: 500 });
  }
}

export async function PATCH(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    if (!Array.isArray(body.ids)) {
      return Response.json({ error: 'Lista de álbuns inválida.' }, { status: 400 });
    }

    const db = await getDB();
    body.ids.forEach((id, index) => {
      const album = db.albums.find((item) => item.id === id);
      if (album) album.sort = index + 1;
    });
    await saveDB(db);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[album:reorder]', error);
    return Response.json({ error: 'Não foi possível reordenar.' }, { status: 500 });
  }
}
