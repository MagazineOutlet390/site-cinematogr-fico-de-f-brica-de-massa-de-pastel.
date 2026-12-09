import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import {
  CartItem,
  CheckoutFormData,
  FulfillmentMode,
  PastelariaConfig,
  PaymentMethodId,
} from '../types/delivery';
import { formatCentsBRL } from '../utils/currency';
import { OperatingStatusReport } from '../utils/operatingHours';
import {
  sanitizeCepInput,
  sanitizeCurrencyInput,
  sanitizePhoneDigits,
} from '../utils/sanitize';
import { buildStructuredWhatsAppOrder } from '../utils/whatsappOrder';
import { trackDeliveryEvent } from '../../../utils/analytics';

interface CartCheckoutDrawerProps {
  open: boolean;
  config: PastelariaConfig;
  operatingStatus: OperatingStatusReport;
  items: CartItem[];
  subtotalCents: number;
  isOnline: boolean;
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onEditItem: (item: CartItem) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: CheckoutFormData = {
  customerName: '',
  customerPhone: '',
  mode: 'delivery',
  cep: '',
  street: '',
  number: '',
  neighborhood: '',
  complement: '',
  reference: '',
  city: '',
  paymentMethod: 'pix',
  needsChange: false,
  changeFor: '',
  generalNotes: '',
};

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  open,
  config,
  operatingStatus,
  items,
  subtotalCents,
  isOnline,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onEditItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [form, setForm] = useState<CheckoutFormData>(() => ({
    ...INITIAL_FORM,
    mode: config.deliveryEnabled ? 'delivery' : 'retirada',
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderGenerated, setOrderGenerated] = useState(false);
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setStep('cart');
    setOrderGenerated(false);
    setWhatsappOpened(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const orderSummary = useMemo(
    () => buildStructuredWhatsAppOrder({ config, items, form }),
    [config, items, form]
  );

  if (!open) return null;

  const isClosedBlocked =
    operatingStatus.status === 'closed' ||
    operatingStatus.status === 'temporarily_unavailable';

  const minimumNotMet =
    Boolean(config.minimumOrderCents) &&
    subtotalCents < (config.minimumOrderCents ?? 0);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Informe seu nome.';
    }
    const phoneDigits = sanitizePhoneDigits(form.customerPhone);
    if (form.mode === 'delivery' && phoneDigits.length < 10) {
      nextErrors.customerPhone = 'Informe um WhatsApp/telefone válido com DDD.';
    }
    if (form.mode === 'delivery') {
      if (form.cep.replace(/\D/g, '').length < 8) {
        nextErrors.cep = 'Informe um CEP válido com 8 dígitos.';
      }
      if (form.street.trim().length < 2) {
        nextErrors.street = 'Informe a rua/avenida.';
      }
      if (!form.number.trim()) {
        nextErrors.number = 'Informe o número (ou S/N).';
      }
      if (form.neighborhood.trim().length < 2) {
        nextErrors.neighborhood = 'Informe o bairro.';
      }
      if (form.city.trim().length < 2) {
        nextErrors.city = 'Informe a cidade.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleGoToCheckout = () => {
    if (items.length === 0) return;
    trackDeliveryEvent('begin_checkout', {
      value: subtotalCents / 100,
      demo_mode: config.demoMode,
      items: items.map((i) => ({
        item_id: i.productId,
        item_name: i.productName,
        price: i.unitTotalCents / 100,
        quantity: i.quantity,
      })),
    });
    setStep('checkout');
  };

  const handlePrepareOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline || isClosedBlocked || items.length === 0) return;
    if (!validateForm()) return;
    setOrderGenerated(true);
    setWhatsappOpened(false);
    setCopied(false);
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderSummary.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleModeChange = (mode: FulfillmentMode) => {
    setForm((prev) => ({ ...prev, mode }));
    setErrors({});
    setOrderGenerated(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end bg-black/65 backdrop-blur-xs"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0"
      />

      <div className="relative z-10 flex h-[92svh] sm:h-full w-full sm:max-w-md flex-col overflow-hidden rounded-t-2xl sm:rounded-none bg-[#F9F8F6] text-[#141210] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#141210]/10 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Voltar para o carrinho"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#141210] hover:bg-black/5 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2
              id="cart-drawer-title"
              className="font-editorial text-xl font-semibold text-[#141210]"
            >
              {step === 'cart' ? 'Meu Pedido' : 'Finalizar Pedido'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5C5752] hover:bg-black/5 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EAE8E4] text-[#5C5752]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-base text-[#141210]">
                  Seu carrinho está vazio
                </p>
                <p className="text-sm text-[#5C5752] max-w-xs">
                  Escolha seus sabores favoritos no cardápio para montar seu pedido.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C4151A] cursor-pointer"
              >
                Ver cardápio
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#5C5752]">
                  {items.length} {items.length === 1 ? 'tipo de item' : 'tipos de itens'}
                </span>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#E21C21] hover:underline cursor-pointer"
                >
                  Limpar carrinho
                </button>
              </div>

              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.cartItemId}
                    className="rounded-xl border border-[#141210]/10 bg-white p-3.5 space-y-3"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.imageUrl}
                        width={64}
                        height={64}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-lg object-cover bg-[#141210]"
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-sm text-[#141210]">
                            {item.productName}
                          </h3>
                          <span className="font-mono text-sm font-bold text-[#141210] tabular-nums shrink-0">
                            {formatCentsBRL(item.unitTotalCents * item.quantity)}
                          </span>
                        </div>

                        {item.selectedCustomizations.length > 0 && (
                          <p className="text-xs text-[#5C5752] leading-snug">
                            {item.selectedCustomizations
                              .map((c) => c.optionLabel)
                              .join(' · ')}
                          </p>
                        )}

                        {item.notes && (
                          <p className="text-xs italic text-[#5C5752]">
                            Obs.: {item.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#141210]/8 pt-2.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEditItem(item)}
                          className="inline-flex min-h-[32px] items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#5C5752] hover:bg-black/5 hover:text-[#141210] cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Editar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          className="inline-flex min-h-[32px] items-center gap-1 rounded px-2 py-1 text-xs font-medium text-[#E21C21] hover:bg-[#E21C21]/8 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remover</span>
                        </button>
                      </div>

                      <div className="inline-flex h-8 items-center rounded-lg border border-[#141210]/15 bg-[#F9F8F6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                          aria-label={`Diminuir quantidade de ${item.productName}`}
                          className="inline-flex h-full w-8 items-center justify-center text-[#141210] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[22px] text-center font-mono text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                          disabled={item.quantity >= 50}
                          aria-label={`Aumentar quantidade de ${item.productName}`}
                          className="inline-flex h-full w-8 items-center justify-center text-[#141210] disabled:opacity-35 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Financial Summary Preview */}
              <div className="rounded-xl border border-[#141210]/10 bg-white p-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#5C5752]">
                  <span>Subtotal dos produtos</span>
                  <span className="font-mono font-semibold text-[#141210] tabular-nums">
                    {formatCentsBRL(subtotalCents)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5752]">
                  <span>Taxa de entrega</span>
                  <span className="text-xs font-medium text-amber-800">
                    {config.zones.length > 0
                      ? 'Calculada no próximo passo'
                      : 'A confirmar pelo WhatsApp'}
                  </span>
                </div>
              </div>
            </>
          ) : (
            /* Step 2: Checkout Form */
            <form
              id="checkout-form"
              onSubmit={handlePrepareOrder}
              noValidate
              className="space-y-5"
            >
              {/* Status Guards */}
              {!isOnline && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-900"
                >
                  <WifiOff className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Sem conexão com a internet. Não é possível finalizar ou abrir o WhatsApp no modo offline.
                  </span>
                </div>
              )}

              {isClosedBlocked && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{operatingStatus.detailLabel}</span>
                </div>
              )}

              {/* Fulfillment Selector */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5C5752]">
                  Modalidade de atendimento
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {config.deliveryEnabled && (
                    <button
                      type="button"
                      onClick={() => handleModeChange('delivery')}
                      aria-pressed={form.mode === 'delivery'}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        form.mode === 'delivery'
                          ? 'border-[#E21C21] bg-[#E21C21] text-white'
                          : 'border-[#141210]/15 bg-white text-[#141210]'
                      }`}
                    >
                      Delivery
                    </button>
                  )}
                  {config.pickupEnabled && (
                    <button
                      type="button"
                      onClick={() => handleModeChange('retirada')}
                      aria-pressed={form.mode === 'retirada'}
                      className={`min-h-[44px] rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        form.mode === 'retirada'
                          ? 'border-[#E21C21] bg-[#E21C21] text-white'
                          : 'border-[#141210]/15 bg-white text-[#141210]'
                      }`}
                    >
                      Retirada na loja
                    </button>
                  )}
                </div>

                {/* Disabled Scheduled Orders Notice */}
                <p className="text-[11px] text-[#5C5752]">
                  Agendamento de horário: desativado até confirmação operacional.
                </p>
              </div>

              {/* Consumer Info */}
              <div className="space-y-3 rounded-xl border border-[#141210]/10 bg-white p-4">
                <h3 className="text-sm font-semibold text-[#141210]">
                  Seus dados
                </h3>

                <div className="space-y-1">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-medium text-[#141210]"
                  >
                    Nome <span className="text-[#E21C21]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, customerName: e.target.value }));
                      setOrderGenerated(false);
                    }}
                    placeholder="Seu nome completo"
                    className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p role="alert" className="text-xs text-[#E21C21]">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-[#141210]"
                  >
                    Telefone / WhatsApp{' '}
                    {form.mode === 'delivery' && (
                      <span className="text-[#E21C21]">*</span>
                    )}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => {
                      setForm((p) => ({
                        ...p,
                        customerPhone: sanitizePhoneDigits(e.target.value),
                      }));
                      setOrderGenerated(false);
                    }}
                    placeholder="19999999999"
                    className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm tabular-nums focus:border-[#E21C21] focus:outline-none"
                  />
                  {errors.customerPhone && (
                    <p role="alert" className="text-xs text-[#E21C21]">
                      {errors.customerPhone}
                    </p>
                  )}
                </div>
              </div>

              {/* Address for Delivery OR Pickup Info */}
              {form.mode === 'delivery' ? (
                <div className="space-y-3 rounded-xl border border-[#141210]/10 bg-white p-4">
                  <h3 className="text-sm font-semibold text-[#141210]">
                    Endereço de entrega
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="checkout-cep"
                        className="block text-xs font-medium"
                      >
                        CEP <span className="text-[#E21C21]">*</span>
                      </label>
                      <input
                        id="checkout-cep"
                        type="text"
                        inputMode="numeric"
                        value={form.cep}
                        onChange={(e) => {
                          setForm((p) => ({
                            ...p,
                            cep: sanitizeCepInput(e.target.value),
                          }));
                          setOrderGenerated(false);
                        }}
                        placeholder="00000-000"
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm tabular-nums focus:border-[#E21C21] focus:outline-none"
                      />
                      {errors.cep && (
                        <p role="alert" className="text-[11px] text-[#E21C21]">
                          {errors.cep}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-medium"
                      >
                        Cidade <span className="text-[#E21C21]">*</span>
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, city: e.target.value }));
                          setOrderGenerated(false);
                        }}
                        placeholder="Sua cidade"
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                      {errors.city && (
                        <p role="alert" className="text-[11px] text-[#E21C21]">
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2 space-y-1">
                      <label
                        htmlFor="checkout-street"
                        className="block text-xs font-medium"
                      >
                        Rua / Avenida <span className="text-[#E21C21]">*</span>
                      </label>
                      <input
                        id="checkout-street"
                        type="text"
                        value={form.street}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, street: e.target.value }));
                          setOrderGenerated(false);
                        }}
                        placeholder="Nome da rua"
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                      {errors.street && (
                        <p role="alert" className="text-[11px] text-[#E21C21]">
                          {errors.street}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="checkout-number"
                        className="block text-xs font-medium"
                      >
                        Número <span className="text-[#E21C21]">*</span>
                      </label>
                      <input
                        id="checkout-number"
                        type="text"
                        value={form.number}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, number: e.target.value }));
                          setOrderGenerated(false);
                        }}
                        placeholder="123"
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                      {errors.number && (
                        <p role="alert" className="text-[11px] text-[#E21C21]">
                          {errors.number}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="checkout-neighborhood"
                        className="block text-xs font-medium"
                      >
                        Bairro <span className="text-[#E21C21]">*</span>
                      </label>
                      <input
                        id="checkout-neighborhood"
                        type="text"
                        value={form.neighborhood}
                        onChange={(e) => {
                          setForm((p) => ({
                            ...p,
                            neighborhood: e.target.value,
                          }));
                          setOrderGenerated(false);
                        }}
                        placeholder="Seu bairro"
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                      {errors.neighborhood && (
                        <p role="alert" className="text-[11px] text-[#E21C21]">
                          {errors.neighborhood}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="checkout-complement"
                        className="block text-xs font-medium"
                      >
                        Complemento
                      </label>
                      <input
                        id="checkout-complement"
                        type="text"
                        value={form.complement}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, complement: e.target.value }))
                        }
                        placeholder="Apto, bloco..."
                        className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="checkout-reference"
                      className="block text-xs font-medium"
                    >
                      Ponto de referência
                    </label>
                    <input
                      id="checkout-reference"
                      type="text"
                      value={form.reference}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, reference: e.target.value }))
                      }
                      placeholder="Próximo a..."
                      className="min-h-[42px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#141210]/10 bg-white p-4 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#141210]">
                    Retirada no estabelecimento
                  </h3>
                  <p className="text-xs leading-relaxed text-[#5C5752]">
                    {config.pickupAddress
                      ? config.pickupAddress
                      : 'Endereço oficial da pastelaria será exibido após ativação comercial da loja (não utiliza o endereço industrial da fábrica).'}
                  </p>
                </div>
              )}

              {/* Payment Method (offline/on delivery only — never card inputs) */}
              <div className="space-y-3 rounded-xl border border-[#141210]/10 bg-white p-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#141210]">
                    Forma de pagamento (a combinar com a loja)
                  </h3>
                  <p className="text-[11px] text-[#5C5752]">
                    Nenhum pagamento é cobrado pelo site.
                  </p>
                </div>

                <div className="space-y-2">
                  {config.paymentMethods
                    .filter((m) => m.enabled)
                    .map((method) => {
                      const active = form.paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setForm((p) => ({
                              ...p,
                              paymentMethod: method.id as PaymentMethodId,
                              needsChange:
                                method.id === 'dinheiro' ? p.needsChange : false,
                            }));
                            setOrderGenerated(false);
                          }}
                          className={`flex min-h-[44px] w-full items-center justify-between rounded-lg border px-3.5 py-2 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                            active
                              ? 'border-[#E21C21] bg-[#E21C21]/6 font-semibold text-[#141210]'
                              : 'border-[#141210]/14 bg-[#F9F8F6] text-[#141210]'
                          }`}
                        >
                          <span>{method.label}</span>
                          {active && (
                            <Check className="h-4 w-4 text-[#E21C21]" />
                          )}
                        </button>
                      );
                    })}
                </div>

                {form.paymentMethod === 'dinheiro' && (
                  <div className="border-t border-[#141210]/10 pt-3 space-y-2">
                    <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.needsChange}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            needsChange: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-[#E21C21]"
                      />
                      <span>Preciso de troco</span>
                    </label>
                    {form.needsChange && (
                      <input
                        type="text"
                        value={form.changeFor}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            changeFor: sanitizeCurrencyInput(e.target.value),
                          }))
                        }
                        placeholder="Troco para quanto? Ex.: 50,00"
                        className="min-h-[40px] w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                      />
                    )}
                  </div>
                )}
              </div>

              {/* General Order Notes */}
              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-general-notes"
                  className="block text-xs font-medium text-[#141210]"
                >
                  Observações gerais (opcional)
                </label>
                <textarea
                  id="checkout-general-notes"
                  rows={2}
                  maxLength={200}
                  value={form.generalNotes}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, generalNotes: e.target.value }))
                  }
                  placeholder="Alguma instrução para o preparo ou entrega?"
                  className="w-full rounded-lg border border-[#141210]/18 bg-white px-3 py-2 text-sm focus:border-[#E21C21] focus:outline-none"
                />
              </div>

              {/* Financial Summary */}
              <div className="rounded-xl border border-[#141210]/10 bg-white p-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#5C5752]">
                  <span>Subtotal dos produtos</span>
                  <span className="font-mono font-semibold text-[#141210] tabular-nums">
                    {formatCentsBRL(orderSummary.subtotalCents)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5C5752]">
                  <span>Entrega</span>
                  <span className="font-medium text-[#141210] text-right">
                    {form.mode === 'retirada'
                      ? 'Grátis (Retirada)'
                      : orderSummary.deliveryFeeCents !== null
                        ? formatCentsBRL(orderSummary.deliveryFeeCents)
                        : 'Taxa de entrega a confirmar pelo WhatsApp'}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#141210]/10 pt-2 font-semibold text-[#141210]">
                  <span>Total estimado</span>
                  <span className="font-mono tabular-nums text-right">
                    {orderSummary.totalCents !== null
                      ? formatCentsBRL(orderSummary.totalCents)
                      : `${formatCentsBRL(orderSummary.subtotalCents)} + taxa`}
                  </span>
                </div>
                <p className="text-[11px] text-[#5C5752]">
                  Os valores exibidos são conferidos pelo estabelecimento antes da confirmação comercial.
                </p>
              </div>

              <p className="text-[11px] leading-relaxed text-[#5C5752]">
                Privacidade: os dados informados são utilizados exclusivamente para montar a mensagem do seu pedido e enviá-la ao estabelecimento pelo WhatsApp.
              </p>

              {/* Generated Message Preview & Guarded WhatsApp Dispatch */}
              {orderGenerated && (
                <div
                  aria-live="polite"
                  className="rounded-xl border border-[#E21C21]/30 bg-white p-4 space-y-3"
                >
                  <p className="font-mono text-xs font-semibold text-[#E21C21]">
                    Mensagem do pedido estruturada
                  </p>
                  <pre className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg bg-[#141210] p-3 font-mono text-[11px] leading-relaxed text-[#F2F2F2]">
                    {orderSummary.messageText}
                  </pre>

                  {orderSummary.canSendToRealWhatsApp && orderSummary.whatsappUrl ? (
                    <div className="space-y-2.5">
                      <a
                        href={orderSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setWhatsappOpened(true);
                          trackDeliveryEvent('delivery_whatsapp_click', {
                            value: orderSummary.subtotalCents / 100,
                            fulfillment_mode: form.mode,
                            payment_method: form.paymentMethod,
                            demo_mode: config.demoMode,
                          });
                        }}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-[#090807] hover:brightness-95"
                      >
                        <span>Enviar pedido pelo WhatsApp</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>

                      {whatsappOpened && (
                        <p className="rounded-lg bg-amber-50 border border-amber-200 p-2.5 text-xs text-amber-950">
                          Atenção: o pedido ainda depende do envio da mensagem no WhatsApp e da confirmação pelo estabelecimento. Seu carrinho permanece salvo caso precise ajustar algum item.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 space-y-2">
                      <p className="font-semibold">
                        WhatsApp da pastelaria ainda não configurado (Modo Demonstração)
                      </p>
                      <p>
                        Por segurança, pedidos ilustrativos não são encaminhados para números reais sem configuração e autorização comercial da pastelaria. Você pode copiar o texto gerado acima para testar a formatação.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-xs font-semibold text-[#141210] hover:bg-[#EAE8E4] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#E21C21]" />
                        <span>Resumo copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar resumo do pedido</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Footer Sticky CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#141210]/10 bg-white px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            {step === 'cart' ? (
              <button
                type="button"
                onClick={handleGoToCheckout}
                className="flex w-full min-h-[48px] items-center justify-between rounded-lg bg-[#E21C21] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C4151A] cursor-pointer"
              >
                <span>Continuar pedido</span>
                <span className="font-mono font-bold tabular-nums">
                  {formatCentsBRL(subtotalCents)}
                </span>
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                disabled={!isOnline || isClosedBlocked || minimumNotMet}
                className="flex w-full min-h-[48px] items-center justify-center rounded-lg bg-[#E21C21] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C4151A] disabled:bg-[#EAE8E4] disabled:text-[#5C5752] disabled:cursor-not-allowed cursor-pointer"
              >
                {orderGenerated
                  ? 'Atualizar mensagem do pedido'
                  : 'Gerar pedido para WhatsApp'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
