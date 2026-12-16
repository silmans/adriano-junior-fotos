'use client';

import { useMemo, useState } from 'react';
import Gallery from './Gallery';

export default function PortfolioExplorer({ albums }) {
  const [filter, setFilter] = useState('todas');

  const photos = useMemo(() => {
    return albums.flatMap((album) =>
      album.photos.map((photo) => ({
        ...photo,
        albumName: album.name,
        albumId: album.id,
      }))
    );
  }, [albums]);

  const filtered = filter === 'todas' ? photos : photos.filter((photo) => photo.albumId === filter);

  return (
    <div>
      <div className="filters" role="group" aria-label="Filtrar fotografias por categoria">
        <button
          type="button"
          className={`filter-chip ${filter === 'todas' ? 'is-active' : ''}`}
          onClick={() => setFilter('todas')}
        >
          Todas
        </button>
        {albums.map((album) => (
          <button
            key={album.id}
            type="button"
            className={`filter-chip ${filter === album.id ? 'is-active' : ''}`}
            onClick={() => setFilter(album.id)}
          >
            {album.name}
          </button>
        ))}
      </div>

      <Gallery photos={filtered} columns={3} />
    </div>
  );
}
