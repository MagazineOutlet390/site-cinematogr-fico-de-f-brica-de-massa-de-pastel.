export type MenuCategoryId =
  | 'pasteis-tradicionais'
  | 'pasteis-especiais'
  | 'pasteis-doces'
  | 'pao-de-queijo'
  | 'bebidas'
  | 'combos';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface AddonOption {
  id: string;
  label: string;
  priceCents: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: 'single' | 'multiple';
  required: boolean;
  maxSelections?: number;
  options: AddonOption[];
}

export interface MenuItem {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  available: boolean;
  featured?: boolean;
  isDemoItem: boolean;
  customizationGroups: CustomizationGroup[];
}

export interface SelectedCustomization {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionLabel: string;
  priceCents: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productName: string;
  imageUrl: string;
  basePriceCents: number;
  quantity: number;
  selectedCustomizations: SelectedCustomization[];
  notes: string;
  unitTotalCents: number;
}

export type FulfillmentMode = 'delivery' | 'retirada';

export type PaymentMethodId = 'pix' | 'dinheiro' | 'credito' | 'debito';

export interface PaymentMethodConfig {
  id: PaymentMethodId;
  label: string;
  enabled: boolean;
  note?: string;
}

export interface DeliveryZone {
  id: string;
  neighborhood: string;
  city: string;
  feeCents: number | null;
  minimumOrderCents?: number | null;
}

export type DaySchedule = {
  open: string; // HH:mm
  close: string; // HH:mm
} | null;

export type WeeklySchedule = Record<number, DaySchedule>; // 0 (Dom) .. 6 (Sab)

export type OperatingStatus =
  | 'open'
  | 'closed'
  | 'unconfigured'
  | 'temporarily_unavailable';

export interface PastelariaGBPConfig {
  profileUrl: string | null;
  reviewsUrl: string | null;
  mapsDirectionsUrl: string | null;
  mapsEmbedUrl: string | null;
  cityRegionLabel: string | null;
}

export interface PastelariaConfig {
  brandName: string;
  storeName: string;
  demoMode: boolean;
  /** Real store WhatsApp in E.164 digits only (e.g. "5519999999999"). Kept null until authorized. */
  whatsappDigits: string | null;
  whatsappDisplay: string | null;
  pickupAddress: string | null;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  scheduledOrdersEnabled: boolean;
  temporarilyUnavailable: boolean;
  minimumOrderCents: number | null;
  hoursByDay: WeeklySchedule;
  zones: DeliveryZone[];
  paymentMethods: PaymentMethodConfig[];
  gbp: PastelariaGBPConfig;
}

export interface CheckoutFormData {
  customerName: string;
  customerPhone: string;
  mode: FulfillmentMode;
  cep: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  city: string;
  paymentMethod: PaymentMethodId;
  needsChange: boolean;
  changeFor: string;
  generalNotes: string;
}
