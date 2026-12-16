import { guard } from '../../../../../lib/admin';
import { getDB, saveDB } from '../../../../../lib/store';

const STATUS = ['novo', 'em_contato', 'fechado', 'arquivado'];

export async function PATCH(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const body = await request.json();
    const db = await getDB();
    const quote = db.quotes.find((item) => item.id === id);
    if (!quote) return Response.json({ error: 'Pedido não encontrado.' }, { status: 404 });

    if (body.status && STATUS.includes(body.status)) quote.status = body.status;

    await saveDB(db);
    return Response.json({ ok: true, quote });
  } catch (error) {
    console.error('[quote:update]', error);
    return Response.json({ error: 'Não foi possível atualizar.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const db = await getDB();
    db.quotes = db.quotes.filter((item) => item.id !== id);
    await saveDB(db);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[quote:delete]', error);
    return Response.json({ error: 'Não foi possível excluir.' }, { status: 500 });
  }
}
