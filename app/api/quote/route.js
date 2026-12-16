import crypto from 'node:crypto';
import { getDB, saveDB } from '../../../lib/store';
import { whatsappLink } from '../../../lib/data';

const rate = new Map();

function limited(ip) {
  const now = Date.now();
  const entry = rate.get(ip);
  if (!entry || now > entry.resetAt) {
    rate.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 8;
}

function clean(value, max = 500) {
  return String(value || '').trim().slice(0, max);
}

export async function POST(request) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'local';

    if (limited(ip)) {
      return Response.json(
        { error: 'Muitos pedidos em pouco tempo. Aguarde alguns minutos ou chame no WhatsApp.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot: robôs preenchem o campo escondido.
    if (body.website) {
      return Response.json({ ok: true, whatsappUrl: whatsappLink({ whatsapp: '5585991096575' }) });
    }

    const name = clean(body.name, 120);
    const phone = clean(body.phone, 30);
    const email = clean(body.email, 160);
    const eventType = clean(body.eventType, 80);
    const eventDate = clean(body.eventDate, 20);
    const location = clean(body.location, 160);
    const message = clean(body.message, 2000);

    if (name.length < 2) {
      return Response.json({ error: 'Informe seu nome.' }, { status: 400 });
    }
    if (phone.replace(/\D/g, '').length < 10) {
      return Response.json({ error: 'Informe um WhatsApp válido com DDD.' }, { status: 400 });
    }
    if (!eventType) {
      return Response.json({ error: 'Selecione o tipo de ensaio ou evento.' }, { status: 400 });
    }

    const db = await getDB();
    const quote = {
      id: crypto.randomUUID(),
      name,
      phone,
      email,
      eventType,
      eventDate,
      location,
      message,
      status: 'novo',
      createdAt: new Date().toISOString(),
    };

    db.quotes.unshift(quote);
    await saveDB(db);

    const lines = [
      `Olá, Adriano! Acabei de enviar um pedido de orçamento pelo site.`,
      '',
      `Nome: ${name}`,
      `WhatsApp: ${phone}`,
      email ? `E-mail: ${email}` : null,
      `Tipo: ${eventType}`,
      eventDate ? `Data prevista: ${eventDate.split('-').reverse().join('/')}` : null,
      location ? `Local/cidade: ${location}` : null,
      message ? `\nSobre o projeto: ${message}` : null,
    ].filter(Boolean);

    return Response.json({
      ok: true,
      whatsappUrl: whatsappLink(db.settings, lines.join('\n')),
    });
  } catch (error) {
    console.error('[orcamento]', error);
    return Response.json(
      { error: 'Não foi possível enviar seu pedido agora. Tente novamente ou chame no WhatsApp.' },
      { status: 500 }
    );
  }
}
