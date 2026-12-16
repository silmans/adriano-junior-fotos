import Link from 'next/link';
import Image from 'next/image';
import PortfolioExplorer from '../../../components/PortfolioExplorer';
import { getPublicData, whatsappLink } from '../../../lib/data';

export const metadata = {
  title: 'Portfólio',
  description:
    'Casamentos, ensaios, 15 anos, família e corporativo: uma seleção de histórias fotografadas por Adriano Júnior em Fortaleza e no Ceará.',
  alternates: { canonical: '/portfolio' },
};

export default async function PortfolioPage() {
  const { settings, albums } = await getPublicData();
  const totalPhotos = albums.reduce((total, album) => total + album.photos.length, 0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Portfólio</span>
            <h1 className="display h1">
              Histórias que eu tive a sorte de <em>fotografar</em>.
            </h1>
            <p>
              Uma seleção de casamentos, ensaios e celebrações. Cada imagem guarda um instante real
              — e é exatamente isso que eu procuro registrar.
            </p>
            <div className="page-hero-meta">
              <span>{albums.length} categorias</span>
              <span>{totalPhotos} fotografias</span>
              <span>{settings.city}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="album-cards">
            {albums.map((album) => (
              <Link href={`/portfolio/${album.slug || album.id}`} className="album-card" key={album.id}>
                <div className="album-card-media">
                  <span className="album-card-tag">{album.photos.length} fotos</span>
                  <Image
                    src={album.cover}
                    alt={`Capa do álbum ${album.name}`}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="album-card-body">
                  <h2 className="album-card-title">{album.name}</h2>
                  <span className="album-card-count">Ver álbum →</span>
                </div>
                <p>{album.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container container-wide">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Todas as fotografias</span>
              <h2 className="display h2">
                Navegue por <em>temas</em>.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: 360 }}>
              Clique em uma imagem para ampliar. Use as setas do teclado para navegar.
            </p>
          </div>

          <PortfolioExplorer albums={albums} />
        </div>
      </section>

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Próximo capítulo</span>
          <h2 className="display h2">
            Vamos criar as suas <em>memórias</em>?
          </h2>
          <p className="lead" style={{ maxWidth: 540 }}>
            Conte a data e o tipo de projeto. Eu respondo com disponibilidade e um orçamento sem
            compromisso.
          </p>
          <div className="cta-actions">
            <Link href="/orcamento" className="btn btn-gold">
              Solicitar orçamento
            </Link>
            <a
              className="btn btn-light"
              href={whatsappLink(settings, 'Olá, Adriano! Vi seu portfólio e gostaria de saber mais.')}
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
