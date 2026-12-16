import Link from 'next/link';
import { getPublicData } from '../../../lib/data';

export const metadata = {
  title: 'Kit de marca',
  description:
    'Logomarca, paleta, tipografia, cartão de visita e modelos para redes sociais do fotógrafo Adriano Júnior.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/marca' },
};

const colors = [
  { name: 'Preto tinta', hex: '#14110E', use: 'Fundos e textos principais' },
  { name: 'Creme', hex: '#F8F4ED', use: 'Fundos claros e respiro' },
  { name: 'Areia', hex: '#E2D6C4', use: 'Apoio e superfícies' },
  { name: 'Ouro', hex: '#B08B55', use: 'Detalhes e assinatura' },
];

export default async function MarcaPage() {
  const { settings } = await getPublicData();

  return (
    <>
      <section className="brand-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Kit de marca</span>
            <h1 className="display h1">
              Identidade <em>Adriano Júnior</em>.
            </h1>
            <p>
              Os arquivos-base da marca: logomarca, paleta, tipografia, cartão de visita e modelos
              para redes sociais. Tudo pronto para impressão e uso digital.
            </p>
            <div className="page-hero-meta">
              <span>Logomarca em SVG</span>
              <span>Cartão 9 × 5 cm</span>
              <span>Arquivos editáveis</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">01 — Logomarca</span>
              <h2 className="display">O monograma AJ</h2>
              <p>
                Um “A” que se transforma em “J” dentro de uma lente. Use sempre com margem de
                respiro equivalente à altura do círculo.
              </p>
            </div>

            <div>
              <div className="logo-grid">
                <div className="logo-tile">
                  <div className="logo-tile-stage">
                    <img src="/brand/logo-horizontal.svg" alt="Logomarca horizontal" />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Horizontal · fundo claro</span>
                    <a href="/brand/logo-horizontal.svg" download>
                      SVG
                    </a>
                  </div>
                </div>

                <div className="logo-tile is-dark">
                  <div className="logo-tile-stage">
                    <img src="/brand/logo-horizontal-branco.svg" alt="Logomarca horizontal para fundo escuro" />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Horizontal · fundo escuro</span>
                    <a href="/brand/logo-horizontal-branco.svg" download>
                      SVG
                    </a>
                  </div>
                </div>

                <div className="logo-tile">
                  <div className="logo-tile-stage">
                    <img src="/brand/logo-marca.svg" alt="Monograma AJ" style={{ width: 120 }} />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Monograma</span>
                    <a href="/brand/logo-marca.svg" download>
                      SVG
                    </a>
                  </div>
                </div>

                <div className="logo-tile is-dark">
                  <div className="logo-tile-stage">
                    <img src="/brand/logo-marca-branco.svg" alt="Monograma AJ para fundo escuro" style={{ width: 120 }} />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Monograma · fundo escuro</span>
                    <a href="/brand/logo-marca-branco.svg" download>
                      SVG
                    </a>
                  </div>
                </div>

                <div className="logo-tile">
                  <div className="logo-tile-stage">
                    <img src="/brand/logo-empilhado.svg" alt="Logomarca empilhada" style={{ maxWidth: 220 }} />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Empilhada</span>
                    <a href="/brand/logo-empilhado.svg" download>
                      SVG
                    </a>
                  </div>
                </div>

                <div className="logo-tile is-dark">
                  <div className="logo-tile-stage">
                    <img
                      src="/brand/logo-empilhado-branco.svg"
                      alt="Logomarca empilhada para fundo escuro"
                      style={{ maxWidth: 220 }}
                    />
                  </div>
                  <div className="logo-tile-foot">
                    <span>Empilhada · fundo escuro</span>
                    <a href="/brand/logo-empilhado-branco.svg" download>
                      SVG
                    </a>
                  </div>
                </div>
              </div>

              <div className="download-row">
                <a className="btn btn-sm" href="/brand/logo-marca.svg" download>
                  Baixar monograma
                </a>
                <a className="btn btn-sm" href="/favicon.svg" download>
                  Baixar favicon
                </a>
              </div>
            </div>
          </div>

          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">02 — Paleta</span>
              <h2 className="display">Tons da memória</h2>
              <p>
                Preto tinta, creme, areia e ouro. Uma paleta quente e atemporal, pensada para deixar
                as fotos serem as protagonistas.
              </p>
            </div>

            <div>
              <div className="swatches">
                {colors.map((color) => (
                  <div className="swatch" key={color.hex}>
                    <div className="swatch-color" style={{ background: color.hex }} />
                    <div className="swatch-info">
                      <strong>{color.name}</strong>
                      <span>{color.hex}</span>
                      <span>{color.use}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">03 — Tipografia</span>
              <h2 className="display">Serifa + sans</h2>
              <p>
                Cormorant Garamond para títulos e citações; Jost para textos, menus e informações.
                O contraste entre as duas cria a elegância da marca.
              </p>
            </div>

            <div className="type-specimen">
              <div className="type-row">
                <span>Cormorant Garamond · Light</span>
                <span className="type-display">Histórias reais, memórias que ficam.</span>
              </div>
              <div className="type-row">
                <span>Cormorant Garamond · Itálico</span>
                <span className="type-display" style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
                  A luz certa para cada instante.
                </span>
              </div>
              <div className="type-row">
                <span>Jost · Regular</span>
                <span className="type-sans">
                  Fotografia autoral de casamentos, ensaios e celebrações em Fortaleza, Ceará.
                  Direção leve, luz natural e entrega cuidadosa.
                </span>
              </div>
              <div className="type-row">
                <span>Jost · Caixa alta</span>
                <span className="type-sans" style={{ letterSpacing: '0.22em', fontSize: '0.72rem' }}>
                  CASAMENTOS · ENSAIOS · 15 ANOS · FAMÍLIA · CORPORATIVO
                </span>
              </div>
            </div>
          </div>

          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">04 — Cartão de visita</span>
              <h2 className="display">9 × 5 cm</h2>
              <p>
                Frente escura com o monograma; verso claro com contatos e QR code que abre a conversa
                no WhatsApp. Arquivos com 3 mm de sangria.
              </p>
              <div className="download-row">
                <a className="btn btn-sm" href="/brand/cartao-visita-frente.svg" download>
                  Baixar frente
                </a>
                <a className="btn btn-sm" href="/brand/cartao-visita-verso.svg" download>
                  Baixar verso
                </a>
              </div>
            </div>

            <div className="card-previews">
              <div className="card-preview">
                <img src="/brand/cartao-visita-frente.svg" alt="Frente do cartão de visita" />
                <span>Frente · 96 × 56 mm com sangria</span>
              </div>
              <div className="card-preview">
                <img src="/brand/cartao-visita-verso.svg" alt="Verso do cartão de visita" />
                <span>Verso · contatos e QR code</span>
              </div>
            </div>

            <div className="download-row">
              <Link href="/marca/cartao" className="btn btn-solid btn-sm">
                Abrir folha de impressão
              </Link>
              <a className="btn btn-sm" href="/brand/qr-whatsapp.png" download>
                Baixar QR code
              </a>
            </div>
          </div>

          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">05 — Redes sociais</span>
              <h2 className="display">Modelos prontos</h2>
              <p>
                Post quadrado e story para anúncios, datas e novidades. Substitua o texto mantendo
                as fontes e as margens.
              </p>
            </div>

            <div className="card-previews">
              <div className="card-preview">
                <img src="/brand/post-instagram.svg" alt="Modelo de post para Instagram" />
                <span>Post 1080 × 1080 px</span>
              </div>
              <div className="card-preview">
                <img src="/brand/story-instagram.svg" alt="Modelo de story para Instagram" style={{ maxHeight: 420, objectFit: 'contain' }} />
                <span>Story 1080 × 1920 px</span>
              </div>
            </div>

            <div className="download-row">
              <a className="btn btn-sm" href="/brand/post-instagram.svg" download>
                Baixar post
              </a>
              <a className="btn btn-sm" href="/brand/story-instagram.svg" download>
                Baixar story
              </a>
            </div>
          </div>

          <div className="brand-block">
            <div className="brand-block-title">
              <span className="kicker">06 — Boas práticas</span>
              <h2 className="display">Uso da marca</h2>
            </div>

            <div className="brand-notes">
              <div>
                <h3>Margem de respiro</h3>
                <p>
                  Mantenha ao redor da logomarca um espaço livre mínimo igual à altura do círculo do
                  monograma. Nada de textos ou imagens encostados.
                </p>
              </div>
              <div>
                <h3>Não distorça</h3>
                <p>
                  Redimensione sempre proporcionalmente. Não altere cores, não aplique sombras e não
                  gire o monograma.
                </p>
              </div>
              <div>
                <h3>Contraste</h3>
                <p>
                  Use a versão escura sobre fundos claros e a versão clara sobre fundos escuros ou
                  fotos com bastante contraste.
                </p>
              </div>
              <div>
                <h3>Sobre fotos</h3>
                <p>
                  Prefira áreas calmas da imagem para aplicar a logomarca. Se necessário, escureça
                  levemente a foto para garantir a leitura.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Tudo pronto</span>
          <h2 className="display h2">
            A marca está pronta. <em>A próxima foto é sua.</em>
          </h2>
          <p className="lead" style={{ maxWidth: 520 }}>
            Volte ao site para ver o portfólio ou fale com o Adriano para reservar uma data.
          </p>
          <div className="cta-actions">
            <Link href="/portfolio" className="btn btn-light">
              Ver portfólio
            </Link>
            <Link href="/orcamento" className="btn btn-gold">
              Solicitar orçamento
            </Link>
          </div>
          <span className="small" style={{ color: 'rgba(248,244,237,.5)' }}>
            {settings.phoneDisplay} · {settings.instagramHandle}
          </span>
        </div>
      </section>
    </>
  );
}
