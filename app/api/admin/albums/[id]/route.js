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
    const album = db.albums.find((item) => item.id === id);
    if (!album) return Response.json({ error: 'Álbum não encontrado.' }, { status: 404 });

    if (body.name !== undefined) album.name = cleanText(body.name, 80) || album.name;
    if (body.subtitle !== undefined) album.subtitle = cleanText(body.subtitle, 120);
    if (body.description !== undefined) album.description = cleanText(body.description, 800);
    if (body.cover !== undefined && body.cover) album.cover = String(body.cover);
    if (body.visible !== undefined) album.visible = Boolean(body.visible);

    await saveDB(db);
    return Response.json({ ok: true, album });
  } catch (error) {
    console.error('[album:update]', error);
    return Response.json({ error: 'Não foi possível atualizar o álbum.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const db = await getDB();
    const album = db.albums.find((item) => item.id === id);
    if (!album) return Response.json({ error: 'Álbum não encontrado.' }, { status: 404 });

    await Promise.all(album.photos.map((photo) => deleteImage(photo.file)));

    db.albums = db.albums.filter((item) => item.id !== id);
    await saveDB(db);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[album:delete]', error);
    return Response.json({ error: 'Não foi possível excluir o álbum.' }, { status: 500 });
  }
}
