import {
  CartItem,
  CheckoutFormData,
  DeliveryZone,
  PastelariaConfig,
} from '../types/delivery';
import { formatCentsBRL } from './currency';
import { sanitizeTextInput } from './sanitize';

export interface OrderSummaryResult {
  subtotalCents: number;
  deliveryFeeCents: number | null;
  totalCents: number | null;
  matchedZone: DeliveryZone | null;
  messageText: string;
  whatsappUrl: string | null;
  canSendToRealWhatsApp: boolean;
}

export function resolveDeliveryZone(
  config: PastelariaConfig,
  neighborhood: string,
  city: string
): DeliveryZone | null {
  if (config.zones.length === 0) return null;
  const cleanNeighborhood = sanitizeTextInput(neighborhood, 80).toLowerCase();
  const cleanCity = sanitizeTextInput(city, 80).toLowerCase();

  return (
    config.zones.find(
      (z) =>
        z.neighborhood.toLowerCase() === cleanNeighborhood &&
        (!cleanCity || z.city.toLowerCase() === cleanCity)
    ) ?? null
  );
}

export function buildStructuredWhatsAppOrder(params: {
  config: PastelariaConfig;
  items: CartItem[];
  form: CheckoutFormData;
}): OrderSummaryResult {
  const { config, items, form } = params;

  const subtotalCents = items.reduce(
    (sum, item) => sum + Math.max(0, item.unitTotalCents) * item.quantity,
    0
  );

  const matchedZone =
    form.mode === 'delivery'
      ? resolveDeliveryZone(config, form.neighborhood, form.city)
      : null;

  const deliveryFeeCents =
    form.mode === 'retirada'
      ? 0
      : matchedZone && typeof matchedZone.feeCents === 'number'
        ? Math.max(0, matchedZone.feeCents)
        : null;

  const totalCents =
    deliveryFeeCents !== null ? subtotalCents + deliveryFeeCents : null;

  const customerName = sanitizeTextInput(form.customerName, 80) || 'Não informado';
  const customerPhone = sanitizeTextInput(form.customerPhone, 30);
  const modeLabel =
    form.mode === 'delivery' ? 'Delivery' : 'Retirada no estabelecimento';

  const paymentLabel =
    config.paymentMethods.find((p) => p.id === form.paymentMethod)?.label ||
    form.paymentMethod;

  const itemLines = items.flatMap((item) => {
    const lines = [
      `${item.quantity}x ${item.productName} (${formatCentsBRL(item.unitTotalCents * item.quantity)})`,
    ];

    if (item.selectedCustomizations.length > 0) {
      const additions = item.selectedCustomizations
        .filter((c) => !c.groupId.includes('remover'))
        .map((c) =>
          c.priceCents > 0
            ? `${c.optionLabel} (+${formatCentsBRL(c.priceCents)})`
            : c.optionLabel
        );
      const removals = item.selectedCustomizations
        .filter((c) => c.groupId.includes('remover'))
        .map((c) => c.optionLabel);

      if (additions.length > 0) {
        lines.push(`   Adicionais/Opções: ${additions.join(', ')}`);
      }
      if (removals.length > 0) {
        lines.push(`   Retirar: ${removals.join(', ')}`);
      }
    }

    if (item.notes.trim()) {
      lines.push(`   Observações: ${sanitizeTextInput(item.notes, 160)}`);
    }

    return lines;
  });

  const deliveryText =
    form.mode === 'retirada'
      ? 'R$ 0,00 (Retirada no estabelecimento)'
      : deliveryFeeCents !== null
        ? formatCentsBRL(deliveryFeeCents)
        : 'A confirmar pelo WhatsApp';

  const totalText =
    totalCents !== null
      ? formatCentsBRL(totalCents)
      : `${formatCentsBRL(subtotalCents)} + taxa de entrega a confirmar`;

  const addressParts =
    form.mode === 'delivery'
      ? [
          `${sanitizeTextInput(form.street, 100)}, nº ${sanitizeTextInput(form.number, 20)}`,
          form.complement
            ? `Comp.: ${sanitizeTextInput(form.complement, 60)}`
            : '',
          `Bairro: ${sanitizeTextInput(form.neighborhood, 60)}`,
          `Cidade: ${sanitizeTextInput(form.city, 60)}`,
          `CEP: ${sanitizeTextInput(form.cep, 12)}`,
          form.reference
            ? `Ref.: ${sanitizeTextInput(form.reference, 80)}`
            : '',
        ]
          .filter(Boolean)
          .join(' — ')
      : config.pickupAddress || 'Endereço de retirada a confirmar com a pastelaria';

  const paymentSummary =
    form.paymentMethod === 'dinheiro'
      ? form.needsChange
        ? `${paymentLabel} (Troco para: ${sanitizeTextInput(form.changeFor, 24) || 'a informar'})`
        : `${paymentLabel} (Sem troco)`
      : paymentLabel;

  const generalNotes = sanitizeTextInput(form.generalNotes, 200);

  const messageLines = [
    config.demoMode
      ? 'NOVO PEDIDO (DEMONSTRAÇÃO) — SABOR DOS CORAÇÕES'
      : 'NOVO PEDIDO — SABOR DOS CORAÇÕES',
    `Cliente: ${customerName}`,
    customerPhone ? `Telefone: ${customerPhone}` : '',
    `Modalidade: ${modeLabel}`,
    '',
    'ITENS DO PEDIDO',
    ...itemLines,
    '',
    `Subtotal: ${formatCentsBRL(subtotalCents)}`,
    `Entrega: ${deliveryText}`,
    `Total: ${totalText}`,
    '',
    form.mode === 'delivery'
      ? `Endereço: ${addressParts}`
      : `Retirada: ${addressParts}`,
    `Pagamento: ${paymentSummary}`,
    generalNotes ? `Observações gerais: ${generalNotes}` : '',
    '',
    'Aguardo confirmação do pedido.',
  ].filter((line, idx, arr) => {
    // Keep intentional blank lines, strip empty optional fields
    if (line !== '') return true;
    const prev = arr[idx - 1];
    return prev !== '' && prev !== undefined;
  });

  const messageText = messageLines.join('\n');

  const canSendToRealWhatsApp =
    !config.demoMode &&
    Boolean(config.whatsappDigits && /^\d{10,15}$/.test(config.whatsappDigits));

  const whatsappUrl = canSendToRealWhatsApp
    ? `https://wa.me/${config.whatsappDigits}?text=${encodeURIComponent(messageText)}`
    : null;

  return {
    subtotalCents,
    deliveryFeeCents,
    totalCents,
    matchedZone,
    messageText,
    whatsappUrl,
    canSendToRealWhatsApp,
  };
}
