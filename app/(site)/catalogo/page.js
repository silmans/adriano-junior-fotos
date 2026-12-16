import Link from 'next/link';
import PrintButton from '../../../components/PrintButton';
import { formatBRL, getPublicData, whatsappLink } from '../../../lib/data';

export const metadata = {
  title: 'Catálogo digital',
  description:
    'Catálogo 2026 com pacotes e valores de ensaios, casamentos, 15 anos, família e corporativo. Orçamento personalizado com Adriano Júnior.',
  alternates: { canonical: '/catalogo' },
};

export default async function CatalogoPage() {
  const { settings, catalog } = await getPublicData();
  const totalPacotes = catalog.groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-inner">
            <span className="kicker">Catálogo digital · 2026</span>
            <h1 className="display h1">
              Pacotes e valores, <em>sem mistério</em>.
            </h1>
            <p>{catalog.intro}</p>
            <div className="page-hero-meta">
              <span>{catalog.groups.length} categorias</span>
              <span>{totalPacotes} pacotes</span>
              <span>Orçamento sem compromisso</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="catalog-intro">
            <div>
              <span className="kicker">Como funciona</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>
                Escolha um ponto de partida. O resto a gente <em>desenha junto</em>.
              </h2>
            </div>
            <div className="catalog-actions">
              <PrintButton />
              <Link href="/orcamento" className="btn btn-solid">
                Pedir orçamento
              </Link>
            </div>
          </div>

          {catalog.groups.map((group) => (
            <div className="catalog-group" key={group.id}>
              <div className="catalog-group-head">
                <h2 className="display">{group.name}</h2>
                <p>{group.description}</p>
              </div>

              <div className="price-grid">
                {group.items.map((item) => (
                  <article
                    className={`price-card ${item.featured ? 'is-featured' : ''}`}
                    key={item.id}
                  >
                    {item.featured && <span className="price-badge">Mais escolhido</span>}
                    <div className="price-head">
                      <h3 className="price-name">{item.name}</h3>
                      <span className="price-duration">{item.duration}</span>
                    </div>

                    <div className="price-value">
                      {formatBRL(item.price)}
                      <span className="price-unit">{item.unit}</span>
                    </div>

                    <p className="price-desc">{item.description}</p>

                    <ul className="price-includes">
                      {item.includes.map((included) => (
                        <li key={included}>{included}</li>
                      ))}
                    </ul>

                    <a
                      className="btn btn-sm"
                      href={whatsappLink(
                        settings,
                        `Olá, Adriano! Vi o pacote "${item.name}" no catálogo do site e gostaria de saber disponibilidade e detalhes.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Solicitar este pacote
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ))}

          <div className="extras">
            <div>
              <span className="kicker">Adicionais</span>
              <h2 className="display h2" style={{ marginTop: 14 }}>
                Para deixar do seu <em>jeito</em>.
              </h2>
              <p className="lead" style={{ marginTop: 16, maxWidth: 400 }}>
                Itens que podem ser somados a qualquer pacote. O valor final é confirmado no
                orçamento, conforme local e data.
              </p>
            </div>

            <div>
              <div className="extra-list">
                {catalog.extras.map((extra) => (
                  <div className="extra-row" key={extra.name}>
                    <span>{extra.name}</span>
                    <strong>{formatBRL(extra.price)}</strong>
                  </div>
                ))}
              </div>
              <p className="catalog-note" style={{ marginTop: 24 }}>
                <strong>Importante:</strong> os valores são de referência para 2026 e podem variar
                conforme deslocamento, duração e estrutura do evento. O orçamento enviado por
                Adriano é o valor final, com tudo descrito por escrito.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="kicker">Dúvidas frequentes</span>
              <h2 className="display h2">
                Antes de <em>reservar</em>.
              </h2>
            </div>
          </div>

          <div className="faq">
            <details>
              <summary>Como faço para reservar uma data?</summary>
              <p>
                O primeiro passo é enviar o pedido de orçamento pelo site ou chamar no WhatsApp.
                Confirmada a disponibilidade, a reserva é feita com um sinal de 30% e a assinatura
                de um contrato simples, com todos os detalhes combinados.
              </p>
            </details>
            <details>
              <summary>Quanto tempo leva para receber as fotos?</summary>
              <p>
                Ensaios ficam prontos em até 15 dias. Casamentos e eventos, em até 30 dias. Uma
                prévia com as melhores imagens é enviada em até 72 horas após o evento.
              </p>
            </details>
            <details>
              <summary>Você atende fora de Fortaleza?</summary>
              <p>
                Sim. Atendo todo o Ceará e outros estados. Deslocamento e hospedagem são calculados
                no orçamento, sempre combinados antes da reserva.
              </p>
            </details>
            <details>
              <summary>Como funciona o pagamento?</summary>
              <p>
                Sinal de 30% na reserva e o restante até a data do ensaio ou evento. Aceito Pix,
                transferência e cartão em até 3x. Para empresas, emito nota fiscal.
              </p>
            </details>
            <details>
              <summary>Posso escolher as fotos que serão tratadas?</summary>
              <p>
                Sim. A galeria online permite favoritar as imagens que você mais gostou. A seleção
                final é feita junto comigo, respeitando o número de fotos do pacote contratado.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="cta-panel">
        <div className="cta-inner">
          <span className="kicker no-line">Orçamento personalizado</span>
          <h2 className="display h2">
            Achou o seu pacote? <em>Vamos conversar</em>.
          </h2>
          <p className="lead" style={{ maxWidth: 540 }}>
            Envie a data e o local. Respondo com disponibilidade e todos os detalhes, sem
            compromisso.
          </p>
          <div className="cta-actions">
            <Link href="/orcamento" className="btn btn-gold">
              Pedir orçamento
            </Link>
            <a
              className="btn btn-light"
              href={whatsappLink(settings, 'Olá, Adriano! Vi o catálogo no site e gostaria de um orçamento.')}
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
