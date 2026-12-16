'use client';

import { useState } from 'react';

export default function TestimonialsManager({ initialTestimonials }) {
  const [items, setItems] = useState(() => JSON.parse(JSON.stringify(initialTestimonials)));
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  function flash(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  }

  function update(index, field, value) {
    setItems((current) =>
      current.map((item, position) => (position === index ? { ...item, [field]: value } : item))
    );
  }

  function add() {
    setItems((current) => [
      ...current,
      { id: `novo-${Date.now()}`, name: '', event: '', text: '', visible: true, sort: current.length + 1 },
    ]);
  }

  function remove(index) {
    if (!window.confirm('Remover este depoimento?')) return;
    setItems((current) => current.filter((_, position) => position !== index));
  }

  function move(index, direction) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((current) => {
      const list = [...current];
      [list[index], list[target]] = [list[target], list[index]];
      return list;
    });
  }

  async function save() {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/testimonials', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testimonials: items }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Não foi possível salvar.');
      setItems(JSON.parse(JSON.stringify(data.testimonials)));
      flash('success', 'Depoimentos salvos.');
    } catch (error) {
      flash('error', error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-title">
          <h1>Depoimentos</h1>
          <p>
            Os depoimentos aparecem na página inicial e ajudam quem está conhecendo o seu trabalho.
            Use frases reais, com autorização do cliente.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn btn-sm" onClick={add}>
            + Novo depoimento
          </button>
          <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar depoimentos'}
          </button>
        </div>
      </div>

      {notice && (
        <p className={`admin-alert ${notice.type === 'error' ? 'is-error' : 'is-success'}`}>
          {notice.text}
        </p>
      )}

      {items.map((item, index) => (
        <div className="admin-card" key={item.id || index}>
          <div className="admin-grid admin-grid-2">
            <div className="admin-field">
              <label>Nome / casal</label>
              <input value={item.name} onChange={(event) => update(index, 'name', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Contexto</label>
              <input
                value={item.event}
                onChange={(event) => update(index, 'event', event.target.value)}
                placeholder="Ex.: Casamento · 2025"
              />
            </div>
            <div className="admin-field admin-field-full">
              <label>Depoimento</label>
              <textarea
                value={item.text}
                onChange={(event) => update(index, 'text', event.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className="item-footer">
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <button type="button" className="admin-icon-btn" onClick={() => move(index, -1)} disabled={index === 0}>
                ↑
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                onClick={() => move(index, 1)}
                disabled={index === items.length - 1}
              >
                ↓
              </button>
              <label className="checkbox-line">
                <input
                  type="checkbox"
                  checked={item.visible !== false}
                  onChange={(event) => update(index, 'visible', event.target.checked)}
                />
                Visível no site
              </label>
            </div>
            <button type="button" className="btn btn-xs btn-danger" onClick={() => remove(index)}>
              Remover
            </button>
          </div>
        </div>
      ))}

      {items.length === 0 && (
        <div className="admin-card">
          <p className="admin-hint">Nenhum depoimento cadastrado.</p>
        </div>
      )}

      <div className="admin-form-footer" style={{ borderTop: 0 }}>
        <span className="admin-hint">A ordem acima é a mesma exibida no site.</span>
        <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
          {saving ? 'Salvando...' : 'Salvar depoimentos'}
        </button>
      </div>
    </>
  );
}
