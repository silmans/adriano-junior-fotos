import Link from 'next/link';
import { getDB } from '../../../../lib/store';
import { quoteStatusLabel } from '../../../../lib/data';

export const dynamic = 'force-dynamic';

function statusClass(status) {
  return (
    {
      novo: 'is-new',
      em_contato: 'is-contact',
      fechado: 'is-won',
      arquivado: 'is-archived',
    }[status] || 'is-new'
  );
}

export default async function DashboardPage() {
  const db = await getDB();
  const photos = db.albums.reduce((total, album) => total + album.photos.length, 0);
  const newQuotes = db.quotes.filter((quote) => quote.status === 'novo').length;
  const recent = db.quotes.slice(0, 5);

  const stats = [
    { number: db.albums.length, label: 'Álbuns no portfólio' },
    { number: photos, label: 'Fotografias publicadas' },
    { number: newQuotes, label: 'Orçamentos novos', accent: newQuotes > 0 },
    { number: db.testimonials.length, label: 'Depoimentos' },
  ];

  return (
    <>
      <div className="admin-topbar">
        <div className="admin-title">
          <h1>Visão geral</h1>
          <p>
            Tudo o que você publica aqui aparece no site na hora. As fotos são comprimidas
            automaticamente antes do envio.
          </p>
        </div>
        <div className="admin-actions">
          <Link href="/admin/portfolio" className="btn btn-solid btn-sm">
            Gerenciar portfólio
          </Link>
          <Link href="/" target="_blank" rel="noreferrer" className="btn btn-sm">
            Abrir o site
          </Link>
        </div>
      </div>

      <div className="admin-grid admin-grid-4" style={{ marginBottom: 18 }}>
        {stats.map((stat) => (
          <div className={`stat-card ${stat.accent ? 'is-accent' : ''}`} key={stat.label}>
            <span className="stat-number">{stat.number}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-grid admin-grid-2">
        <div className="admin-card">
          <h2 style={{ marginBottom: 14 }}>Últimos pedidos de orçamento</h2>

          {recent.length === 0 ? (
            <p className="admin-hint">
              Nenhum pedido ainda. Quando alguém preencher o formulário do site, ele aparece aqui.
            </p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Tipo</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((quote) => (
                    <tr key={quote.id}>
                      <td>
                        <div className="cell-name">{quote.name}</div>
                        <div className="cell-muted">
                          {new Date(quote.createdAt).toLocaleDateString('pt-BR')}
                        </div>
                      </td>
                      <td>{quote.eventType}</td>
                      <td>
                        <span className={`badge ${statusClass(quote.status)}`}>
                          {quoteStatusLabel(quote.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="admin-form-footer" style={{ marginTop: 18 }}>
            <Link href="/admin/orcamentos" className="btn btn-sm">
              Ver todos os pedidos
            </Link>
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ marginBottom: 14 }}>Atalhos</h2>
          <div className="admin-grid" style={{ gap: 10 }}>
            <Link href="/admin/portfolio" className="btn btn-sm" style={{ justifyContent: 'space-between' }}>
              Adicionar fotos ao portfólio <span>→</span>
            </Link>
            <Link href="/admin/catalogo" className="btn btn-sm" style={{ justifyContent: 'space-between' }}>
              Editar pacotes e valores <span>→</span>
            </Link>
            <Link href="/admin/depoimentos" className="btn btn-sm" style={{ justifyContent: 'space-between' }}>
              Gerenciar depoimentos <span>→</span>
            </Link>
            <Link href="/admin/config" className="btn btn-sm" style={{ justifyContent: 'space-between' }}>
              Alterar textos, contatos e senha <span>→</span>
            </Link>
            <Link href="/marca" className="btn btn-sm" style={{ justifyContent: 'space-between' }}>
              Abrir kit de marca <span>→</span>
            </Link>
          </div>

          <div className="admin-alert" style={{ marginTop: 18, marginBottom: 0 }}>
            <strong>Publicação:</strong> alterações no painel aparecem imediatamente no site. Faça
            backup das fotos originais no seu computador ou na nuvem.
          </div>
        </div>
      </div>

      <div className="admin-card" style={{ marginTop: 18 }}>
        <h3>Como o site está salvando os dados</h3>
        <p className="admin-hint">
          {process.env.BLOB_READ_WRITE_TOKEN
            ? 'As fotos e os dados estão no Vercel Blob, o que permite publicar na Vercel sem perder nada.'
            : 'Modo local: as fotos vão para public/uploads e os dados para data/site.json. Ao publicar na Vercel, conecte um Blob Store para ativar o armazenamento em nuvem.'}
        </p>
      </div>
    </>
  );
}
