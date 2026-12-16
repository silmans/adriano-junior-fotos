import Link from 'next/link';
import Image from 'next/image';
import { getPublicData, whatsappLink } from '../../../lib/data';

export const metadata = {
  title: 'Sobre Adriano Júnior',
  description:
    'Conheça Adriano Júnior, fotógrafo em Fortaleza especializado em casamentos, ensaios e retratos com luz natural.',
  alternates: { canonical: '/sobre' },
};

export default async function SobrePage() {
  const { settings } = await getPublicData();
  const paragraphs = settings.aboutText.split('\n\n');

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Sobre</span>
            <h1 className="display h1">
              Por trás da câmera, <em>um olhar atento</em>.
            </h1>
            <p>
              Mais do que fotografar, acompanhar. Conhecer as pessoas, entender o que importa e
              estar no lugar certo quando o momento acontece.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-hero">
            <div className="about-portrait">
              <Image
                src={settings.aboutImage}
                alt="Adriano Júnior segurando uma câmera em luz de fim de tarde"
                fill
                sizes="(max-width: 1080px) 100vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div className="about-body" data-reveal>
              <span className="kicker">Adriano Júnior</span>
              <h2 className="display h2">{settings.aboutTitle}</h2>

              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 30)}>{paragraph}</p>
              ))}

              <div className="about-facts">
                <div>
                  <span>Base</span>
                  <strong>Fortaleza, Ceará</strong>
                </div>
                <div>
                  <span>Atuação</span>
                  <strong>Ceará e todo o Brasil</strong>
                </div>
                <div>
                  <span>Especialidades</span>
                  <strong>Casamentos e ensaios</strong>
                </div>
                <div>
                  <span>Desde</span>
                  <strong>{new Date().getFullYear() - Number(settings.years || 8)}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                <Link href="/orcamento" className="btn btn-solid">
                  Solicitar orçamento
                </Link>
                <a
                  className="btn"
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver no Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="quote-block">
            <span className="kicker">Filosofia de trabalho</span>
            <blockquote>
              “A melhor foto não é a mais posada. É aquela em que você se reconhece — e lembra
              exatamente <em>como se sentiu</em> naquele instante.”
            </blockquote>
            <span className="small" style={{ color: 'rgba(248,244,237,.55)' }}>
              Adriano Júnior
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Como trabalhamos</span>
              <h2 className="display h2">
                Do primeiro contato à <em>entrega</em>.
              </h2>
            </div>
            <p className="lead" style={{ maxWidth: 380 }}>
              Um processo simples, próximo e transparente — para você só precisar aproveitar o dia.
            </p>
          </div>

          <div className="steps">
            <div className="step">
              <h3>Conversa e alinhamento</h3>
              <p>
                Entendo a data, o local, o número de pessoas e o que você imagina. A partir disso,
                monto o orçamento e sugiro o pacote mais adequado.
              </p>
            </div>
            <div className="step">
              <h3>Direção leve no dia</h3>
              <p>
                Nada de poses engessadas. Conduzo com calma, sugiro movimentos e deixo o afeto
                acontecer. Você só precisa estar presente.
              </p>
            </div>
            <div className="step">
              <h3>Seleção e entrega</h3>
              <p>
                Trato cada imagem com cuidado, monto uma galeria online privada e, quando contratado,
                envio o álbum impresso com acabamento fine art.
              </p>
            </div>
          </div>

          <div className="stats" style={{ marginTop: 56 }}>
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
      </section>

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Vamos nos conhecer</span>
          <h2 className="display h2">
            Me conte a sua <em>história</em>.
          </h2>
          <p className="lead" style={{ maxWidth: 520 }}>
            Será um prazer conversar sobre o seu casamento, ensaio ou projeto. Respondo
            pessoalmente.
          </p>
          <div className="cta-actions">
            <Link href="/orcamento" className="btn btn-gold">
              Solicitar orçamento
            </Link>
            <a
              className="btn btn-light"
              href={whatsappLink(settings, 'Olá, Adriano! Conheci seu trabalho pelo site e gostaria de conversar.')}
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
