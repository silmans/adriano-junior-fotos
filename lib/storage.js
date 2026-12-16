import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { put, del } from '@vercel/blob';

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB (o cliente já envia comprimido)
const ALLOWED = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/avif', '.avif'],
  ['image/gif', '.gif'],
]);

const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

export async function saveImage(file) {
  if (!file || typeof file === 'string') {
    throw new Error('Nenhum arquivo recebido.');
  }
  if (!ALLOWED.has(file.type)) {
    throw new Error('Formato inválido. Envie JPG, PNG, WEBP ou AVIF.');
  }
  if (file.size > MAX_BYTES) {
    throw new Error('A imagem passou de 8 MB. Reduza o tamanho e tente novamente.');
  }

  const extension = ALLOWED.get(file.type);
  const name = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${extension}`;

  if (useBlob) {
    const blob = await put(`fotos/${name}`, file, {
      access: 'public',
      addRandomSuffix: true,
      contentType: file.type,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
    return blob.url;
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOAD_DIR, name), buffer);
  return `/uploads/${name}`;
}

export async function deleteImage(url) {
  if (!url || typeof url !== 'string') return;
  try {
    if (url.startsWith('/uploads/')) {
      const file = path.join(UPLOAD_DIR, path.basename(url));
      await fs.unlink(file);
      return;
    }
    if (url.startsWith('https://') && url.includes('blob.vercel-storage.com')) {
      await del(url);
    }
  } catch (error) {
    console.warn('[upload] Não foi possível remover a imagem:', error.message);
  }
}

export { useBlob };
