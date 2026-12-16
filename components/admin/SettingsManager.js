'use client';

import { useState } from 'react';
import { compressImage } from './image';

export default function SettingsManager({ initialSettings, envPassword = false }) {
  const [form, setForm] = useState(initialSettings);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(null);
  const [password, setPassword] = useState({ current: '', next: '', confirm: '' });
  const [passwordNotice, setPasswordNotice] = useState(null);

  function flash(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  }

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save() {
    setSaving(true);
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Não foi possível salvar.');
      setForm(data.settings);
      flash('success', 'Configurações salvas e publicadas.');
    } catch (error) {
      flash('error', error.message);
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(target, file, input) {
    if (!file) return;
    setUploading(target);
    try {
      const compressed = await compressImage(file, { max: 2600, quality: 0.86 });
      const body = new FormData();
      body.append('file', compressed);
      body.append('target', target);

      const response = await fetch('/api/admin/hero', { method: 'POST', body });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Falha no envio.');

      update(target === 'about' ? 'aboutImage' : 'heroImage', data.url);
      flash('success', 'Imagem enviada. Clique em salvar para publicar os outros campos.');
    } catch (error) {
      flash('error', error.message);
    } finally {
      setUploading(null);
      if (input) input.value = '';
    }
  }

  async function changePassword(event) {
    event.preventDefault();
    setPasswordNotice(null);

    if (password.next !== password.confirm) {
      setPasswordNotice({ type: 'error', text: 'A confirmação não confere com a nova senha.' });
      return;
    }

    try {
      const response = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current: password.current, next: password.next }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Não foi possível alterar.');
      setPassword({ current: '', next: '', confirm: '' });
      setPasswordNotice({ type: 'success', text: 'Senha alterada com sucesso.' });
    } catch (error) {
      setPasswordNotice({ type: 'error', text: error.message });
    }
  }

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-title">
          <h1>Configurações</h1>
          <p>
            Textos, contatos, números e imagens principais do site. Depois de editar, clique em
            “Salvar alterações”.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar alterações'}
          </button>
        </div>
      </div>

      {notice && (
        <p className={`admin-alert ${notice.type === 'error' ? 'is-error' : 'is-success'}`}>
          {notice.text}
        </p>
      )}

      <div className="admin-card">
        <div className="settings-block">
          <h3>Identidade</h3>
          <div className="admin-grid admin-grid-2">
            <div className="admin-field">
              <label>Nome do site</label>
              <input value={form.siteName} onChange={(event) => update('siteName', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Assinatura / especialidade</label>
              <input value={form.role} onChange={(event) => update('role', event.target.value)} />
            </div>
          </div>
        </div>

        <div className="settings-block">
          <h3>Página inicial</h3>
          <div className="admin-grid admin-grid-2">
            <div className="admin-field">
              <label>Localização (kicker)</label>
              <input value={form.heroKicker} onChange={(event) => update('heroKicker', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Título principal</label>
              <input value={form.heroTitle} onChange={(event) => update('heroTitle', event.target.value)} />
            </div>
            <div className="admin-field admin-field-full">
              <label>Texto de apoio</label>
              <textarea value={form.heroText} onChange={(event) => update('heroText', event.target.value)} />
            </div>
          </div>

          <div className="image-setting" style={{ marginTop: 16 }}>
            <div className="image-setting-preview">
              <img src={form.heroImage} alt="Imagem atual da capa" />
            </div>
            <div className="image-setting-actions">
              <strong style={{ fontSize: '.8rem' }}>Foto de capa</strong>
              <span className="admin-hint">Recomendado: horizontal, pelo menos 2400 px de largura.</span>
              <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
                {uploading === 'hero' ? 'Enviando...' : 'Trocar imagem'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={(event) => uploadImage('hero', event.target.files?.[0], event.target)}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="settings-block">
          <h3>Sobre</h3>
          <div className="admin-grid">
            <div className="admin-field">
              <label>Título da seção sobre</label>
              <input value={form.aboutTitle} onChange={(event) => update('aboutTitle', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Texto (separe parágrafos com uma linha em branco)</label>
              <textarea
                value={form.aboutText}
                onChange={(event) => update('aboutText', event.target.value)}
                rows={8}
              />
            </div>
          </div>

          <div className="image-setting" style={{ marginTop: 16 }}>
            <div className="image-setting-preview">
              <img src={form.aboutImage} alt="Imagem atual da seção sobre" />
            </div>
            <div className="image-setting-actions">
              <strong style={{ fontSize: '.8rem' }}>Foto da seção sobre</strong>
              <span className="admin-hint">Pode ser um retrato seu ou uma foto de bastidores.</span>
              <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
                {uploading === 'about' ? 'Enviando...' : 'Trocar imagem'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={(event) => uploadImage('about', event.target.files?.[0], event.target)}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="settings-block">
          <h3>Contato e redes</h3>
          <div className="admin-grid admin-grid-2">
            <div className="admin-field">
              <label>WhatsApp (somente números, com 55)</label>
              <input
                value={form.whatsapp}
                onChange={(event) => update('whatsapp', event.target.value)}
                placeholder="5585991096575"
              />
              <span className="hint">Ex.: 5585991096575. É o número usado nos botões do site.</span>
            </div>
            <div className="admin-field">
              <label>WhatsApp exibido</label>
              <input value={form.phoneDisplay} onChange={(event) => update('phoneDisplay', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Instagram (URL completa)</label>
              <input value={form.instagram} onChange={(event) => update('instagram', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>@ do Instagram</label>
              <input
                value={form.instagramHandle}
                onChange={(event) => update('instagramHandle', event.target.value)}
              />
            </div>
            <div className="admin-field">
              <label>E-mail</label>
              <input value={form.email} onChange={(event) => update('email', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Cidade / região</label>
              <input value={form.city} onChange={(event) => update('city', event.target.value)} />
            </div>
          </div>
        </div>

        <div className="settings-block">
          <h3>Números da página inicial</h3>
          <div className="admin-grid admin-grid-3">
            <div className="admin-field">
              <label>Anos de experiência</label>
              <input value={form.years} onChange={(event) => update('years', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Casamentos</label>
              <input value={form.weddings} onChange={(event) => update('weddings', event.target.value)} />
            </div>
            <div className="admin-field">
              <label>Ensaios</label>
              <input value={form.sessions} onChange={(event) => update('sessions', event.target.value)} />
            </div>
          </div>
        </div>

        <div className="admin-form-footer">
          <span className="admin-hint">As alterações valem para todo o site.</span>
          <button type="button" className="btn btn-solid btn-sm" onClick={save} disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar alterações'}
          </button>
        </div>
      </div>

      <div className="admin-card">
        <h2 style={{ marginBottom: 6 }}>Senha do painel</h2>
        <p className="admin-hint" style={{ marginBottom: 16 }}>
          Use uma senha com pelo menos 8 caracteres. Guarde em local seguro.
        </p>

        {envPassword ? (
          <div className="admin-alert">
            A senha atual é definida pela variável <code>ADMIN_PASSWORD</code> na Vercel. Para
            alterá-la, edite a variável no painel da Vercel e faça um novo deploy.
          </div>
        ) : (
          <form onSubmit={changePassword}>
            <div className="admin-grid admin-grid-3">
              <div className="admin-field">
                <label>Senha atual</label>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password.current}
                  onChange={(event) => setPassword({ ...password, current: event.target.value })}
                  required
                />
              </div>
              <div className="admin-field">
                <label>Nova senha</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={password.next}
                  onChange={(event) => setPassword({ ...password, next: event.target.value })}
                  minLength={8}
                  required
                />
              </div>
              <div className="admin-field">
                <label>Confirmar nova senha</label>
                <input
                  type="password"
                  autoComplete="new-password"
                  value={password.confirm}
                  onChange={(event) => setPassword({ ...password, confirm: event.target.value })}
                  minLength={8}
                  required
                />
              </div>
            </div>

            {passwordNotice && (
              <p className={`admin-alert ${passwordNotice.type === 'error' ? 'is-error' : 'is-success'}`} style={{ marginTop: 14 }}>
                {passwordNotice.text}
              </p>
            )}

            <div className="admin-form-footer">
              <span className="admin-hint">Você continuará conectado neste dispositivo.</span>
              <button type="submit" className="btn btn-sm">
                Alterar senha
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
