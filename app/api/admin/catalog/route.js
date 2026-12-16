import { guard, slugify, cleanText } from '../../../../lib/admin';
import { getDB, saveDB } from '../../../../lib/store';

function sanitizeItem(item, index) {
  return {
    id: slugify(item.id || item.name) || `item-${index}-${Date.now()}`,
    name: cleanText(item.name, 100),
    price: Number(item.price) || 0,
    unit: cleanText(item.unit, 40) || 'a partir de',
    duration: cleanText(item.duration, 60),
    description: cleanText(item.description, 400),
    includes: Array.isArray(item.includes)
      ? item.includes.map((value) => cleanText(value, 160)).filter(Boolean)
      : [],
    featured: Boolean(item.featured),
  };
}

export async function PUT(request) {
  const denied = await guard(request);
  if (denied) return denied;

  try {
    const body = await request.json();
    const db = await getDB();

    const groups = (body.groups || []).map((group, index) => ({
      id: slugify(group.id || group.name) || `grupo-${index + 1}`,
      name: cleanText(group.name, 80) || `Grupo ${index + 1}`,
      description: cleanText(group.description, 300),
      items: (group.items || []).map(sanitizeItem),
    }));

    const extras = (body.extras || []).map((extra) => ({
      name: cleanText(extra.name, 120),
      price: Number(extra.price) || 0,
    }));

    db.catalog = {
      intro: cleanText(body.intro, 1200),
      groups,
      extras,
    };

    await saveDB(db);
    return Response.json({ ok: true, catalog: db.catalog });
  } catch (error) {
    console.error('[catalog]', error);
    return Response.json({ error: 'Não foi possível salvar o catálogo.' }, { status: 500 });
  }
}
