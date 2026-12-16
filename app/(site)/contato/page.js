import Link from 'next/link';
import QuoteForm from '../../../components/QuoteForm';
import { getPublicData, whatsappLink } from '../../../lib/data';

export const metadata = {
  title: 'Contato',
  description:
    'Fale com Adriano Júnior pelo WhatsApp, Instagram ou envie um pedido de orçamento. Fotografia em Fortaleza, Ceará.',
  alternates: { canonical: '/contato' },
};

export default async function ContatoPage() {
  const { settings } = await getPublicData();

  const cards = [
    {
      label: 'WhatsApp',
      value: settings.phoneDisplay,
      href: whatsappLink(settings, 'Olá, Adriano! Vim pelo site e gostaria de conversar.'),
      external: true,
    },
    {
      label: 'Instagram',
      value: settings.instagramHandle,
      href: settings.instagram,
      external: true,
    },
    {
      label: 'E-mail',
      value: settings.email,
      href: `mailto:${settings.email}`,
      external: false,
    },
    {
      label: 'Atendimento',
      value: settings.city,
      href: null,
    },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Contato</span>
            <h1 className="display h1">
              Vamos conversar sobre a sua <em>história</em>.
            </h1>
            <p>
              Preencha o formulário ou chame direto no WhatsApp. Respondo pessoalmente em até 24
              horas úteis.
            </p>
            <div className="page-hero-meta">
              <span>Resposta em até 24h úteis</span>
              <span>{settings.city}</span>
              <span>Segunda a sábado</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <span className="kicker">Canais diretos</span>
              <div className="contact-cards" style={{ marginTop: 22 }}>
                {cards.map((card) => {
                  const content = (
                    <>
                      <span className="contact-card-label">{card.label}</span>
                      <span className="contact-card-value">{card.value}</span>
                      {card.href && <span className="contact-card-arrow">↗</span>}
                    </>
                  );

                  return card.href ? (
                    <a
                      key={card.label}
                      href={card.href}
                      className="contact-card"
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noreferrer' : undefined}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="contact-card" key={card.label}>
                      {content}
                    </div>
                  );
                })}
              </div>

              <div className="contact-note" style={{ marginTop: 28 }}>
                <h3>Atendimento</h3>
                <p>
                  Segunda a sexta, das 9h às 18h. Sábados e domingos são reservados para ensaios e
                  casamentos — se eu estiver em evento, respondo na segunda.
                </p>
                <Link href="/orcamento">Enviar um pedido detalhado →</Link>
              </div>
            </div>

            <div className="form-card">
              <span className="kicker">Pedido de orçamento</span>
              <h2 className="display h3" style={{ margin: '14px 0 22px' }}>
                Conte o que você imagina.
              </h2>
              <QuoteForm whatsappNumber={settings.whatsapp} compact />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Dúvidas rápidas</span>
              <h2 className="display h2">
                Talvez você queira <em>saber</em>.
              </h2>
            </div>
          </div>

          <div className="faq">
            <details>
              <summary>Qual o prazo de resposta?</summary>
              <p>
                Respondo em até 24 horas úteis. Se o pedido for para uma data próxima, é mais rápido
                chamar direto no WhatsApp.
              </p>
            </details>
            <details>
              <summary>Como sei se a minha data está disponível?</summary>
              <p>
                Basta enviar a data no formulário. Eu confirmo a disponibilidade e, se estiver
                livre, envio o orçamento com as opções de pacote.
              </p>
            </details>
            <details>
              <summary>Você faz ensaios em estúdio?</summary>
              <p>
                Sim, além de locações externas e na sua casa. Também posso sugerir espaços em
                Fortaleza de acordo com o estilo do ensaio.
              </p>
            </details>
            <details>
              <summary>Preciso pagar para receber o orçamento?</summary>
              <p>
                Não. O orçamento é gratuito e sem compromisso. A reserva só acontece quando você
                decide seguir com o projeto.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
