# Adriano Júnior · Fotografia

Site completo, catálogo digital e kit de marca para o fotógrafo **Adriano Júnior** (Fortaleza · Ceará), com área administrativa para atualizar o portfólio, o catálogo, os depoimentos e acompanhar pedidos de orçamento.

Feito em **Next.js 15 (App Router)** e pronto para publicar na **Vercel**.

---

## O que está incluído

| Item | Onde |
| --- | --- |
| Site institucional (home, portfólio, sobre, contato) | `app/(site)/` |
| Catálogo digital com pacotes, valores e adicionais | `/catalogo` |
| Formulário de orçamento que salva no painel e gera link do WhatsApp | `/orcamento`, `/contato` |
| Botões de WhatsApp com mensagem pronta em todo o site | `components/WhatsAppFloat.js` |
| Área do fotógrafo com login | `/admin` |
| Portfólio dinâmico: álbuns, upload de fotos, capa, ordem, títulos | `/admin/portfolio` |
| Catálogo editável (grupos, pacotes, valores, adicionais) | `/admin/catalogo` |
| Pedidos de orçamento com status, WhatsApp e exportação CSV | `/admin/orcamentos` |
| Depoimentos editáveis | `/admin/depoimentos` |
| Textos, contatos, números, imagens e senha | `/admin/config` |
| Logomarca (SVG), cartão de visita (SVG com QR code) e modelos para Instagram | `/marca` e `public/brand/` |
| Folha de impressão do cartão de visita | `/marca/cartao` |
| Logo e favicon | `public/favicon.svg`, `public/brand/` |
| SEO: metadados, Open Graph, JSON-LD, sitemap e robots | `app/layout.js`, `app/sitemap.js`, `app/robots.js` |

Contatos já configurados:

