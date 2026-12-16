import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Gallery from '../../../../components/Gallery';
import { getAlbumBySlug, whatsappLink, getPublicData } from '../../../../lib/data';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { album } = await getAlbumBySlug(slug);
  if (!album) return { title: 'Álbum não encontrado' };

  return {
    title: album.name,
    description: album.description,
    alternates: { canonical: `/portfolio/${album.slug || album.id}` },
    openGraph: {
      title: `${album.name} · Adriano Júnior Fotografia`,
      description: album.description,
      images: [{ url: album.cover, alt: album.name }],
    },
  };
}

export default async function AlbumPage({ params }) {
  const { slug } = await params;
  const { album, next } = await getAlbumBySlug(slug);
  if (!album) notFound();

  const { settings } = await getPublicData();

  return (
    <>
      <section className="album-hero">
        <div className="hero-media">
          <Image
            src={album.cover}
            alt={`Capa do álbum ${album.name}`}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <div className="album-hero-inner container container-wide">
          <div className="breadcrumb">
            <Link href="/">Início</Link>
            <span>/</span>
            <Link href="/portfolio">Portfólio</Link>
            <span>/</span>
            <span>{album.name}</span>
          </div>
          <h1 className="display">{album.name}</h1>
          <p>{album.description}</p>
          <div className="page-hero-meta">
            <span>{album.photos.length} fotografias</span>
            <span>{album.subtitle}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container-wide">
          <Gallery photos={album.photos} columns={3} albumName={album.name} priority />

          <div className="album-nav">
            <Link href="/portfolio" className="link-arrow">
              Voltar ao portfólio
            </Link>
            {next && (
              <Link href={`/portfolio/${next.slug || next.id}`} className="link-arrow">
                Próximo: {next.name}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Gostou do que viu?</span>
          <h2 className="display h2">
            Sua história também pode ficar <em>assim</em>.
          </h2>
          <p className="lead" style={{ maxWidth: 520 }}>
            Me conte o que você imagina. Disponibilidade e valores sob medida para a sua data.
          </p>
          <div className="cta-actions">
            <Link href="/orcamento" className="btn btn-gold">
              Solicitar orçamento
            </Link>
            <a
              className="btn btn-light"
              href={whatsappLink(settings, `Olá, Adriano! Vi o álbum de ${album.name} no site e gostaria de saber mais.`)}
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
