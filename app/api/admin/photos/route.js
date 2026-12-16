import crypto from 'node:crypto';
import { guard, cleanText } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';
import { saveImage } from '../../../../lib/storage';

export async function POST(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const form = await request.formData();
    const albumId = String(form.get('albumId') || '');
    const file = form.get('file');
    const title = cleanText(form.get('title'), 120);

    const db = await getDB();
    const album = db.albums.find((item) => item.id === albumId);
    if (!album) return Response.json({ error: 'Álbum não encontrado.' }, { status: 404 });
    if (!file || typeof file === 'string') {
      return Response.json({ error: 'Nenhuma imagem recebida.' }, { status: 400 });
    }

    const url = await saveImage(file);
    const photo = {
      id: crypto.randomUUID(),
      file: url,
      title,
      alt: title || `${album.name} — Adriano Júnior`,
      sort: album.photos.length + 1,
      createdAt: new Date().toISOString(),
    };

    album.photos.push(photo);
    if (album.photos.length === 1) album.cover = url;

    await saveDB(db);
    return Response.json({ ok: true, photo, album });
  } catch (error) {
    console.error('[photo:upload]', error);
    return Response.json(
      { error: error.message || 'Não foi possível enviar a imagem.' },
      { status: 400 }
    );
  }
}

export async function PATCH(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const { albumId, ids } = body;
    if (!albumId || !Array.isArray(ids)) {
      return Response.json({ error: 'Dados inválidos.' }, { status: 400 });
    }

    const db = await getDB();
    const album = db.albums.find((item) => item.id === albumId);
    if (!album) return Response.json({ error: 'Álbum não encontrado.' }, { status: 404 });

    ids.forEach((id, index) => {
      const photo = album.photos.find((item) => item.id === id);
      if (photo) photo.sort = index + 1;
    });

    album.photos.sort((a, b) => a.sort - b.sort);
    await saveDB(db);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[photo:reorder]', error);
    return Response.json({ error: 'Não foi possível reordenar.' }, { status: 500 });
  }
}