- **WhatsApp:** (85) 99109-6575 → `5585991096575`
- **Instagram:** [@adrianojuniorfotos](https://www.instagram.com/adrianojuniorfotos/)

---

## Rodando localmente

Requisitos: Node.js 18.18 ou superior.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

- Painel: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Senha inicial:** `adriano2026` (troque em **Configurações → Senha do painel**)

Sem a variável `BLOB_READ_WRITE_TOKEN`, o projeto roda em **modo local**:

- Dados: `data/site.json` (criado automaticamente na primeira execução)
- Fotos enviadas pelo painel: `public/uploads/`

Para começar do zero, apague `data/site.json` — o conteúdo inicial é recriado.

### Scripts

| Comando | Função |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção local |
| `npm run brand` | Regenera o QR code e os arquivos finais do cartão/post/story em `public/brand/` |

---

## Publicando na Vercel

> **Publicado:** https://adriano-junior-fotos.vercel.app — projeto `silmans/adriano-junior-fotos`, região `gru1` (São Paulo), com Vercel Blob conectado (`BLOB_READ_WRITE_TOKEN`), `SESSION_SECRET` e `NEXT_PUBLIC_SITE_URL` configurados.
>
> O código também está no GitHub (repositório privado `silmans/adriano-junior-fotos`), conectado a este projeto na Vercel: **todo `git push` na branch `main` gera um deploy automático em produção**. Também é possível publicar manualmente com `vercel.cmd deploy --prod` (ou `npx vercel --prod`).

O projeto já está no padrão da Vercel (`vercel.json` incluso, região `gru1` · São Paulo).

### 1. Envie o código para o GitHub

```bash
git init
git add .
git commit -m "Site Adriano Júnior"
git remote add origin https://github.com/SEU-USUARIO/adriano-junior-fotos.git
git push -u origin main
```

### 2. Importe na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório.
2. Framework detectado: **Next.js**. Não altere os comandos de build.
3. Antes de clicar em **Deploy**, configure as variáveis de ambiente abaixo.

### 3. Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `BLOB_READ_WRITE_TOKEN` | **Sim** (produção) | Criada automaticamente ao conectar um **Blob Store** ao projeto. Guarda as fotos e o banco de dados (`data/site.json`) na nuvem. |
| `SESSION_SECRET` | Recomendada | Chave para assinar o cookie do login. Gere com `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`. |
| `ADMIN_PASSWORD` | Opcional | Define a senha do painel. Se preenchida, tem prioridade sobre a senha salva no banco (útil para recuperar o acesso). |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | URL pública final, ex.: `https://adrianojuniorfotos.com.br`. Usada em SEO, sitemap e links absolutos. |

### 4. Conecte o Vercel Blob

No projeto da Vercel: **Storage → Create Database → Blob → Connect**. O token `BLOB_READ_WRITE_TOKEN` é adicionado ao projeto automaticamente. Faça um novo deploy se necessário.

> Sem o Blob conectado, o site até abre com o conteúdo inicial, mas o painel não consegue salvar alterações (o disco das funções da Vercel é somente leitura).

### 5. Deploy e primeiro acesso

1. Clique em **Deploy**.
2. Acesse `https://SEU-DOMINIO/admin`.
3. Entre com a senha (`ADMIN_PASSWORD`, se definida, ou `adriano2026`).
4. Vá em **Configurações → Senha do painel** e defina uma senha nova (se não estiver usando `ADMIN_PASSWORD`).
5. Em **Configurações**, revise textos, e-mail, números e fotos de capa.

### Domínio próprio

Em **Settings → Domains**, adicione `adrianojuniorfotos.com.br` e siga as instruções de DNS. Depois atualize `NEXT_PUBLIC_SITE_URL` e faça um novo deploy.

---

## Como usar o painel

### Portfólio (`/admin/portfolio`)

- **+ Novo álbum:** cria uma categoria (ex.: Casamentos, Ensaios…). O endereço é gerado automaticamente (`/portfolio/nome-do-album`).
- **Enviar fotos:** selecione várias imagens de uma vez. Elas são redimensionadas para até 2400 px e comprimidas em JPG no próprio navegador antes do envio — assim cada arquivo fica bem abaixo do limite de 4,5 MB por requisição da Vercel.
- **Organizar:** setas ← → mudam a ordem; ★ define a capa; o campo de texto abaixo de cada foto é o título exibido na galeria.
- **Editar / Ocultar / Excluir:** edite nome, frase e descrição; oculte um álbum sem apagá-lo; exclua com confirmação (as fotos do álbum também são removidas do armazenamento).
- As setas ↑ ↓ no topo do álbum mudam a ordem das categorias no site.

Formatos aceitos: JPG, PNG, WEBP e AVIF. Fotos em **HEIC** (iPhone) precisam ser convertidas antes (ou exportadas como JPG).

### Catálogo (`/admin/catalogo`)

Edite a introdução, os grupos (Ensaios, Casamentos…), os pacotes (nome, valor, rótulo, duração, descrição, itens inclusos, destaque “Mais escolhido”) e os adicionais. Clique em **Salvar catálogo** para publicar.

### Orçamentos (`/admin/orcamentos`)

Cada envio do formulário do site vira um pedido aqui. Você pode:

- filtrar por status (Novo, Em contato, Fechado, Arquivado);
- abrir a mensagem completa;
- responder no WhatsApp com um clique (abre a conversa com mensagem pronta);
- **Exportar CSV** para abrir no Excel/Google Sheets.

### Depoimentos (`/admin/depoimentos`)

Adicione, reordene, oculte ou remova depoimentos exibidos na home.

### Configurações (`/admin/config`)

- Textos da página inicial e da seção Sobre;
- Troca das imagens de capa e da seção Sobre;
- WhatsApp (número usado nos botões e no QR code do cartão), Instagram, e-mail, cidade;
- Números exibidos na home;
- Alteração da senha do painel.

---

## Formulário de orçamento e WhatsApp

- O formulário fica em `/orcamento` e também em `/contato`.
- Ao enviar, o pedido é salvo no banco e aparece no painel. Em seguida, o visitante vê um botão **“Continuar no WhatsApp”** com uma mensagem pronta contendo os dados preenchidos.
- Todos os botões de WhatsApp do site usam o número salvo em **Configurações → WhatsApp**.
- Há proteção contra spam por honeypot e limite de envios por IP.

---

## Kit de marca (`/marca`)

Arquivos em `public/brand/`:

| Arquivo | Uso |
| --- | --- |
| `logo-horizontal.svg` / `logo-horizontal-branco.svg` | Assinatura principal (fundo claro / escuro) |
| `logo-marca.svg` / `logo-marca-branco.svg` | Monograma “AJ” (ícone, redes sociais, favicon) |
| `logo-empilhado.svg` / `logo-empilhado-branco.svg` | Versão vertical |
| `cartao-visita-frente.svg` | Frente do cartão — 96 × 56 mm (9 × 5 cm + 3 mm de sangria) |
| `cartao-visita-verso.svg` | Verso com contatos e QR code para o WhatsApp |
| `qr-whatsapp.png` | QR code avulso |
| `post-instagram.svg` | Modelo de post 1080 × 1080 |
| `story-instagram.svg` | Modelo de story 1080 × 1920 |
| `public/favicon.svg` | Ícone do site |

- **Impressão:** abra `/marca/cartao` e clique em **Imprimir / Salvar em PDF**, ou envie os SVGs para a gráfica. Recomendado: papel couché 300 g com laminação fosca.
- **Editar o QR code:** altere o número/mensagem em `scripts/build-brand.js` e rode `npm run brand`.
- As fontes da marca são **Cormorant Garamond** (títulos) e **Jost** (textos), carregadas pelo Google Fonts via `next/font`. Os SVGs usam essas fontes com fallback para Georgia/Arial — para impressão profissional, peça à gráfica para converter os textos em curvas ou instale as fontes.

### Paleta

| Cor | Hex |
| --- | --- |
| Preto tinta | `#14110E` |
| Creme | `#F8F4ED` |
| Areia | `#E2D6C4` |
| Ouro | `#B08B55` (principal) · `#D3B689` (claro) |

---

## Estrutura do projeto

```
app/
  (site)/            páginas públicas (layout com header, footer e WhatsApp)
  admin/             login + painel (rota protegida)
  api/               rotas de orçamento e CRUD do painel
  marca/cartao/      folha de impressão do cartão (sem layout do site)
  layout.js          fontes e metadados globais
  globals.css        estilos do site
components/          componentes do site e do painel
lib/
  seed.js            conteúdo inicial (textos, álbuns, catálogo, depoimentos)
  store.js           leitura/gravação dos dados (Vercel Blob ou arquivo local)
  storage.js         upload/download de imagens (Vercel Blob ou public/uploads)
  auth.js            senha, sessão e cookie
  data.js            helpers de formatação e consulta
public/
  brand/             kit de marca
  img/photos/        imagens de exemplo
scripts/             geração do kit de marca (QR code)
```

---

## Observações importantes

- **Fotos de exemplo:** as imagens em `public/img/photos/` são placeholders do Unsplash para a demonstração. Substitua por fotos reais do Adriano pelo painel (álbuns e Configurações → imagens de capa/Sobre). Se quiser, apague as antigas de `public/img/photos/`.
- **Conteúdo inicial:** textos, números (8 anos, 120 casamentos, 300 ensaios), depoimentos, prazos, valores do catálogo e o e-mail `contato@adrianojuniorfotos.com.br` são exemplos editáveis no painel. Confirme os dados reais antes de divulgar.
- **Dados no Vercel Blob:** o arquivo `data/site.json` fica em um blob público com URL difícil de adivinhar (contém o ID aleatório do store). Os pedidos de orçamento ficam nesse arquivo; evite divulgá-lo.
- **Backup:** guarde as fotos originais e, se quiser, exporte periodicamente os orçamentos em CSV.
- **Segurança:** em produção, defina `SESSION_SECRET`. O cookie de sessão é `HttpOnly`, `SameSite=Lax` e `Secure` em produção. O login tem limite de tentativas por IP.
- **LGPD:** o formulário informa que os dados são usados apenas para responder ao pedido. Ajuste os textos jurídicos (política de privacidade) se necessário.
