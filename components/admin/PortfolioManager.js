'use client';

import { useState } from 'react';
import { compressImage } from './image';

function sortedAlbums(albums) {
  return [...albums]
    .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))
    .map((album) => ({
      ...album,
      photos: [...album.photos].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0)),
    }));
}

async function api(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Não foi possível concluir a ação.');
  return data;
}

export default function PortfolioManager({ initialAlbums }) {
  const [albums, setAlbums] = useState(sortedAlbums(initialAlbums));
  const [notice, setNotice] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [newAlbum, setNewAlbum] = useState({ name: '', subtitle: '', description: '' });
  const [editing, setEditing] = useState(null);
  const [upload, setUpload] = useState(null);

  function flash(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  }

  async function createAlbum(event) {
    event.preventDefault();
    try {
      const data = await api('/api/admin/albums', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAlbum),
      });
      setAlbums((current) => sortedAlbums([...current, data.album]));
      setNewAlbum({ name: '', subtitle: '', description: '' });
      setShowNew(false);
      flash('success', 'Álbum criado. Agora envie as fotos.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function updateAlbum(id, fields) {
    try {
      const data = await api(`/api/admin/albums/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      setAlbums((current) =>
        current.map((album) => (album.id === id ? { ...album, ...data.album } : album))
      );
      return true;
    } catch (error) {
      flash('error', error.message);
      return false;
    }
  }

  async function deleteAlbum(album) {
    const confirmation = window.confirm(
      `Excluir o álbum "${album.name}" e todas as ${album.photos.length} fotos? Essa ação não pode ser desfeita.`
    );
    if (!confirmation) return;

    try {
      await api(`/api/admin/albums/${album.id}`, { method: 'DELETE' });
      setAlbums((current) => current.filter((item) => item.id !== album.id));
      flash('success', 'Álbum excluído.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function moveAlbum(album, direction) {
    const list = [...albums];
    const index = list.findIndex((item) => item.id === album.id);
    const target = index + direction;
    if (target < 0 || target >= list.length) return;

    [list[index], list[target]] = [list[target], list[index]];
    const reordered = list.map((item, position) => ({ ...item, sort: position + 1 }));
    setAlbums(reordered);

    try {
      await api('/api/admin/albums', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: reordered.map((item) => item.id) }),
      });
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function handleUpload(albumId, fileList, input) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    setUpload({ albumId, current: 0, total: files.length });
    let success = 0;

    for (const file of files) {
      try {
        const compressed = await compressImage(file);
        const form = new FormData();
        form.append('albumId', albumId);
        form.append('file', compressed);
        form.append('title', '');

        const data = await api('/api/admin/photos', { method: 'POST', body: form });
        setAlbums((current) =>
          current.map((album) =>
            album.id === albumId
              ? { ...album, cover: data.album.cover, photos: sortedAlbums([data.album])[0].photos }
              : album
          )
        );
        success += 1;
      } catch (error) {
        flash('error', error.message);
      }
      setUpload((current) => (current ? { ...current, current: current.current + 1 } : current));
    }

    setUpload(null);
    if (input) input.value = '';
    if (success > 0) flash('success', `${success} foto(s) enviada(s) com sucesso.`);
  }

  function updatePhotoTitle(albumId, photoId, title) {
    setAlbums((current) =>
      current.map((album) =>
        album.id === albumId
          ? {
              ...album,
              photos: album.photos.map((photo) =>
                photo.id === photoId ? { ...photo, title } : photo
              ),
            }
          : album
      )
    );
  }

  async function savePhotoTitle(photoId, title) {
    try {
      await api(`/api/admin/photos/${photoId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function makeCover(albumId, photoId) {
    try {
      const data = await api(`/api/admin/photos/${photoId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ makeCover: true }),
      });
      setAlbums((current) =>
        current.map((album) => (album.id === albumId ? { ...album, cover: data.album.cover } : album))
      );
      flash('success', 'Capa atualizada.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function deletePhoto(albumId, photo) {
    if (!window.confirm('Excluir esta foto do portfólio?')) return;
    try {
      await api(`/api/admin/photos/${photo.id}`, { method: 'DELETE' });
      setAlbums((current) =>
        current.map((album) =>
          album.id === albumId
            ? {
                ...album,
                photos: album.photos.filter((item) => item.id !== photo.id),
                cover: album.cover === photo.file ? album.photos.find((item) => item.id !== photo.id)?.file || album.cover : album.cover,
              }
            : album
        )
      );
      flash('success', 'Foto excluída.');
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function movePhoto(album, photoId, direction) {
    const photos = [...album.photos];
    const index = photos.findIndex((photo) => photo.id === photoId);
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;

    [photos[index], photos[target]] = [photos[target], photos[index]];
    const reordered = photos.map((photo, position) => ({ ...photo, sort: position + 1 }));

    setAlbums((current) =>
      current.map((item) => (item.id === album.id ? { ...item, photos: reordered } : item))
    );

    try {
      await api('/api/admin/photos', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ albumId: album.id, ids: reordered.map((photo) => photo.id) }),
      });
    } catch (error) {
      flash('error', error.message);
    }
  }

  async function saveAlbumEdit(event) {
    event.preventDefault();
    const ok = await updateAlbum(editing.id, {
      name: editing.name,
      subtitle: editing.subtitle,
      description: editing.description,
    });
    if (ok) {
      setEditing(null);
      flash('success', 'Álbum atualizado.');
    }
  }

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-title">
          <h1>Portfólio</h1>
          <p>
            Crie álbuns, envie fotos e organize a ordem em que aparecem no site. A primeira foto de
            cada álbum é usada como capa até você escolher outra.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn btn-solid btn-sm" onClick={() => setShowNew((value) => !value)}>
            {showNew ? 'Fechar' : '+ Novo álbum'}
          </button>
        </div>
      </div>

      {notice && (
        <p className={`admin-alert ${notice.type === 'error' ? 'is-error' : 'is-success'}`}>
          {notice.text}
        </p>
      )}

      {showNew && (
        <form className="admin-card" onSubmit={createAlbum}>
          <h3>Novo álbum</h3>
          <div className="admin-grid admin-grid-2">
            <div className="admin-field">
              <label htmlFor="new-name">Nome *</label>
              <input
                id="new-name"
                value={newAlbum.name}
                onChange={(event) => setNewAlbum({ ...newAlbum, name: event.target.value })}
                placeholder="Ex.: Casamentos"
                required
              />
            </div>
            <div className="admin-field">
              <label htmlFor="new-subtitle">Frase de apoio</label>
              <input
                id="new-subtitle"
                value={newAlbum.subtitle}
                onChange={(event) => setNewAlbum({ ...newAlbum, subtitle: event.target.value })}
                placeholder="Ex.: Do primeiro olhar ao último abraço"
              />
            </div>
            <div className="admin-field admin-field-full">
              <label htmlFor="new-description">Descrição</label>
              <textarea
                id="new-description"
                value={newAlbum.description}
                onChange={(event) => setNewAlbum({ ...newAlbum, description: event.target.value })}
                placeholder="Texto que aparece no topo do álbum."
              />
            </div>
          </div>
          <div className="admin-form-footer">
            <span className="admin-hint">Depois de criar, envie as fotos no cartão do álbum.</span>
            <button type="submit" className="btn btn-solid btn-sm">
              Criar álbum
            </button>
          </div>
        </form>
      )}

      {albums.length === 0 && (
        <div className="admin-card">
          <p className="admin-hint">Nenhum álbum ainda. Crie o primeiro para começar.</p>
        </div>
      )}

      {albums.map((album, albumIndex) => (
        <section className="admin-card album-admin" key={album.id}>
          <div className="album-admin-head">
            <div className="album-admin-cover">
              <img src={album.cover} alt="" />
            </div>
            <div className="album-admin-info">
              <h2>
                {album.name}
                {album.visible === false && <span className="badge is-off">Oculto</span>}
              </h2>
              <p>
                /portfolio/{album.slug || album.id} · {album.photos.length} foto(s)
              </p>
            </div>
            <div className="album-admin-actions">
              <button
                type="button"
                className="admin-icon-btn"
                title="Mover para cima"
                onClick={() => moveAlbum(album, -1)}
                disabled={albumIndex === 0}
              >
                ↑
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                title="Mover para baixo"
                onClick={() => moveAlbum(album, 1)}
                disabled={albumIndex === albums.length - 1}
              >
                ↓
              </button>
              <button
                type="button"
                className="btn btn-xs"
                onClick={() => setEditing({ ...album })}
              >
                Editar
              </button>
              <button
                type="button"
                className="btn btn-xs"
                onClick={() => updateAlbum(album.id, { visible: album.visible === false })}
              >
                {album.visible === false ? 'Publicar' : 'Ocultar'}
              </button>
              <button type="button" className="btn btn-xs btn-danger" onClick={() => deleteAlbum(album)}>
                Excluir
              </button>
            </div>
          </div>

          <div className="album-admin-body">
            {editing?.id === album.id && (
              <form className="album-edit" onSubmit={saveAlbumEdit}>
                <div className="admin-grid admin-grid-2">
                  <div className="admin-field">
                    <label>Nome</label>
                    <input
                      value={editing.name}
                      onChange={(event) => setEditing({ ...editing, name: event.target.value })}
                      required
                    />
                  </div>
                  <div className="admin-field">
                    <label>Frase de apoio</label>
                    <input
                      value={editing.subtitle || ''}
                      onChange={(event) => setEditing({ ...editing, subtitle: event.target.value })}
                    />
                  </div>
                  <div className="admin-field admin-field-full">
                    <label>Descrição</label>
                    <textarea
                      value={editing.description || ''}
                      onChange={(event) => setEditing({ ...editing, description: event.target.value })}
                    />
                  </div>
                </div>
                <div className="admin-form-footer">
                  <button type="button" className="btn btn-sm" onClick={() => setEditing(null)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-solid btn-sm">
                    Salvar álbum
                  </button>
                </div>
              </form>
            )}

            {album.photos.length > 0 ? (
              <div className="admin-photos">
                {album.photos.map((photo, index) => (
                  <div className="admin-photo" key={photo.id}>
                    <div className="admin-photo-img">
                      <img src={photo.file} alt={photo.alt || ''} loading="lazy" />
                      {album.cover === photo.file && <span className="admin-photo-badge">Capa</span>}
                    </div>
                    <div className="admin-photo-tools">
                      <button
                        type="button"
                        className="admin-icon-btn"
                        title="Mover para a esquerda"
                        onClick={() => movePhoto(album, photo.id, -1)}
                        disabled={index === 0}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn"
                        title="Mover para a direita"
                        onClick={() => movePhoto(album, photo.id, 1)}
                        disabled={index === album.photos.length - 1}
                      >
                        →
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn"
                        title="Usar como capa"
                        onClick={() => makeCover(album.id, photo.id)}
                      >
                        ★
                      </button>
                      <button
                        type="button"
                        className="admin-icon-btn is-danger"
                        title="Excluir foto"
                        onClick={() => deletePhoto(album.id, photo)}
                      >
                        ×
                      </button>
                    </div>
                    <input
                      value={photo.title || ''}
                      placeholder="Título da foto"
                      onChange={(event) => updatePhotoTitle(album.id, photo.id, event.target.value)}
                      onBlur={(event) => savePhotoTitle(photo.id, event.target.value)}
                      aria-label="Título da foto"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p className="admin-hint">Nenhuma foto neste álbum ainda.</p>
            )}

            <div className="upload-row">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={(event) => handleUpload(album.id, event.target.files, event.target)}
                aria-label={`Enviar fotos para ${album.name}`}
              />
              <span className="upload-hint">
                Selecione várias fotos. Elas são redimensionadas para 2400 px e comprimidas antes do
                envio.
              </span>
              {upload?.albumId === album.id && (
                <span className="upload-progress">
                  Enviando {upload.current + 1} de {upload.total}...
                </span>
              )}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
