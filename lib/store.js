import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { put, list, del } from '@vercel/blob';
import { createSeed } from './seed.js';

// No Vercel Blob cada gravação cria um arquivo novo (URL única). Assim a leitura
// nunca recebe uma versão antiga do cache do CDN, que tem mínimo de 60 s.
const BLOB_PREFIX = 'data/site-';
const LEGACY_BLOB_PATH = 'data/site.json';
const BLOB_BACKUPS = 4; // versões anteriores mantidas além da atual

const LOCAL_DIR = path.join(process.cwd(), 'data');
const LOCAL_FILE = path.join(LOCAL_DIR, 'site.json');

const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);

async function fetchBlobJSON(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Não foi possível ler os dados do Vercel Blob (${response.status}).`);
  }
  return response.json();
}

function byNewestFirst(a, b) {
  if (a.pathname === b.pathname) return 0;
  return a.pathname < b.pathname ? 1 : -1;
}

async function readRemote() {
  const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 1000 });
  if (blobs.length) {
    const latest = [...blobs].sort(byNewestFirst)[0];
    return fetchBlobJSON(latest.url);
  }

  // Compatibilidade com o formato anterior (arquivo único data/site.json).
  const legacy = await list({ prefix: LEGACY_BLOB_PATH, limit: 1 });
  if (!legacy.blobs.length) return null;
  return fetchBlobJSON(legacy.blobs[0].url);
}

async function writeRemote(db) {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const pathname = `${BLOB_PREFIX}${stamp}-${randomUUID().slice(0, 8)}.json`;

  await put(pathname, JSON.stringify(db, null, 2), {
    access: 'public',
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });

  // Mantém só as versões mais recentes para o armazenamento não crescer sem limite.
  try {
    const { blobs } = await list({ prefix: BLOB_PREFIX, limit: 1000 });
    const older = blobs
      .filter((blob) => blob.pathname !== pathname)
      .sort(byNewestFirst)
      .slice(BLOB_BACKUPS);
    if (older.length) await del(older.map((blob) => blob.url));
  } catch (error) {
    console.warn('[dados] Não foi possível limpar versões antigas no Vercel Blob:', error.message);
  }
}

async function readLocal() {
  try {
    const raw = await fs.readFile(LOCAL_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function writeLocal(db) {
  await fs.mkdir(LOCAL_DIR, { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(db, null, 2), 'utf8');
}

function normalizeDB(db) {
  let changed = false;

  for (const album of db.albums || []) {
    if (!album.slug && album.id) {
      album.slug = album.id;
      changed = true;
    }
    if (album.slug && !album.id) {
      album.id = album.slug;
      changed = true;
    }
  }

  return changed;
}

export async function getDB() {
  let db = useBlob ? await readRemote() : await readLocal();

  if (!db) {
    db = createSeed();
    try {
      await saveDB(db);
      console.log(
        useBlob
          ? '[dados] Banco inicial criado no Vercel Blob.'
          : '[dados] Banco inicial criado em data/site.json.'
      );
    } catch (error) {
      // Sem armazenamento gravavel (ex.: Vercel sem Blob conectado), o site ainda abre com o conteudo inicial.
      if (process.env.NODE_ENV !== 'production' || useBlob) throw error;
      console.error(
        '[dados] Nao foi possivel salvar os dados iniciais. Conecte um Vercel Blob Store ao projeto para o painel funcionar.',
        error.message
      );
    }
  }

  if (normalizeDB(db)) {
    try {
      await saveDB(db);
      console.log('[dados] Banco normalizado (slug dos albuns).');
    } catch (error) {
      console.warn('[dados] Nao foi possivel persistir a normalizacao:', error.message);
    }
  }

  return db;
}

export async function saveDB(db) {
  db.updatedAt = new Date().toISOString();
  if (useBlob) {
    await writeRemote(db);
  } else {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL) {
      throw new Error(
        'Armazenamento não configurado: conecte um Vercel Blob Store ao projeto (variável BLOB_READ_WRITE_TOKEN).'
      );
    }
    await writeLocal(db);
  }
  return db;
}

export async function updateDB(mutator) {
  const db = await getDB();
  const result = await mutator(db);
  await saveDB(db);
  return result ?? db;
}

export function storageMode() {
  return useBlob ? 'vercel-blob' : 'local';
}
