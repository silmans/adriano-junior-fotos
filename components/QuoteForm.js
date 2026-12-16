'use client';

import { useMemo, useState } from 'react';

const EVENT_TYPES = [
  'Casamento',
  'Ensaio de casal',
  'Ensaio individual',
  '15 Anos',
  'Família / infantil',
  'Gestante / newborn',
  'Corporativo',
  'Evento / aniversário',
  'Outro',
];

function maskPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function QuoteForm({ whatsappNumber, compact = false }) {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    eventDate: '',
    location: '',
    message: '',
    website: '',
  });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const update = (field) => (event) => {
    const value = field === 'phone' ? maskPhone(event.target.value) : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (form.name.trim().length < 2) {
      setError('Por favor, informe seu nome.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError('Informe um WhatsApp válido com DDD.');
      return;
    }
    if (!form.eventType) {
      setError('Selecione o tipo de ensaio ou evento.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Não foi possível enviar agora. Tente novamente.');
      }
      setResult(data);
      setStatus('success');
    } catch (submitError) {
      setStatus('error');
      setError(submitError.message);
    }
  }

  if (status === 'success' && result) {
    return (
      <div className="form-success">
        <span className="kicker">Pedido enviado</span>
        <h3>Recebido, {form.name.split(' ')[0]}!</h3>
        <p>
          Seu pedido de orçamento chegou para o Adriano. A resposta costuma acontecer em até 24
          horas úteis, pelo WhatsApp ou e-mail informado.
        </p>
        <p>
          Se preferir adiantar a conversa, é só chamar no WhatsApp — a mensagem já vai pronta com os
          dados que você enviou.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
          <a className="btn btn-solid" href={result.whatsappUrl} target="_blank" rel="noreferrer">
            Continuar no WhatsApp
          </a>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setStatus('idle');
              setResult(null);
              setForm({
                name: '',
                phone: '',
                email: '',
                eventType: '',
                eventDate: '',
                location: '',
                message: '',
                website: '',
              });
            }}
          >
            Enviar outro pedido
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="quote-name">Seu nome *</label>
          <input
            id="quote-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            placeholder="Como podemos te chamar?"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="quote-phone">WhatsApp *</label>
          <input
            id="quote-phone"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={update('phone')}
            placeholder="(85) 99999-9999"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="quote-email">E-mail</label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
            placeholder="voce@email.com"
          />
        </div>

        <div className="field">
          <label htmlFor="quote-type">Tipo de ensaio/evento *</label>
          <select id="quote-type" name="eventType" value={form.eventType} onChange={update('eventType')} required>
            <option value="">Selecione</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="quote-date">Data prevista</label>
          <input
            id="quote-date"
            name="eventDate"
            type="date"
            min={today}
            value={form.eventDate}
            onChange={update('eventDate')}
          />
        </div>

        <div className="field">
          <label htmlFor="quote-location">Cidade / local</label>
          <input
            id="quote-location"
            name="location"
            value={form.location}
            onChange={update('location')}
            placeholder="Fortaleza, Ceará..."
          />
        </div>

        {!compact && (
          <div className="field field-full">
            <label htmlFor="quote-message">Conte um pouco sobre o que você imagina</label>
            <textarea
              id="quote-message"
              name="message"
              value={form.message}
              onChange={update('message')}
              placeholder="Quantas pessoas, local, referências, se já tem data marcada..."
            />
          </div>
        )}

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="quote-website">Site</label>
          <input
            id="quote-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={update('website')}
          />
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-footer">
        <p>
          Seus dados são usados apenas para responder a este pedido. Nada de spam.
        </p>
        <button type="submit" className="btn btn-solid" disabled={status === 'loading'}>
          {status === 'loading' ? 'Enviando...' : 'Enviar pedido de orçamento'}
        </button>
      </div>

      <p className="small muted" style={{ marginTop: 14 }}>
        Prefere falar direto?{' '}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          style={{ borderBottom: '1px solid currentColor' }}
        >
          Chame no WhatsApp
        </a>
        .
      </p>
    </form>
  );
}
