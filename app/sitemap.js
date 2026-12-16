import { getDB } from '../lib/store';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const db = await getDB();

  const routes = ['', '/portfolio', '/catalogo', '/sobre', '/contato', '/orcamento'].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));

  const albums = db.albums
    .filter((album) => album.visible !== false)
    .map((album) => ({
      url: `${base}/portfolio/${album.slug || album.id}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [...routes, ...albums];
}
