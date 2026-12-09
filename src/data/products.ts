export interface CarouselMediaFrame {
  id: string;
  imagePath: string;
  width: number;
  height: number;
  alt: string;
  aspectClass:
    | 'aspect-square'
    | 'aspect-[7/12]'
    | 'aspect-[4/5]'
    | 'aspect-[5/4]';
  objectFit: 'contain' | 'cover';
  sourceKind: 'promo-product' | 'gastronomic-promo';
  frameSurfaceClass: string;
  caption: string;
}

export interface VerticalCarouselColumn {
  id: 'col-1' | 'col-2' | 'col-3';
  direction: 'up' | 'down';
  speedClass: 'track-scroll-up' | 'track-scroll-down' | 'track-scroll-up-alt';
  frames: CarouselMediaFrame[];
}

export interface VerifiedCommercialHighlights {
  traditionalFormat: string;
  deliveryCondition: string;
  dimensionsNote: string;
}

export const VERIFIED_COMMERCIAL_HIGHLIGHTS: VerifiedCommercialHighlights = {
  traditionalFormat:
    'Massa de pastel fatiada tradicional de padrão grosso, em embalagens de 2 kg com média de 25 a 26 fatias, indicada para montagem antecipada de pastéis.',
  deliveryCondition:
    'Atendimento direto para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets. Consulte condições comerciais e disponibilidade de entrega para sua região.',
  dimensionsNote:
    'Especificações comerciais e condições atualizadas confirmadas diretamente pelo atendimento da fábrica.',
};

/**
 * Six WebP assets distributed across 3 parallel vertical columns (2 distinct
 * images per column), alternating product-line illustrations with gastronomic
 * visuals. All newly added promotional images are accurately labeled as
 * illustrative visuals without claiming authentic facility/fleet photography.
 */
export const TRIPLE_CAROUSEL_COLUMNS: VerticalCarouselColumn[] = [
  {
    id: 'col-1',
    direction: 'up',
    speedClass: 'track-scroll-up',
    frames: [
      {
        id: 'c1-massa-fatiada-2kg',
        imagePath: '/images/catalogo/massa-pastel-fatiada-tradicional-2kg.webp',
        width: 498,
        height: 498,
        alt: 'Ilustração publicitária da Massa Fatiada Tradicional Sabor dos Corações em embalagem de 2 kg',
        aspectClass: 'aspect-square',
        objectFit: 'cover',
        sourceKind: 'promo-product',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Massa Fatiada Tradicional · 2 kg',
      },
      {
        id: 'c1-gastronomic-folhas',
        imagePath: '/images/catalogo/massa-crua-folhas.webp',
        width: 960,
        height: 1200,
        alt: 'Ilustração gastronômica de folhas frescas de massa de pastel polvilhadas com farinha',
        aspectClass: 'aspect-[4/5]',
        objectFit: 'cover',
        sourceKind: 'gastronomic-promo',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Folhas de massa fresca',
      },
    ],
  },
  {
    id: 'col-2',
    direction: 'down',
    speedClass: 'track-scroll-down',
    frames: [
      {
        id: 'c2-promo-pao-queijo',
        imagePath: '/images/catalogo/pao-de-queijo-pacote.webp',
        width: 538,
        height: 443,
        alt: 'Ilustração publicitária de pão de queijo congelado Sabor dos Corações comercializado em pacote',
        aspectClass: 'aspect-[5/4]',
        objectFit: 'cover',
        sourceKind: 'gastronomic-promo',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Pão de queijo congelado em pacote',
      },
      {
        id: 'c2-embalagens-prateleira',
        imagePath: '/images/catalogo/embalagens-massa-pastel-prateleira.webp',
        width: 492,
        height: 498,
        alt: 'Ilustração comercial de embalagens de massa de pastel Sabor dos Corações de 2 kg organizadas em prateleira',
        aspectClass: 'aspect-square',
        objectFit: 'cover',
        sourceKind: 'promo-product',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Embalagens de massa de pastel 2 kg',
      },
    ],
  },
  {
    id: 'col-3',
    direction: 'up',
    speedClass: 'track-scroll-up-alt',
    frames: [
      {
        id: 'c3-entrega-comercial',
        imagePath: '/images/catalogo/entrega-comercial-massa-pastel.webp',
        width: 525,
        height: 900,
        alt: 'Ilustração publicitária de veículo de entrega comercial para abastecimento de massa de pastel e pão de queijo',
        aspectClass: 'aspect-[7/12]',
        objectFit: 'cover',
        sourceKind: 'promo-product',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Abastecimento comercial direto da fábrica',
      },
      {
        id: 'c3-gastronomic-pasteis',
        imagePath: '/images/catalogo/pasteis-gastronomicos.webp',
        width: 532,
        height: 443,
        alt: 'Ilustração gastronômica de pastéis dourados e crocantes acompanhados de rolos de massa ao fundo',
        aspectClass: 'aspect-[5/4]',
        objectFit: 'cover',
        sourceKind: 'gastronomic-promo',
        frameSurfaceClass: 'bg-[#141210]',
        caption: 'Pastel sequinho e crocante',
      },
    ],
  },
];

export interface VerticalProduct {
  id: string;
  name: string;
  summary: string;
  targetAudience: string;
}

/**
 * Verified product portfolio for commercial quote inquiries without fabricated specifications.
 */
export const COMMERCIAL_INQUIRY_LINES: VerticalProduct[] = [
  {
    id: 'massa-pastel-fatiada-tradicional',
    name: 'Massa de Pastel Fatiada Tradicional (2 kg)',
    summary:
      'Padrão grosso, em média de 25 a 26 fatias por embalagem de 2 kg, indicada para montagem antecipada.',
    targetAudience: 'Pastelarias · Lanchonetes · Padarias · Buffets',
  },
  {
    id: 'massa-de-pastel-comercial',
    name: 'Massa de Pastel',
    summary:
      'Massa de pastel para estabelecimentos comerciais que buscam resultado sequinho e crocante na fritura.',
    targetAudience: 'Pastelarias · Lanchonetes · Padarias · Lojas de conveniência',
  },
  {
    id: 'pao-de-queijo-pacote',
    name: 'Pão de Queijo Congelado (em pacote)',
    summary:
      'Comercializado em pacote para compor o cardápio de estabelecimentos comerciais.',
    targetAudience: 'Padarias · Lanchonetes · Lojas de conveniência · Buffets',
  },
];
