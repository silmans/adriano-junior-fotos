/* Gera os arquivos finais do kit de marca (QR code embutido no cartão). */
const fs = require('node:fs');
const path = require('node:path');
const QRCode = require('qrcode');

const root = path.join(__dirname, '..');
const templates = path.join(__dirname, 'templates');
const brand = path.join(root, 'public', 'brand');

const WHATSAPP = '5585991096575';
const MESSAGE = 'Olá, Adriano! Vim pelo site e gostaria de um orçamento.';
const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MESSAGE)}`;

function read(file) {
  return fs.readFileSync(path.join(templates, file), 'utf8');
}

function write(file, content) {
  fs.writeFileSync(path.join(brand, file), content);
  console.log(`  ✓ public/brand/${file}`);
}

async function main() {
  fs.mkdirSync(brand, { recursive: true });

  const qrBuffer = await QRCode.toBuffer(link, {
    type: 'png',
    width: 900,
    margin: 1,
    errorCorrectionLevel: 'M',
    color: { dark: '#14110E', light: '#F8F4ED' },
  });

  fs.writeFileSync(path.join(brand, 'qr-whatsapp.png'), qrBuffer);
  console.log('  ✓ public/brand/qr-whatsapp.png');

  const dataUri = `data:image/png;base64,${qrBuffer.toString('base64')}`;

  write('cartao-visita-frente.svg', read('cartao-frente.svg'));
  write('cartao-visita-verso.svg', read('cartao-verso.svg').replace('__QR__', dataUri));
  write('post-instagram.svg', read('post-instagram.svg'));
  write('story-instagram.svg', read('story-instagram.svg'));

  console.log('\nKit de marca atualizado com sucesso.');
  console.log(`QR code aponta para: ${link}`);
}

main().catch((error) => {
  console.error('Falha ao gerar o kit de marca:', error);
  process.exit(1);
});
