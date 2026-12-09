import React, { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  CartItem,
  MenuItem,
  SelectedCustomization,
} from '../types/delivery';
import {
  calculateUnitPriceCents,
  clampQuantity,
  formatCentsBRL,
} from '../utils/currency';
import { sanitizeTextInput } from '../utils/sanitize';

interface ProductDetailSheetProps {
  product: MenuItem | null;
  editingCartItem?: CartItem | null;
  demoMode: boolean;
  onClose: () => void;
  onConfirmAdd: (payload: {
    productId: string;
    quantity: number;
    selectedCustomizations: SelectedCustomization[];
    notes: string;
    editingCartItemId?: string;
  }) => void;
}

export const ProductDetailSheet: React.FC<ProductDetailSheetProps> = ({
  product,
  editingCartItem,
  demoMode,
  onClose,
  onConfirmAdd,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!product) return;

    if (editingCartItem && editingCartItem.productId === product.id) {
      setQuantity(editingCartItem.quantity);
      setNotes(editingCartItem.notes);
      const nextMap: Record<string, string[]> = {};
      for (const sel of editingCartItem.selectedCustomizations) {
        if (!nextMap[sel.groupId]) nextMap[sel.groupId] = [];
        nextMap[sel.groupId].push(sel.optionId);
      }
      setSelectedMap(nextMap);
    } else {
      setQuantity(1);
      setNotes('');
      setSelectedMap({});
    }
    setValidationError(null);
  }, [product, editingCartItem]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const selectedCustomizations: SelectedCustomization[] = useMemo(() => {
    if (!product) return [];
    const list: SelectedCustomization[] = [];
    for (const group of product.customizationGroups) {
      const chosenIds = selectedMap[group.id] || [];
      for (const optId of chosenIds) {
        const option = group.options.find((o) => o.id === optId);
        if (option) {
          list.push({
            groupId: group.id,
            groupTitle: group.title,
            optionId: option.id,
            optionLabel: option.label,
            priceCents: option.priceCents,
          });
        }
      }
    }
    return list;
  }, [product, selectedMap]);

  if (!product) return null;

  const unitTotalCents = calculateUnitPriceCents(
    product.priceCents,
    selectedCustomizations
  );
  const lineTotalCents = unitTotalCents * quantity;

  const toggleOption = (
    groupId: string,
    optionId: string,
    type: 'single' | 'multiple',
    maxSelections?: number
  ) => {
    setValidationError(null);
    setSelectedMap((prev) => {
      const current = prev[groupId] || [];
      if (type === 'single') {
        return { ...prev, [groupId]: [optionId] };
      }
      if (current.includes(optionId)) {
        return {
          ...prev,
          [groupId]: current.filter((id) => id !== optionId),
        };
      }
      if (maxSelections && current.length >= maxSelections) {
        return prev;
      }
      return {
        ...prev,
        [groupId]: [...current, optionId],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product.available) return;

    for (const group of product.customizationGroups) {
      if (group.required && (selectedMap[group.id]?.length ?? 0) === 0) {
        setValidationError(
          `Selecione uma opção em "${group.title}" antes de adicionar ao pedido.`
        );
        return;
      }
    }

    onConfirmAdd({
      productId: product.id,
      quantity: clampQuantity(quantity, 1, 50),
      selectedCustomizations,
      notes: sanitizeTextInput(notes, 160),
      editingCartItemId: editingCartItem?.cartItemId,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-sheet-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 backdrop-blur-xs"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0"
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl bg-white text-[#141210] shadow-2xl"
      >
        {/* Mobile Sheet Drag Indicator */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-[#141210]/15 sm:hidden"
        />

        {/* Top Image + Close Button */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#141210]">
          <img
            src={product.imageUrl}
            width={product.imageWidth}
            height={product.imageHeight}
            alt={`${product.name} — foto ampliada`}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do produto"
            className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-xs transition-colors hover:bg-[#E21C21] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-3">
              <h3
                id="product-sheet-title"
                className="font-editorial text-2xl font-semibold text-[#141210]"
              >
                {product.name}
              </h3>
              <span className="font-mono text-lg font-bold text-[#141210] tabular-nums shrink-0">
                {formatCentsBRL(product.priceCents)}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#5C5752]">
              {product.description}
            </p>
            {demoMode && (
              <p className="font-mono text-[11px] text-amber-700">
                Produto e preço ilustrativos (modo demonstração).
              </p>
            )}
          </div>

          {/* Customization Groups */}
          {product.customizationGroups.map((group) => {
            const chosen = selectedMap[group.id] || [];
            return (
              <fieldset
                key={group.id}
                className="border-t border-[#141210]/10 pt-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <legend className="text-sm font-semibold text-[#141210]">
                    {group.title}
                  </legend>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      group.required
                        ? 'bg-[#E21C21]/10 text-[#E21C21]'
                        : 'bg-[#141210]/6 text-[#5C5752]'
                    }`}
                  >
                    {group.required
                      ? 'Obrigatório'
                      : group.maxSelections
                        ? `Até ${group.maxSelections}`
                        : 'Opcional'}
                  </span>
                </div>

                <div className="space-y-2">
                  {group.options.map((option) => {
                    const isChecked = chosen.includes(option.id);
                    const disabledByLimit =
                      group.type === 'multiple' &&
                      Boolean(group.maxSelections) &&
                      !isChecked &&
                      chosen.length >= (group.maxSelections ?? 99);

                    return (
                      <button
                        key={option.id}
                        type="button"
                        disabled={disabledByLimit}
                        aria-pressed={isChecked}
                        onClick={() =>
                          toggleOption(
                            group.id,
                            option.id,
                            group.type,
                            group.maxSelections
                          )
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          isChecked
                            ? 'border-[#E21C21] bg-[#E21C21]/6 text-[#141210]'
                            : disabledByLimit
                              ? 'border-[#141210]/10 bg-[#F9F8F6] text-[#5C5752]/60 cursor-not-allowed'
                              : 'border-[#141210]/14 bg-white text-[#141210] hover:border-[#141210]/30 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-5 w-5 items-center justify-center border text-white transition-colors ${
                              group.type === 'single' ? 'rounded-full' : 'rounded'
                            } ${
                              isChecked
                                ? 'border-[#E21C21] bg-[#E21C21]'
                                : 'border-[#141210]/25 bg-white'
                            }`}
                          >
                            {isChecked && <Check className="h-3 w-3" />}
                          </span>
                          <span className="font-medium">{option.label}</span>
                        </div>

                        {option.priceCents > 0 && (
                          <span className="font-mono text-xs font-semibold text-[#5C5752] tabular-nums">
                            +{formatCentsBRL(option.priceCents)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            );
          })}

          {/* Item Observations */}
          <div className="border-t border-[#141210]/10 pt-4 space-y-1.5">
            <label
              htmlFor="item-notes-input"
              className="block text-sm font-semibold text-[#141210]"
            >
              Observações do item (opcional)
            </label>
            <textarea
              id="item-notes-input"
              rows={2}
              maxLength={160}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ex.: mandar bem crocante, enviar guardanapos..."
              className="w-full rounded-lg border border-[#141210]/18 bg-[#F9F8F6] px-3 py-2 text-sm text-[#141210] placeholder:text-[#5C5752]/70 focus:border-[#E21C21] focus:outline-none"
            />
          </div>

          {validationError && (
            <p
              role="alert"
              className="rounded-lg border border-[#E21C21]/30 bg-[#E21C21]/8 px-3.5 py-2.5 text-xs font-medium text-[#E21C21]"
            >
              {validationError}
            </p>
          )}
        </div>

        {/* Sticky Footer: Quantity + Add to Cart */}
        <div className="flex items-center gap-3 border-t border-[#141210]/10 bg-white px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div
            aria-label="Quantidade"
            className="inline-flex h-12 items-center rounded-lg border border-[#141210]/18 bg-[#F9F8F6]"
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => clampQuantity(q - 1, 1, 50))}
              disabled={quantity <= 1}
              aria-label="Diminuir quantidade"
              className="inline-flex h-full w-11 items-center justify-center text-[#141210] disabled:opacity-35 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[28px] text-center font-mono text-sm font-bold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => clampQuantity(q + 1, 1, 50))}
              disabled={quantity >= 50}
              aria-label="Aumentar quantidade"
              className="inline-flex h-full w-11 items-center justify-center text-[#141210] disabled:opacity-35 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="submit"
            disabled={!product.available}
            className="flex flex-1 min-h-[48px] items-center justify-between gap-2 rounded-lg bg-[#E21C21] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C4151A] active:scale-[0.985] cursor-pointer"
          >
            <span>
              {editingCartItem ? 'Salvar alterações' : 'Adicionar ao pedido'}
            </span>
            <span className="font-mono font-bold tabular-nums">
              {formatCentsBRL(lineTotalCents)}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
