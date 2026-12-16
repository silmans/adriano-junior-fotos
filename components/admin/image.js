export async function compressImage(file, { max = 2400, quality = 0.85 } = {}) {
  if (!file) throw new Error('Nenhum arquivo selecionado.');
  if (!file.type.startsWith('image/')) {
    throw new Error(`"${file.name}" não é uma imagem.`);
  }

  if (file.type === 'image/gif') return file;

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(
      `Não foi possível ler "${file.name}". Use JPG, PNG ou WEBP (fotos HEIC precisam ser convertidas).`
    );
  }

  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext('2d');
  context.imageSmoothingQuality = 'high';
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  if (!blob) throw new Error('Não foi possível comprimir a imagem.');

  const name = file.name.replace(/\.[^.]+$/, '') || 'foto';
  return new File([blob], `${name}.jpg`, { type: 'image/jpeg' });
}
