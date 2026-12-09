export interface OfficialChannels {
  brandName: string;
  legalTitle: string;
  whatsappNumberDisplay: string;
  whatsappDigits: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  googleProfileUrl: string;
  googleReviewsUrl: string;
  youtubeInterviewUrl: string;
  youtubeVideoId: string;
  youtubeEmbedUrl: string;
  /** Optional official Google Maps embed URL (left null until provided; never fabricated) */
  googleMapsEmbedUrl: string | null;
}

export const OFFICIAL_CHANNELS: OfficialChannels = {
  brandName: 'Sabor dos Corações',
  legalTitle: 'Fábrica de Massa de Pastel Sabor dos Corações',
  whatsappNumberDisplay: '+55 19 97420-5249',
  whatsappDigits: '5519974205249',
  whatsappUrl: 'https://wa.me/5519974205249',
  instagramHandle: '@sabordoscoracoes',
  instagramUrl: 'https://www.instagram.com/sabordoscoracoes/',
  googleProfileUrl: 'https://share.google/6ellMF25wze2DX5i4',
  googleReviewsUrl: 'https://g.page/r/CftLlMtnFOi8EAI/review',
  youtubeInterviewUrl: 'https://www.youtube.com/watch?v=WNzprATC5FU',
  youtubeVideoId: 'WNzprATC5FU',
  youtubeEmbedUrl: 'https://www.youtube-nocookie.com/embed/WNzprATC5FU',
  googleMapsEmbedUrl: null,
};

export type SegmentId =
  | 'pastelarias'
  | 'lanchonetes'
  | 'padarias'
  | 'conveniencias'
  | 'buffets';

export interface B2BSegment {
  id: SegmentId;
  label: string;
  headline: string;
  summary: string;
}

export const B2B_SEGMENTS: B2BSegment[] = [
  {
    id: 'pastelarias',
    label: 'Pastelarias',
    headline: 'Pastelarias',
    summary:
      'Massa de pastel fatiada para o preparo de pastéis sequinhos e crocantes.',
  },
  {
    id: 'lanchonetes',
    label: 'Lanchonetes',
    headline: 'Lanchonetes',
    summary:
      'Massas de pastel e pão de queijo congelado para compor o cardápio do estabelecimento.',
  },
  {
    id: 'padarias',
    label: 'Padarias',
    headline: 'Padarias',
    summary:
      'Produtos destinados ao preparo e à comercialização de pastéis e pães de queijo.',
  },
  {
    id: 'conveniencias',
    label: 'Lojas de conveniência',
    headline: 'Lojas de conveniência',
    summary:
      'Produtos para estabelecimentos que oferecem opções de alimentação aos seus clientes.',
  },
  {
    id: 'buffets',
    label: 'Buffets',
    headline: 'Buffets',
    summary:
      'Massas de pastel e pão de queijo congelado para o preparo de alimentos destinados a eventos.',
  },
];

/**
 * Planned semantic SEO URL architecture for future product-dedicated pages
 * without cannibalizing the root institutional/commercial landing page or publishing incomplete routes.
 */
export const PLANNED_SEO_ARCHITECTURE = [
  {
    path: '/',
    intent: 'Fábrica de massa de pastel e pão de queijo — aquisição comercial direta',
    published: true,
  },
  {
    path: '/massa-de-pastel',
    intent: 'Linha dedicada de massa de pastel comercial e fatiada tradicional 2 kg',
    published: false,
  },
  {
    path: '/pao-de-queijo-congelado',
    intent: 'Linha dedicada de pão de queijo congelado em pacote para estabelecimentos',
    published: false,
  },
  {
    path: '/blog',
    intent: 'Conteúdo editorial sobre preparo, crocância, conservação e compra direta da fábrica',
    published: true,
  },
] as const;
