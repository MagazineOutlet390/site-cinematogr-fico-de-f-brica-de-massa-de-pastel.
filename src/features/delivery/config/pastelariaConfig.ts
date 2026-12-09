import { PastelariaConfig } from '../types/delivery';

/**
 * Centralized Pastelaria Store Configuration.
 * Completely independent from B2B factory channels (`src/data/b2bCatalog.ts`).
 *
 * Notice: While `demoMode` is true and commercial data has not been confirmed,
 * `whatsappDigits`, `pickupAddress`, `hoursByDay`, `zones`, and `gbp` remain null/empty
 * to guarantee zero fabricated hours, addresses, fees, or misdirected demo orders.
 */
export const PASTELARIA_CONFIG: PastelariaConfig = {
  brandName: 'Sabor dos Corações',
  storeName: 'Pastelaria Sabor dos Corações',
  demoMode: true,
  whatsappDigits: null,
  whatsappDisplay: null,
  pickupAddress: null,
  deliveryEnabled: true,
  pickupEnabled: true,
  scheduledOrdersEnabled: false,
  temporarilyUnavailable: false,
  minimumOrderCents: null,
  hoursByDay: {
    0: null,
    1: null,
    2: null,
    3: null,
    4: null,
    5: null,
    6: null,
  },
  zones: [],
  paymentMethods: [
    {
      id: 'pix',
      label: 'Pix (na entrega ou retirada)',
      enabled: true,
      note: 'Chave enviada na confirmação pelo WhatsApp',
    },
    {
      id: 'dinheiro',
      label: 'Dinheiro',
      enabled: true,
      note: 'Informe se precisará de troco',
    },
    {
      id: 'credito',
      label: 'Cartão de crédito',
      enabled: true,
      note: 'Pagamento na entrega ou retirada',
    },
    {
      id: 'debito',
      label: 'Cartão de débito',
      enabled: true,
      note: 'Pagamento na entrega ou retirada',
    },
  ],
  gbp: {
    profileUrl: null,
    reviewsUrl: null,
    mapsDirectionsUrl: null,
    mapsEmbedUrl: null,
    cityRegionLabel: null,
  },
};
