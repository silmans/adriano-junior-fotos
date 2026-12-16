import QuoteForm from '../../../components/QuoteForm';
import { getPublicData, whatsappLink } from '../../../lib/data';

export const metadata = {
  title: 'Solicitar orçamento',
  description:
    'Solicite um orçamento de ensaio, casamento ou evento com Adriano Júnior. Resposta em até 24 horas úteis, sem compromisso.',
  alternates: { canonical: '/orcamento' },
};

export default async function OrcamentoPage() {
  const { settings } = await getPublicData();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Orçamento</span>
            <h1 className="display h1">
              Conte a data. Eu cuido da <em>luz</em>.
            </h1>
            <p>
              Preencha os detalhes abaixo para receber um orçamento personalizado. Quanto mais
              informação, mais preciso o retorno — mas você pode começar só com o essencial.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="quote-layout">
            <div className="form-card">
              <QuoteForm whatsappNumber={settings.whatsapp} />
            </div>

            <aside className="quote-aside">
              <div className="wa-box">
                <span className="kicker" style={{ color: 'var(--gold-soft)' }}>
                  Prefere agilidade?
                </span>
                <h3>Chame direto no WhatsApp</h3>
                <p>
                  Se a sua data está próxima ou você prefere conversar, é só mandar uma mensagem.
                  Respondo pessoalmente.
                </p>
                <a
                  className="btn btn-light btn-sm"
                  href={whatsappLink(settings, 'Olá, Adriano! Vim pelo site e gostaria de um orçamento.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir WhatsApp
                </a>
              </div>

              <div className="quote-aside-block">
                <h3>O que acontece depois</h3>
                <ul>
                  <li>Confiro a disponibilidade da sua data.</li>
                  <li>Envio o orçamento com o pacote ideal e o que está incluso.</li>
                  <li>Alinhamos local, horário e detalhes por WhatsApp ou chamada.</li>
                  <li>Reserva confirmada com contrato e sinal de 30%.</li>
                </ul>
              </div>

              <div className="quote-aside-block">
                <h3>Ajuda a agilizar</h3>
                <p>
                  Se já tiver: local do evento, horário da cerimônia, número de convidados e
                  referências de fotos que você gosta. Mas não se preocupe — a gente constrói isso
                  junto.
                </p>
              </div>

              <div className="quote-aside-block">
                <h3>Contato direto</h3>
                <p>
                  {settings.phoneDisplay}
                  <br />
                  {settings.email}
                  <br />
                  {settings.instagramHandle}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="steps">
            <div className="step">
              <h3>Você envia os detalhes</h3>
              <p>Data, tipo de projeto, local e o que você imagina. Leva menos de dois minutos.</p>
            </div>
            <div className="step">
              <h3>Eu respondo pessoalmente</h3>
              <p>Em até 24h úteis, com disponibilidade, opções de pacote e valor final.</p>
            </div>
            <div className="step">
              <h3>Reservamos a data</h3>
              <p>Alinhamos os detalhes, assinamos o contrato e o sinal garante a sua data.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
