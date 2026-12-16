'use client';

import { useState } from 'react';

const clone = (value) => JSON.parse(JSON.stringify(value));

export default function CatalogManager({ initialCatalog }) {
  const [catalog, setCatalog] = useState(() => clone(initialCatalog));
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);

  function flash(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  }

  function updateGroup(index, field, value) {
    setCatalog((current) => {
      const groups = [...current.groups];
      groups[index] = { ...groups[index], [field]: value };
      return { ...current, groups };
    });
  }

  function updateItem(groupIndex, itemIndex, field, value) {
    setCatalog((current) => {
      const groups = [...current.groups];
      const items = [...groups[groupIndex].items];
      items[itemIndex] = { ...items[itemIndex], [field]: value };
      groups[groupIndex] = { ...groups[groupIndex], items };
      return { ...current, groups };
    });
  }

  function addGroup() {
    setCatalog((current) => ({
      ...current,
      groups: [
        ...current.groups,
        { id: `grupo-${Date.now()}`, name: 'Novo grupo', description: '', items: [] },
      ],
    }));
  }

  function removeGroup(index) {
    if (!window.confirm('Remover este grupo e todos os pacotes dele?')) return;
    setCatalog((current) => ({
      ...current,
      groups: current.groups.filter((_, position) => position !== index),
    }));
  }

  function addItem(groupIndex) {
    setCatalog((current) => {
      const groups = [...current.groups];
      groups[groupIndex] = {
        ...groups[groupIndex],
        items: [
          ...groups[groupIndex].items,
          {
            id: `item-${Date.now()}`,
            name: 'Novo pacote',
            price: 0,
            unit: 'a partir de',
            duration: '',
            description: '',
            includes: [],
            featured: false,
          },
        ],
      };
      return { ...current, groups };
    });
  }

  function removeItem(groupIndex, itemIndex) {
    if (!window.confirm('Remover este pacote?')) return;
    setCatalog((current) => {
      const groups = [...current.groups];
      groups[groupIndex] = {
        ...groups[groupIndex],
        items: groups[groupIndex].items.filter((_, position) => position !== itemIndex),
      };
      return { ...current, groups };
    });
  }

  function updateExtra(index, field, value) {
    setCatalog((current) => {
      const extras = [...current.extras];
      extras[index] = { ...extras[index], [field]: value };
      return { ...current, extras };
    });
  }

  function addExtra() {
    setCatalog((current) => ({ ...current, extras: [...current.extras, { name: '', price: 0 }] }));
  }

  function removeExtra(index) {
    setCatalog((current) => ({
      ...current,
      extras: current.extras.filter((_, position) => position !== index),
    }));
  }

  async function save() {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/catalog', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(catalog),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Não foi possível salvar.');
      setCatalog(clone(data.catalog));
      flash('success', 'Catálogo salvo e publicado no site.');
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
          <h1>Catálogo</h1>
          <p>
            Edite os pacotes, valores e itens inclusos. O catálogo do site é atualizado assim que
            você salvar.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn btn-sm" onClick={() => setCatalog(clone(initialCatalog))}>
            Descartar alterações
          </button>
          <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar catálogo'}
          </button>
        </div>
      </div>

      {notice && (
        <p className={`admin-alert ${notice.type === 'error' ? 'is-error' : 'is-success'}`}>
          {notice.text}
        </p>
      )}

      <div className="admin-card">
        <h3>Introdução do catálogo</h3>
        <div className="admin-field">
          <textarea
            value={catalog.intro || ''}
            onChange={(event) => setCatalog({ ...catalog, intro: event.target.value })}
            placeholder="Texto de abertura do catálogo digital."
          />
        </div>
      </div>

      {catalog.groups.map((group, groupIndex) => (
        <div className="catalog-group-admin" key={group.id || groupIndex}>
          <div className="catalog-group-head">
            <div className="admin-field">
              <label>Nome do grupo</label>
              <input
                value={group.name}
                onChange={(event) => updateGroup(groupIndex, 'name', event.target.value)}
              />
            </div>
            <div className="admin-field">
              <label>Descrição</label>
              <input
                value={group.description || ''}
                onChange={(event) => updateGroup(groupIndex, 'description', event.target.value)}
              />
            </div>
            <button type="button" className="btn btn-xs btn-danger" onClick={() => removeGroup(groupIndex)}>
              Remover grupo
            </button>
          </div>

          {group.items.map((item, itemIndex) => (
            <div className="catalog-item-admin" key={item.id || itemIndex}>
              <div className="catalog-item-grid">
                <div className="admin-field">
                  <label>Nome do pacote</label>
                  <input
                    value={item.name}
                    onChange={(event) => updateItem(groupIndex, itemIndex, 'name', event.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label>Valor (R$)</label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={item.price}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, 'price', Number(event.target.value))
                    }
                  />
                </div>
                <div className="admin-field">
                  <label>Rótulo do valor</label>
                  <input
                    value={item.unit || ''}
                    onChange={(event) => updateItem(groupIndex, itemIndex, 'unit', event.target.value)}
                    placeholder="a partir de"
                  />
                </div>
                <div className="admin-field">
                  <label>Duração</label>
                  <input
                    value={item.duration || ''}
                    onChange={(event) => updateItem(groupIndex, itemIndex, 'duration', event.target.value)}
                    placeholder="Ex.: 2 horas"
                  />
                </div>
                <div className="admin-field admin-field-full">
                  <label>Descrição</label>
                  <input
                    value={item.description || ''}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, 'description', event.target.value)
                    }
                  />
                </div>
                <div className="admin-field admin-field-full">
                  <label>O que está incluso (um item por linha)</label>
                  <textarea
                    value={(item.includes || []).join('\n')}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, 'includes', event.target.value.split('\n'))
                    }
                    rows={4}
                  />
                </div>
              </div>

              <div className="item-footer">
                <label className="checkbox-line">
                  <input
                    type="checkbox"
                    checked={Boolean(item.featured)}
                    onChange={(event) =>
                      updateItem(groupIndex, itemIndex, 'featured', event.target.checked)
                    }
                  />
                  Destacar como “mais escolhido”
                </label>
                <button
                  type="button"
                  className="btn btn-xs btn-danger"
                  onClick={() => removeItem(groupIndex, itemIndex)}
                >
                  Remover pacote
                </button>
              </div>
            </div>
          ))}

          <button type="button" className="btn btn-xs" style={{ marginTop: 12 }} onClick={() => addItem(groupIndex)}>
            + Adicionar pacote em {group.name}
          </button>
        </div>
      ))}

      <div className="admin-actions" style={{ marginBottom: 18 }}>
        <button type="button" className="btn btn-sm" onClick={addGroup}>
          + Adicionar grupo
        </button>
      </div>

      <div className="admin-card">
        <h3>Itens adicionais</h3>
        {catalog.extras.map((extra, index) => (
          <div className="extra-admin-row" key={index}>
            <input
              className="admin-field"
              style={{ border: '1px solid rgba(20,17,14,.16)', padding: '9px 11px', fontSize: '.86rem' }}
              value={extra.name}
              placeholder="Ex.: Hora extra de cobertura"
              onChange={(event) => updateExtra(index, 'name', event.target.value)}
            />
            <input
              type="number"
              min="0"
              style={{ border: '1px solid rgba(20,17,14,.16)', padding: '9px 11px', fontSize: '.86rem' }}
              value={extra.price}
              onChange={(event) => updateExtra(index, 'price', Number(event.target.value))}
            />
            <button type="button" className="admin-icon-btn is-danger" onClick={() => removeExtra(index)}>
              ×
            </button>
          </div>
        ))}
        <button type="button" className="btn btn-xs" style={{ marginTop: 8 }} onClick={addExtra}>
          + Adicionar item
        </button>
      </div>

      <div className="admin-form-footer" style={{ borderTop: 0 }}>
        <span className="admin-hint">Os valores aparecem no site formatados em reais.</span>
        <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
          {saving ? 'Salvando...' : 'Salvar catálogo'}
        </button>
      </div>
    </>
  );
}
