import Link from 'next/link';
import PrintButton from '../../../components/PrintButton';

export const metadata = {
  title: 'Cartão de visita · impressão',
  description: 'Folha pronta para impressão do cartão de visita de Adriano Júnior.',
  robots: { index: false, follow: false },
};

export default function CartaoPage() {
  return (
    <div className="print-page">
      <div className="print-toolbar no-print">
        <div>
          <h1>Cartão de visita · Adriano Júnior</h1>
          <p>Frente e verso em 9 × 5 cm. Imprima em papel 300 g com acabamento fosco.</p>
        </div>
        <div className="print-toolbar-actions">
          <Link href="/marca" className="btn btn-sm">
            Voltar ao kit
          </Link>
          <PrintButton className="btn btn-solid btn-sm" />
        </div>
      </div>

      <div className="sheet">
        <div className="print-card">
          <img src="/brand/cartao-visita-frente.svg" alt="Frente do cartão de visita" />
        </div>
        <div className="print-card">
          <img src="/brand/cartao-visita-verso.svg" alt="Verso do cartão de visita" />
        </div>
      </div>

      <p className="print-hint">
        <strong>Como imprimir:</strong> use a opção “Salvar como PDF” e envie o arquivo para a
        gráfica, ou imprima em casa em papel couché 300 g. Ao imprimir, desative “Ajustar à página”
        e mantenha a escala em 100%. As artes têm 3 mm de sangria; o corte final é 9 × 5 cm.
        <br />
        <strong>Dica:</strong> para impressão profissional, peça ao fornecedor para usar os arquivos
        SVG da pasta <code>/brand</code> e aplicar laminação fosca.
      </p>
    </div>
  );
}
