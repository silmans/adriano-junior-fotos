import { guard, cleanText } from '../../../../../lib/admin';
import { getDB, saveDB } from '../../../../../lib/store';
import { deleteImage } from '../../../../../lib/storage';

export async function PATCH(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const body = await request.json();
    const db = await getDB();

    for (const album of db.albums) {
      const photo = album.photos.find((item) => item.id === id);
      if (!photo) continue;

      if (body.title !== undefined) {
        photo.title = cleanText(body.title, 120);
        photo.alt = photo.title || `${album.name} — Adriano Júnior`;
      }
      if (body.makeCover) album.cover = photo.file;

      await saveDB(db);
      return Response.json({ ok: true, photo, album });
    }

    return Response.json({ error: 'Foto não encontrada.' }, { status: 404 });
  } catch (error) {
    console.error('[photo:update]', error);
    return Response.json({ error: 'Não foi possível atualizar a foto.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const db = await getDB();

    for (const album of db.albums) {
      const photo = album.photos.find((item) => item.id === id);
      if (!photo) continue;

      await deleteImage(photo.file);
      album.photos = album.photos.filter((item) => item.id !== id);

      if (album.cover === photo.file) {
        album.cover = album.photos[0]?.file || '/img/photos/hero.jpg';
      }

      await saveDB(db);
      return Response.json({ ok: true });
    }

    return Response.json({ error: 'Foto não encontrada.' }, { status: 404 });
  } catch (error) {
    console.error('[photo:delete]', error);
    return Response.json({ error: 'Não foi possível excluir a foto.' }, { status: 500 });
  }
}
