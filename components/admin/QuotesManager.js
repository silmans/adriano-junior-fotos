'use client';

import { useMemo, useState } from 'react';

const quoteStatusLabel = (status) =>
  ({
    novo: 'Novo',
    em_contato: 'Em contato',
    fechado: 'Fechado',
    arquivado: 'Arquivado',
  }[status] || 'Novo');

const statusClass = {
  novo: 'is-new',
  em_contato: 'is-contact',
  fechado: 'is-won',
  arquivado: 'is-archived',
};

function waLink(phone, name) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.length <= 11) digits = `55${digits}`;
  const text = encodeURIComponent(`Olá, ${name.split(' ')[0]}! Aqui é o Adriano Júnior. Recebi seu pedido de orçamento pelo site.`);
  return `https://wa.me/${digits}?text=${text}`;
}

export default function QuotesManager({ initialQuotes }) {
  const [quotes, setQuotes] = useState(initialQuotes);
  const [filter, setFilter] = useState('todos');
  const [notice, setNotice] = useState(null);

  const counts = useMemo(() => {
    return quotes.reduce(
      (accumulator, quote) => {
        accumulator[quote.status] = (accumulator[quote.status] || 0) + 1;
        accumulator.todos += 1;
        return accumulator;
      },
      { todos: 0, novo: 0, em_contato: 0, fechado: 0, arquivado: 0 }
    );
  }, [quotes]);

  const filtered = filter === 'todos' ? quotes : quotes.filter((quote) => quote.status === filter);

  function flash(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4000);
  }

  async function changeStatus(quote, status) {
    setQuotes((current) => current.map((item) => (item.id === quote.id ? { ...item, status } : item)));
    try {
      const response = await fetch(`/api/admin/quotes/${quote.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Não foi possível atualizar o status.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function remove(quote) {
    if (!window.confirm(`Excluir o pedido de ${quote.name}?`)) return;
    try {
      const response = await fetch(`/api/admin/quotes/${quote.id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Não foi possível excluir.');
      setQuotes((current) => current.filter((item) => item.id !== quote.id));
      flash('success', 'Pedido excluído.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  function exportCsv() {
    const rows = [
      ['Nome', 'WhatsApp', 'E-mail', 'Tipo', 'Data do evento', 'Local', 'Mensagem', 'Status', 'Recebido em'],
      ...quotes.map((quote) => [
        quote.name,
        quote.phone,
        quote.email,
        quote.eventType,
        quote.eventDate,
        quote.location,
        quote.message,
        quoteStatusLabel(quote.status),
        new Date(quote.createdAt).toLocaleString('pt-BR'),
      ]),
    ];

    const csv = rows
      .map((row) => row.map((value) => `"${String(value || '').replace(/"/g, '""')}"`).join(';'))
      .join('\r\n');

    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `orcamentos-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-title">
          <h1>Orçamentos</h1>
          <p>
            Todos os pedidos enviados pelo formulário do site. Marque o andamento para não perder
            nenhum contato.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn btn-sm" onClick={exportCsv} disabled={quotes.length === 0}>
            Exportar CSV
          </button>
        </div>
      </div>

      {notice && (
        <p className={`admin-alert ${notice.type === 'error' ? 'is-error' : 'is-success'}`}>
          {notice.text}
        </p>
      )}

      <div className="filters" style={{ marginBottom: 18 }}>
        {['todos', 'novo', 'em_contato', 'fechado', 'arquivado'].map((status) => (
          <button
            key={status}
            type="button"
            className={`filter-chip ${filter === status ? 'is-active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status === 'todos' ? 'Todos' : quoteStatusLabel(status)} ({counts[status] || 0})
          </button>
        ))}
      </div>

      <div className="admin-card">
        {filtered.length === 0 ? (
          <p className="admin-hint">
            {quotes.length === 0
              ? 'Nenhum pedido recebido ainda. Compartilhe o site e o botão de orçamento.'
              : 'Nenhum pedido com esse status.'}
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Contato</th>
                  <th>Projeto</th>
                  <th>Recebido</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.map((quote) => (
                  <tr key={quote.id} className="quote-row">
                    <td>
                      <div className="cell-name">{quote.name}</div>
                      <div className="cell-muted">
                        <a href={waLink(quote.phone, quote.name)} target="_blank" rel="noreferrer">
                          {quote.phone}
                        </a>
                      </div>
                      {quote.email && <div className="cell-muted">{quote.email}</div>}
                    </td>
                    <td>
                      <div>{quote.eventType}</div>
                      <div className="cell-muted">
                        {quote.eventDate
                          ? new Date(`${quote.eventDate}T12:00:00`).toLocaleDateString('pt-BR')
                          : 'Data a definir'}
                        {quote.location ? ` · ${quote.location}` : ''}
                      </div>
                      {quote.message && (
                        <details>
                          <summary>Ver mensagem</summary>
                          <p className="quote-message">{quote.message}</p>
                        </details>
                      )}
                    </td>
                    <td className="cell-muted">
                      {new Date(quote.createdAt).toLocaleDateString('pt-BR')}
                      <br />
                      {new Date(quote.createdAt).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td>
                      <select
                        value={quote.status}
                        onChange={(event) => changeStatus(quote, event.target.value)}
                        aria-label={`Status do pedido de ${quote.name}`}
                      >
                        <option value="novo">Novo</option>
                        <option value="em_contato">Em contato</option>
                        <option value="fechado">Fechado</option>
                        <option value="arquivado">Arquivado</option>
                      </select>
                      <div style={{ marginTop: 6 }}>
                        <span className={`badge ${statusClass[quote.status] || 'is-new'}`}>
                          {quoteStatusLabel(quote.status)}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <a
                          className="admin-icon-btn"
                          href={waLink(quote.phone, quote.name)}
                          target="_blank"
                          rel="noreferrer"
                          title="Responder no WhatsApp"
                        >
                          ↗
                        </a>
                        <button
                          type="button"
                          className="admin-icon-btn is-danger"
                          title="Excluir pedido"
                          onClick={() => remove(quote)}
                        >
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="admin-hint">
        Dica: use o WhatsApp com a mensagem pronta e registre o retorno mudando o status para “Em
        contato” ou “Fechado”.
      </p>
    </>
  );
}
