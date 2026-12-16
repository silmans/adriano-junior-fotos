import Link from 'next/link';
import Image from 'next/image';
import Gallery from '../../components/Gallery';
import { getPublicData, whatsappLink } from '../../lib/data';

export const metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const { settings, albums, catalog, testimonials } = await getPublicData();

  const previewPhotos = albums.slice(0, 6).map((album) => ({
    ...album.photos[0],
    albumName: album.name,
    albumId: album.id,
  }));

  const [titleLead, ...titleRest] = settings.heroTitle.split(',');

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${settings.siteName} Fotografia`,
    image: `${process.env.NEXT_PUBLIC_SITE_URL || ''}${settings.heroImage}`,
    description: settings.heroText,
    telephone: `+${settings.whatsapp}`,
    email: settings.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Fortaleza', addressRegion: 'CE', addressCountry: 'BR' },
    sameAs: [settings.instagram],
    priceRange: 'R$ 450 - R$ 6.500',
    areaServed: 'Fortaleza e Ceará',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="hero">
        <div className="hero-media">
          <Image
            src={settings.heroImage}
            alt="Casal em ensaio fotográfico ao ar livre com luz de fim de tarde"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div className="hero-inner">
          <div className="container container-wide">
            <span className="kicker hero-kicker">{settings.heroKicker}</span>
            <h1 className="display h1">
              {titleLead},
              {titleRest.length > 0 && <em>{titleRest.join(',')}</em>}
            </h1>

            <div className="hero-bottom">
              <div>
                <p className="hero-text">{settings.heroText}</p>
                <div className="hero-actions">
                  <Link href="/orcamento" className="btn btn-light">
                    Solicitar orçamento
                  </Link>
                  <Link href="/portfolio" className="btn btn-light">
                    Ver portfólio
                  </Link>
                </div>
              </div>

              <div className="hero-side">
                <span className="hero-location">
                  {settings.city} · {settings.years} anos registrando histórias
                </span>
                <a
                  className="hero-scroll"
                  href="#sobre"
                  aria-label="Rolar para a próxima seção"
                >
                  Role para descobrir
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group}>
              {['Casamentos', 'Ensaios', '15 Anos', 'Família', 'Corporativo', 'Gestante', 'Eventos'].map(
                (item) => (
                  <span className="marquee-item" key={`${group}-${item}`}>
                    {item}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>

      <section className="section" id="sobre">
        <div className="container">
          <div className="split">
            <div className="split-label">
              <span className="eyebrow-number">01 — Sobre</span>
              <span className="kicker no-line">Adriano Júnior</span>
            </div>

            <div className="split-body" data-reveal>
              <h2 className="statement">
                {settings.aboutTitle.split(' ').map((word, index) =>
                  index === 2 ? (
                    <em key={`${word}-${index}`}>{word} </em>
                  ) : (
                    <span key={`${word}-${index}`}>{word} </span>
                  )
                )}
              </h2>

              <div className="about-copy">
                {settings.aboutText
                  .split('\n\n')
                  .slice(0, 2)
                  .map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
              </div>

              <div>
                <p className="signature">Adriano Júnior</p>
                <Link href="/sobre" className="link-arrow" style={{ marginTop: 14 }}>
                  Conhecer o fotógrafo
                </Link>
              </div>

              <div className="stats">
                <div className="stat">
                  <span className="stat-value">
                    {settings.years}
                    <span>+</span>
                  </span>
                  <span className="stat-label">anos de fotografia</span>
                </div>
                <div className="stat">
                  <span className="stat-value">
                    {settings.weddings}
                    <span>+</span>
                  </span>
                  <span className="stat-label">casamentos registrados</span>
                </div>
                <div className="stat">
                  <span className="stat-value">
                    {settings.sessions}
                    <span>+</span>
                  </span>
                  <span className="stat-label">ensaios e histórias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream" id="portfolio">
        <div className="container container-wide">
          <div className="section-head">
            <div className="section-head-copy" data-reveal>
              <span className="kicker">02 — Portfólio</span>
              <h2 className="display h2">
                Instantes que <em>continuam vivos</em>.
              </h2>
            </div>
            <Link href="/portfolio" className="link-arrow">
              Ver todas as histórias
            </Link>
          </div>

          <Gallery photos={previewPhotos} columns={3} />

          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <Link href="/portfolio" className="btn">
              Explorar o portfólio completo
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy" data-reveal>
              <span className="kicker">03 — Especialidades</span>
              <h2 className="display h2">
                Cada história pede <em>um olhar</em>.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: 380 }}>
              Escolha por onde começar. Todos os projetos são conduzidos de perto, do primeiro
              contato à entrega.
            </p>
          </div>

          <div className="album-list">
            {albums.map((album, index) => (
              <Link href={`/portfolio/${album.slug || album.id}`} className="album-row" key={album.id}>
                <span className="album-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="album-name">{album.name}</span>
                <span className="album-subtitle">{album.subtitle}</span>
                <span className="album-count">{album.photos.length} fotos</span>
                <span className="album-arrow">→</span>
                <span className="album-thumb" aria-hidden="true">
                  <Image src={album.cover} alt="" fill sizes="120px" style={{ objectFit: 'cover' }} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="catalog-teaser">
            <div className="catalog-teaser-copy" data-reveal>
              <span className="kicker">04 — Catálogo digital</span>
              <h2 className="display h2">
                Transparência do primeiro <em>clique</em> à entrega.
              </h2>
              <p className="lead">
                Pacotes, valores de referência e tudo o que está incluso em cada experiência.
                Consulte o catálogo digital e monte o orçamento ideal para a sua data.
              </p>

              <ul className="feature-list">
                <li>Ensaios a partir de R$ 450</li>
                <li>Casamentos com cobertura completa</li>
                <li>Álbuns impressos e galeria online</li>
                <li>Orçamento personalizado, sem compromisso</li>
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                <Link href="/catalogo" className="btn btn-light">
                  Abrir catálogo
                </Link>
                <Link href="/orcamento" className="btn btn-light">
                  Pedir orçamento
                </Link>
              </div>
            </div>

            <div className="catalog-teaser-media" aria-hidden="true">
              <div className="img-a">
                <Image
                  src={albums[0]?.photos[5]?.file || settings.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 1080px) 60vw, 30vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="img-b">
                <Image
                  src={albums[1]?.photos[2]?.file || settings.heroImage}
                  alt=""
                  fill
                  sizes="(max-width: 1080px) 45vw, 22vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="catalog-stamp">
                <span>Catálogo</span>
                <strong>2026</strong>
                <span>{catalog.groups.length} categorias</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-head-copy" data-reveal>
                <span className="kicker">05 — Depoimentos</span>
                <h2 className="display h2">
                  Quem já viveu <em>essa experiência</em>.
                </h2>
              </div>
            </div>

            <div className="testimonials">
              {testimonials.map((testimonial) => (
                <article className="testimonial" key={testimonial.id}>
                  <p className="testimonial-quote">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.event}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Vamos conversar</span>
          <h2 className="display h2">
            Sua história merece ser <em>lembrada</em>.
          </h2>
          <p className="lead" style={{ maxWidth: 560 }}>
            Me conte a data, o lugar e o que você imagina. Respondo pessoalmente em até 24 horas
            úteis com disponibilidade e um orçamento feito sob medida.
          </p>
          <div className="cta-actions">
            <Link href="/orcamento" className="btn btn-gold">
              Solicitar orçamento
            </Link>
            <a
              className="btn btn-light"
              href={whatsappLink(settings, 'Olá, Adriano! Vim pelo site e gostaria de conversar sobre um projeto.')}
              target="_blank"
              rel="noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
          <span className="small" style={{ color: 'rgba(248,244,237,.5)' }}>
            {settings.phoneDisplay} · {settings.instagramHandle}
          </span>
        </div>
      </section>
    </>
  );
}
