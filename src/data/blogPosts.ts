export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  sections: BlogSection[];
  relatedSlugs: string[];
}

export const BLOG_CATEGORIES = [
  'Todos',
  'Preparo e Crocância',
  'Conservação',
  'Compras Diretas',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'como-preparar-pastel-sequinho-e-crocante-no-comercio',
    title: 'Como preparar massa de pastel sequinha e crocante no seu estabelecimento',
    excerpt:
      'Critérios práticos de manuseio, selagem de bordas e organização de bancada para pastelarias, lanchonetes, padarias e buffets.',
    category: 'Preparo e Crocância',
    author: 'Equipe Editorial · Sabor dos Corações',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-01',
    readingTime: '4 min de leitura',
    coverImage: '/images/hero-poster.webp',
    coverAlt: 'Pastel dourado e crocante sobre bancada enfarinhada',
    sections: [
      {
        id: 'rotina-de-bancada',
        heading: 'O papel da montagem antecipada na rotina comercial',
        paragraphs: [
          'Em pastelarias, lanchonetes e buffets, a organização prévia da bancada evita atrasos nos horários de maior movimento. Trabalhar com massa fatiada tradicional de padrão grosso facilita a montagem antecipada sem comprometer a estrutura do pastel até a fritura.',
          'Separar lotes organizados por sabor ajuda a manter o ritmo contínuo do balcão sem expor as folhas desnecessariamente ao calor próximo às fritadeiras.',
        ],
      },
      {
        id: 'selagem-e-recheio',
        heading: 'Equilíbrio do recheio e selagem firme das bordas',
        paragraphs: [
          'Recheios muito úmidos ou ainda quentes prejudicam o fechamento da massa. Utilizar recheios em temperatura ambiente equilibrada garante bordas firmes que não abrem durante a imersão.',
          'Esse cuidado simples preserva o aspecto visual do pastel e contribui diretamente para um resultado mais sequinho e crocante ao servir.',
        ],
      },
      {
        id: 'atendimento-comercial',
        heading: 'Escolha de linhas para diferentes tipos de negócio',
        paragraphs: [
          'Cada estabelecimento possui um ritmo próprio de saída entre balcão, encomendas e eventos. Ao entrar em contato com a Fábrica Sabor dos Corações, é possível alinhar os produtos mais adequados para a necessidade do seu ponto.',
        ],
      },
    ],
    relatedSlugs: [
      'armazenamento-e-manuseio-massa-de-pastel-comercial',
      'compra-direta-da-fabrica-para-estabelecimentos',
    ],
  },
  {
    slug: 'armazenamento-e-manuseio-massa-de-pastel-comercial',
    title: 'Boas práticas de conservação e manuseio de massa de pastel e pão de queijo',
    excerpt:
      'Cuidados diários de organização de estoque, giro de mercadoria e preparo para preservar qualidade e reduzir perdas no comércio.',
    category: 'Conservação',
    author: 'Equipe Editorial · Sabor dos Corações',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-01',
    readingTime: '5 min de leitura',
    coverImage: '/images/massa-origem.webp',
    coverAlt: 'Folhas frescas de massa de pastel empilhadas sobre bancada rústica',
    sections: [
      {
        id: 'organizacao-estoque',
        heading: 'Organização de estoque e giro no ponto de venda',
        paragraphs: [
          'Manter a massa de pastel bem armazenada conforme as orientações da embalagem até o momento do preparo evita ressecamento nas extremidades e preserva a maleabilidade necessária para dobrar.',
          'Aplicar o critério de giro por ordem de chegada (primeiro que entra, primeiro que sai) ajuda padarias, lanchonetes e lojas de conveniência a trabalharem sempre com lotes renovados.',
        ],
      },
      {
        id: 'manuseio-bancada',
        heading: 'Cuidados na bancada durante o turno',
        paragraphs: [
          'Retirar apenas a quantidade prevista para o turno imediato evita que a massa fique exposta por tempo excessivo ao calor ambiente. Em cozinhas intensas, fracionar os pacotes reduz perdas e agiliza a reposição.',
        ],
      },
      {
        id: 'pao-de-queijo-comercio',
        heading: 'Integração do pão de queijo congelado ao cardápio',
        paragraphs: [
          'O pão de queijo congelado comercializado em pacote complementa o mix de padarias, lanchonetes, lojas de conveniência e buffets, permitindo controle prático de reposição conforme a saída do dia.',
        ],
      },
    ],
    relatedSlugs: [
      'como-preparar-pastel-sequinho-e-crocante-no-comercio',
      'compra-direta-da-fabrica-para-estabelecimentos',
    ],
  },
  {
    slug: 'compra-direta-da-fabrica-para-estabelecimentos',
    title: 'Compra direta da fábrica: o que alinhar antes de abastecer seu estabelecimento',
    excerpt:
      'Orientações objetivas para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets comprarem direto com o fabricante.',
    category: 'Compras Diretas',
    author: 'Equipe Editorial · Sabor dos Corações',
    publishedAt: '2026-11-27',
    updatedAt: '2026-12-01',
    readingTime: '4 min de leitura',
    coverImage: '/images/pastel-crocancia-poster.webp',
    coverAlt: 'Pastel sequinho e crocante pronto para consumo comercial',
    sections: [
      {
        id: 'mapeamento-de-demanda',
        heading: 'Mapeie o perfil e a frequência do seu estabelecimento',
        paragraphs: [
          'Antes de solicitar um orçamento, reúna uma estimativa de consumo semanal ou mensal e identifique quais produtos compõem o seu atendimento principal entre massas de pastel e pão de queijo congelado.',
          'Essas informações ajudam a equipe comercial da fábrica a orientar o pedido inicial com mais precisão para a rotina do seu negócio.',
        ],
      },
      {
        id: 'alinhamento-logistico',
        heading: 'Confirmação de região atendida e recebimento',
        paragraphs: [
          'Informar cidade, estado e horários de recebimento disponíveis agiliza a verificação de entrega junto à equipe da Sabor dos Corações, evitando imprevistos nas reposições seguintes.',
        ],
      },
      {
        id: 'canal-direto-fabrica',
        heading: 'Negociação direta sem intermediários',
        paragraphs: [
          'Comprar diretamente pelo canal oficial da fábrica facilita ajustes de volume em datas sazonais ou períodos de maior movimento comercial.',
        ],
      },
    ],
    relatedSlugs: [
      'como-preparar-pastel-sequinho-e-crocante-no-comercio',
      'armazenamento-e-manuseio-massa-de-pastel-comercial',
    ],
  },
];
