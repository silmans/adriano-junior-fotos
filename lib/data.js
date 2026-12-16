import { getDB } from './store.js';

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

export function onlyDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

export function whatsappLink(settings, message) {
  const number = onlyDigits(settings?.whatsapp || '');
  const text = encodeURIComponent(message || 'Olá! Vim pelo site e gostaria de saber mais sobre os seus serviços.');
  return `https://wa.me/${number}?text=${text}`;
}

export function instagramUrl(settings) {
  return settings?.instagram || 'https://www.instagram.com/';
}

export function sortAlbums(albums = []) {
  return [...albums].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
}

export function publicAlbums(db) {
  return sortAlbums(db.albums.filter((album) => album.visible !== false)).map((album) => ({
    ...album,
    slug: album.slug || album.id,
    photos: [...album.photos].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0)),
  }));
}

export async function getPublicData() {
  const db = await getDB();
  const albums = publicAlbums(db);
  const testimonials = [...db.testimonials]
    .filter((item) => item.visible !== false)
    .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

  return {
    settings: db.settings,
    albums,
    catalog: db.catalog,
    testimonials,
  };
}

export async function getAlbumBySlug(slug) {
  const db = await getDB();
  const albums = publicAlbums(db);
  const index = albums.findIndex((album) => album.slug === slug || album.id === slug);
  if (index === -1) return { album: null, next: null, albums };
  return {
    album: albums[index],
    next: albums[(index + 1) % albums.length] || null,
    albums,
  };
}

export function getCatalogGroups(db) {
  return db.catalog?.groups || [];
}

export function catalogItemCount(db) {
  return getCatalogGroups(db).reduce((total, group) => total + group.items.length, 0);
}

export function quoteStatusLabel(status) {
  return (
    {
      novo: 'Novo',
      em_contato: 'Em contato',
      fechado: 'Fechado',
      arquivado: 'Arquivado',
    }[status] || 'Novo'
  );
}
