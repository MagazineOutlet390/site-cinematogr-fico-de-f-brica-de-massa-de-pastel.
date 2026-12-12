import { measure } from './measurement';
declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export interface WhatsAppClickPayload {
  source: string;
  contextLabel?: string;
  path?: string;
}

export function trackWhatsAppClick({source}: WhatsAppClickPayload) {
  measure('whatsapp_click', {
    cta_location: source,
    contact_source: source === 'b2b_quote_form' ? 'budget_form' : 'direct',
  });
}

export type DeliveryAnalyticsEventName =
  | 'view_item_list'
  | 'select_item'
  | 'view_item'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'view_cart'
  | 'begin_checkout'
  | 'delivery_whatsapp_click';

export interface DeliveryEventItem {
  item_id: string;
  item_name: string;
  item_category?: string;
  price?: number;
  quantity?: number;
}

/**
 * Delivery e-commerce tracking compliant with LGPD & GA4.
 * Never transmits personal data (names, phones, addresses) and never dispatches `purchase`
 * merely from opening WhatsApp.
 */
export function trackDeliveryEvent(
  eventName: DeliveryAnalyticsEventName,
  params: {
    currency?: 'BRL';
    value?: number;
    item_list_name?: string;
    fulfillment_mode?: 'delivery' | 'retirada';
    payment_method?: string;
    demo_mode?: boolean;
    items?: DeliveryEventItem[];
  } = {}
): void {
  if (typeof window === 'undefined') return;

  const cleanPayload: Record<string, unknown> = {
    event: eventName,
    currency: params.currency ?? 'BRL',
    page_path: '/pastelaria',
    demo_mode: Boolean(params.demo_mode),
    timestamp: new Date().toISOString(),
  };

  if (typeof params.value === 'number' && Number.isFinite(params.value)) {
    cleanPayload.value = Number(params.value.toFixed(2));
  }
  if (params.item_list_name) {
    cleanPayload.item_list_name = params.item_list_name;
  }
  if (params.fulfillment_mode) {
    cleanPayload.fulfillment_mode = params.fulfillment_mode;
  }
  if (params.payment_method) {
    cleanPayload.payment_method = params.payment_method;
  }
  if (params.items && params.items.length > 0) {
    cleanPayload.items = params.items.map((item) => ({
      item_id: item.item_id,
      item_name: item.item_name,
      item_category: item.item_category,
      price: item.price,
      quantity: item.quantity,
    }));
  }

  window.dispatchEvent(
    new CustomEvent(eventName, {
      detail: cleanPayload,
    })
  );
}
