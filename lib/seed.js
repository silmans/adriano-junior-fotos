import { hashPassword } from './auth.js';

const photo = (name) => `/img/photos/${name}.jpg`;

function album(id, name, subtitle, description, cover, sort, photos) {
  return {
    id,
    name,
    subtitle,
    description,
    cover: photo(cover),
    sort,
    visible: true,
    photos: photos.map(([file, title, alt], index) => ({
      id: `${id}-${String(index + 1).padStart(2, '0')}`,
      file: photo(file),
      title,
      alt,
      sort: index + 1,
      createdAt: '2026-01-10T12:00:00.000Z',
    })),
  };
}

export function createSeed() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    settings: {
      siteName: 'Adriano Júnior',
      role: 'Fotografia de casamentos, ensaios e retratos',
      heroKicker: 'Fortaleza · Ceará · Brasil',
      heroTitle: 'Histórias reais, luz natural e memórias que ficam.',
      heroText:
        'Fotografia autoral para casamentos, ensaios e momentos que merecem ser lembrados com verdade, sensibilidade e luz.',
      heroImage: photo('hero-capa'),
      aboutTitle: 'Um olhar atento para o que é verdadeiro.',
      aboutText:
        'Sou Adriano Júnior, fotógrafo em Fortaleza. Há oito anos acompanho histórias que começam com um olhar e terminam em memórias para a vida inteira.\n\nMeu trabalho nasce da observação: prefiro a luz natural, os gestos espontâneos e os detalhes que passam despercebidos. Sem poses engessadas, com direção leve e respeito ao tempo de cada pessoa.\n\nDo casamento ao ensaio mais íntimo, cada projeto é conduzido de perto, do primeiro contato à entrega final.',
      aboutImage: photo('sobre'),
      whatsapp: '5585991096575',
      phoneDisplay: '(85) 99109-6575',
      instagram: 'https://www.instagram.com/adrianojuniorfotos/',
      instagramHandle: '@adrianojuniorfotos',
      email: 'contato@adrianojuniorfotos.com.br',
      city: 'Fortaleza, Ceará',
      years: '8',
      weddings: '120',
      sessions: '300',
      passwordHash: hashPassword('adriano2026'),
    },
    albums: [
      album(
        'casamentos',
        'Casamentos',
        'Do primeiro olhar ao último abraço',
        'Uma cobertura documental e afetiva do dia mais importante: os preparativos, a cerimônia, a festa e tudo o que acontece entre um abraço e outro.',
        'casamento-01',
        1,
        [
          ['casamento-01', 'O primeiro olhar', 'Noiva com buquê em luz natural'],
          ['casamento-02', 'Celebração', 'Casal celebrando ao ar livre'],
          ['casamento-03', 'Alianças', 'Mãos do casal com alianças'],
          ['casamento-04', 'Cerimônia', 'Cerimônia de casamento ao ar livre'],
          ['casamento-05', 'Detalhes da mesa', 'Mesa de recepção decorada'],
          ['casamento-06', 'Beira-mar', 'Casal na praia com véu'],
          ['casamento-07', 'Buquê', 'Buquê de flores naturais'],
          ['casamento-08', 'Casamento tropical', 'Casal sob palmeiras'],
          ['evento-03', 'Alianças, detalhe', 'Alianças de ouro sobre linho'],
          ['evento-04', 'Flores', 'Noiva segurando buquê de rosas'],
        ]
      ),
      album(
        'ensaios',
        'Ensaios',
        'A sua história, no seu tempo',
        'Ensaios de casal, individual, gestante e família. Direção leve, locação pensada e imagens que parecem você.',
        'ensaio-01',
        2,
        [
          ['ensaio-01', 'Risos', 'Casal abraçado rindo'],
          ['ensaio-02', 'Mãos', 'Mãos entrelaçadas ao pôr do sol'],
          ['ensaio-03', 'Retrato natural', 'Retrato feminino com luz suave'],
          ['ensaio-04', 'Luz de fim de tarde', 'Retrato com fundo bokeh'],
        ]
      ),
      album(
        '15-anos',
        '15 Anos',
        'A passagem que merece ser celebrada',
        'Do making of à festa, um olhar delicado para registrar a personalidade e a emoção de cada debutante.',
        'quinze-01',
        3,
        [
          ['quinze-01', 'Retrato', 'Retrato de debutante com luz natural'],
          ['quinze-02', 'Expressão', 'Retrato espontâneo em ambiente externo'],
        ]
      ),
      album(
        'familia',
        'Família',
        'Afeto que cresce',
        'Ensaios em casa ou ao ar livre para guardar a fase mais bonita: a sua família como ela é hoje.',
        'familia-01',
        4,
        [
          ['familia-01', 'Campo', 'Família caminhando no campo'],
          ['familia-02', 'Em casa', 'Mãe e filhos em momento de carinho'],
        ]
      ),
      album(
        'corporativo',
        'Corporativo',
        'Sua imagem profissional',
        'Retratos e coberturas para empresas, equipes e profissionais que precisam comunicar confiança.',
        'corporativo-01',
        5,
        [
          ['corporativo-01', 'Retrato executivo', 'Homem de terno em fundo escuro'],
          ['corporativo-02', 'Profissional', 'Retrato corporativo masculino'],
        ]
      ),
      album(
        'gestante',
        'Gestante & Newborn',
        'Antes e depois do primeiro abraço',
        'A espera e os primeiros dias: registros suaves, feitos com calma e cuidado, no seu tempo.',
        'gestante-01',
        6,
        [
          ['gestante-01', 'Pezinhos', 'Pés de recém-nascido'],
          ['gestante-02', 'Primeiros dias', 'Bebê em descanso'],
        ]
      ),
      album(
        'eventos',
        'Eventos',
        'Celebrações que merecem registro',
        'Aniversários, batizados, confraternizações e eventos corporativos com cobertura discreta e completa.',
        'evento-01',
        7,
        [
          ['evento-01', 'Pôr do sol', 'Grupo de pessoas no pôr do sol'],
          ['evento-02', 'Celebração', 'Espaço de cerimônia decorado'],
        ]
      ),
    ],
    catalog: {
      intro:
        'Valores de referência para 2026. Cada projeto é único — o orçamento final é montado com você, considerando data, local, duração e o que você sonha para o registro.',
      groups: [
        {
          id: 'ensaios',
          name: 'Ensaios',
          description: 'Ensaios individuais, casais, gestante e família.',
          items: [
            {
              id: 'ensaio-essencial',
              name: 'Ensaio Essencial',
              price: 450,
              unit: 'a partir de',
              duration: '1 hora',
              description: 'Ideal para um primeiro ensaio ou para atualizar o portfólio pessoal.',
              includes: [
                '1 hora de ensaio',
                '1 look',
                '15 fotos tratadas',
                'Galeria online por 90 dias',
              ],
              featured: false,
            },
            {
              id: 'ensaio-completo',
              name: 'Ensaio Completo',
              price: 750,
              unit: 'a partir de',
              duration: '2 horas',
              description: 'Mais tempo, mais looks e liberdade para explorar a locação.',
              includes: [
                '2 horas de ensaio',
                'Até 3 looks',
                '30 fotos tratadas',
                'Galeria online por 1 ano',
                '5 fotos impressas 15x21',
              ],
              featured: true,
            },
            {
              id: 'ensaio-premium',
              name: 'Ensaio Premium',
              price: 1200,
              unit: 'a partir de',
              duration: '3 horas',
              description: 'Experiência completa com direção de estilo e locação especial.',
              includes: [
                '3 horas de ensaio',
                'Direção de styling',
                '50 fotos tratadas',
                'Galeria online por 1 ano',
                'Álbum digital',
              ],
              featured: false,
            },
          ],
        },
        {
          id: 'casamentos',
          name: 'Casamentos',
          description: 'Cobertura completa do dia, com entrega em galeria online e álbum.',
          items: [
            {
              id: 'casamento-essencial',
              name: 'Casamento Essencial',
              price: 2500,
              unit: 'a partir de',
              duration: '6 horas',
              description: 'Para cerimônias e festas mais enxutas, sem perder nenhum momento.',
              includes: [
                '6 horas de cobertura',
                '1 fotógrafo',
                '200 fotos tratadas',
                'Galeria online por 1 ano',
                'Entrega em até 20 dias',
              ],
              featured: false,
            },
            {
              id: 'casamento-premium',
              name: 'Casamento Premium',
              price: 4500,
              unit: 'a partir de',
              duration: '10 horas',
              description: 'O pacote mais completo, do making of à última música.',
              includes: [
                '10 horas de cobertura',
                '2 fotógrafos',
                '400 fotos tratadas',
                'Ensaio pré-wedding',
                'Álbum impresso 30x30',
                'Galeria online por 1 ano',
              ],
              featured: true,
            },
            {
              id: 'casamento-destination',
              name: 'Destination Wedding',
              price: 6500,
              unit: 'a partir de',
              duration: '2 dias',
              description: 'Para casamentos fora da cidade, na praia ou no campo.',
              includes: [
                'Cobertura de 2 dias',
                '2 fotógrafos',
                '500+ fotos tratadas',
                'Álbum premium',
                'Deslocamento incluso no Ceará',
              ],
              featured: false,
            },
          ],
        },
        {
          id: 'celebracoes',
          name: 'Celebrações',
          description: '15 anos, aniversários, batizados e eventos.',
          items: [
            {
              id: 'quinze-anos',
              name: '15 Anos',
              price: 1200,
              unit: 'a partir de',
              duration: '4 horas',
              description: 'Making of, cerimônia e festa com olhar delicado.',
              includes: [
                '4 horas de cobertura',
                '150 fotos tratadas',
                'Galeria online por 6 meses',
                '1 foto impressa 30x40',
              ],
              featured: false,
            },
            {
              id: 'aniversario',
              name: 'Aniversário & Batizado',
              price: 800,
              unit: 'a partir de',
              duration: '3 horas',
              description: 'Registro espontâneo da celebração e dos convidados.',
              includes: ['3 horas de cobertura', '100 fotos tratadas', 'Galeria online por 6 meses'],
              featured: false,
            },
            {
              id: 'newborn',
              name: 'Chá de Bebê & Newborn',
              price: 550,
              unit: 'a partir de',
              duration: '2 horas',
              description: 'Um registro suave dos primeiros dias.',
              includes: ['2 horas de ensaio', '20 fotos tratadas', 'Galeria online por 6 meses'],
              featured: false,
            },
          ],
        },
        {
          id: 'corporativo',
          name: 'Corporativo',
          description: 'Imagem profissional para pessoas e empresas.',
          items: [
            {
              id: 'retratos-corporativos',
              name: 'Retratos Corporativos',
              price: 600,
              unit: 'a partir de',
              duration: '1 hora',
              description: 'Fotos de perfil e institucionais com direção de pose e luz.',
              includes: ['1 hora de estúdio', '10 fotos tratadas', 'Uso comercial liberado'],
              featured: false,
            },
            {
              id: 'cobertura-corporativa',
              name: 'Cobertura de Evento',
              price: 900,
              unit: 'a partir de',
              duration: '4 horas',
              description: 'Palestras, confraternizações e lançamentos.',
              includes: [
                '4 horas de cobertura',
                '150 fotos tratadas',
                'Entrega em até 7 dias',
                'Nota fiscal',
              ],
              featured: false,
            },
          ],
        },
      ],
      extras: [
        { name: 'Hora extra de cobertura', price: 250 },
        { name: 'Segundo fotógrafo', price: 600 },
        { name: 'Álbum impresso 30x30 (20 páginas)', price: 900 },
        { name: 'Foto impressa fine art 30x40', price: 180 },
        { name: 'Vídeo curto para redes (30s)', price: 450 },
      ],
    },
    testimonials: [
      {
        id: 'dep-1',
        name: 'Mariana & Rafael',
        event: 'Casamento · 2025',
        text: 'O Adriano tem um olhar que a gente não esquece. As fotos ficaram naturais, cheias de luz e com a nossa cara. Cada vez que abrimos o álbum, voltamos para aquele dia.',
        sort: 1,
        visible: true,
      },
      {
        id: 'dep-2',
        name: 'Camila Nogueira',
        event: 'Ensaio · 2025',
        text: 'Eu tinha vergonha de posar, mas ele conduziu tudo com tanta calma que em cinco minutos eu estava à vontade. O resultado ficou melhor do que eu imaginava.',
        sort: 2,
        visible: true,
      },
      {
        id: 'dep-3',
        name: 'Família Almeida',
        event: 'Ensaio de família · 2024',
        text: 'Registrou exatamente o que a gente queria: as crianças correndo, o abraço, a bagunça bonita da nossa família. Profissionalismo e sensibilidade do começo ao fim.',
        sort: 3,
        visible: true,
      },
    ],
    quotes: [],
  };
}
