'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

export default function Gallery({ photos, columns = 3, albumName = '', priority = false }) {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((value) => (value === null ? null : (value + 1) % photos.length)),
    [photos.length]
  );
  const prev = useCallback(
    () => setIndex((value) => (value === null ? null : (value - 1 + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') next();
      if (event.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open, close, next, prev]);

  const current = open ? photos[index] : null;

  return (
    <>
      <div className={`masonry masonry-${columns}`}>
        {photos.map((photo, i) => (
          <button
            type="button"
            key={photo.id}
            className="masonry-item"
            onClick={() => setIndex(i)}
            aria-label={`Ampliar foto: ${photo.title || photo.alt || 'fotografia'}`}
          >
            <img
              src={photo.file}
              alt={photo.alt || photo.title || albumName || 'Fotografia'}
              loading={priority && i < 3 ? 'eager' : 'lazy'}
              decoding="async"
            />
            {(photo.title || albumName) && (
              <span className="masonry-caption">
                {photo.title && <strong>{photo.title}</strong>}
                {albumName && <span>{albumName}</span>}
              </span>
            )}
          </button>
        ))}
      </div>

      {open && current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galeria de fotos">
          <div className="lightbox-top">
            <span>
              {albumName ? `${albumName} · ` : ''}
              {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <button type="button" className="lightbox-close" onClick={close} aria-label="Fechar" autoFocus>
              ×
            </button>
          </div>

          <div className="lightbox-stage" onClick={(event) => event.target === event.currentTarget && close()}>
            {photos.length > 1 && (
              <button type="button" className="lightbox-nav lightbox-prev" onClick={prev} aria-label="Foto anterior">
                ←
              </button>
            )}
            <div className="lightbox-image">
              <Image
                src={current.file}
                alt={current.alt || current.title || 'Fotografia'}
                fill
                sizes="100vw"
                priority
              />
            </div>
            {photos.length > 1 && (
              <button type="button" className="lightbox-nav lightbox-next" onClick={next} aria-label="Próxima foto">
                →
              </button>
            )}
          </div>

          <div className="lightbox-caption">
            {current.title || current.alt || ' '}
          </div>
        </div>
      )}
    </>
  );
}
