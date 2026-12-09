import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEMO_MENU_ITEMS } from '../data/demoMenu';
import { CartItem, SelectedCustomization } from '../types/delivery';
import { calculateUnitPriceCents, clampQuantity } from '../utils/currency';
import { sanitizeTextInput } from '../utils/sanitize';

const STORAGE_KEY = 'sabor_delivery_cart_v1';

function buildCustomizationSignature(
  customizations: SelectedCustomization[],
  notes: string
): string {
  const sorted = [...customizations]
    .sort((a, b) =>
      `${a.groupId}:${a.optionId}`.localeCompare(`${b.groupId}:${b.optionId}`)
    )
    .map((c) => `${c.groupId}:${c.optionId}`)
    .join('|');
  const cleanNotes = sanitizeTextInput(notes, 160).toLowerCase();
  return `${sorted}::${cleanNotes}`;
}

function loadSafeCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Re-validate every stored item against catalog / safe numeric bounds
    const validItems: CartItem[] = [];
    for (const candidate of parsed) {
      if (!candidate || typeof candidate.productId !== 'string') continue;
      const menuProduct = DEMO_MENU_ITEMS.find(
        (m) => m.id === candidate.productId
      );
      if (!menuProduct || !menuProduct.available) continue;

      const safeCustomizations: SelectedCustomization[] = Array.isArray(
        candidate.selectedCustomizations
      )
        ? candidate.selectedCustomizations
            .map((sel: SelectedCustomization) => {
              const group = menuProduct.customizationGroups.find(
                (g) => g.id === sel.groupId
              );
              const option = group?.options.find((o) => o.id === sel.optionId);
              if (!group || !option) return null;
              return {
                groupId: group.id,
                groupTitle: group.title,
                optionId: option.id,
                optionLabel: option.label,
                priceCents: option.priceCents,
              };
            })
            .filter((x: SelectedCustomization | null): x is SelectedCustomization =>
              Boolean(x)
            )
        : [];

      const safeNotes =
        typeof candidate.notes === 'string'
          ? sanitizeTextInput(candidate.notes, 160)
          : '';
      const quantity = clampQuantity(Number(candidate.quantity), 1, 50);
      const unitTotalCents = calculateUnitPriceCents(
        menuProduct.priceCents,
        safeCustomizations
      );
      const signature = buildCustomizationSignature(safeCustomizations, safeNotes);

      validItems.push({
        cartItemId: `${menuProduct.id}__${signature}`,
        productId: menuProduct.id,
        productName: menuProduct.name,
        imageUrl: menuProduct.imageUrl,
        basePriceCents: menuProduct.priceCents,
        quantity,
        selectedCustomizations: safeCustomizations,
        notes: safeNotes,
        unitTotalCents,
      });
    }
    return validItems;
  } catch {
    return [];
  }
}

export function useDeliveryCart() {
  const [items, setItems] = useState<CartItem[]>(() => loadSafeCartFromStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [items]);

  const addItem = useCallback(
    (params: {
      productId: string;
      quantity: number;
      selectedCustomizations: SelectedCustomization[];
      notes: string;
    }): CartItem | null => {
      const product = DEMO_MENU_ITEMS.find((p) => p.id === params.productId);
      if (!product || !product.available) return null;

      const safeQty = clampQuantity(params.quantity, 1, 50);
      const safeNotes = sanitizeTextInput(params.notes, 160);
      const unitTotalCents = calculateUnitPriceCents(
        product.priceCents,
        params.selectedCustomizations
      );
      const signature = buildCustomizationSignature(
        params.selectedCustomizations,
        safeNotes
      );
      const cartItemId = `${product.id}__${signature}`;

      const nextItem: CartItem = {
        cartItemId,
        productId: product.id,
        productName: product.name,
        imageUrl: product.imageUrl,
        basePriceCents: product.priceCents,
        quantity: safeQty,
        selectedCustomizations: params.selectedCustomizations,
        notes: safeNotes,
        unitTotalCents,
      };

      setItems((prev) => {
        const existingIdx = prev.findIndex((i) => i.cartItemId === cartItemId);
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: clampQuantity(
              updated[existingIdx].quantity + safeQty,
              1,
              50
            ),
          };
          return updated;
        }
        return [...prev, nextItem];
      });

      return nextItem;
    },
    []
  );

  const replaceCartItem = useCallback(
    (params: {
      existingCartItemId: string;
      productId: string;
      quantity: number;
      selectedCustomizations: SelectedCustomization[];
      notes: string;
    }) => {
      const product = DEMO_MENU_ITEMS.find((p) => p.id === params.productId);
      if (!product || !product.available) return;

      const safeQty = clampQuantity(params.quantity, 1, 50);
      const safeNotes = sanitizeTextInput(params.notes, 160);
      const unitTotalCents = calculateUnitPriceCents(
        product.priceCents,
        params.selectedCustomizations
      );
      const signature = buildCustomizationSignature(
        params.selectedCustomizations,
        safeNotes
      );
      const newCartItemId = `${product.id}__${signature}`;

      setItems((prev) => {
        const withoutOld = prev.filter(
          (i) => i.cartItemId !== params.existingCartItemId
        );
        const dupIdx = withoutOld.findIndex(
          (i) => i.cartItemId === newCartItemId
        );
        if (dupIdx >= 0) {
          const merged = [...withoutOld];
          merged[dupIdx] = {
            ...merged[dupIdx],
            quantity: clampQuantity(merged[dupIdx].quantity + safeQty, 1, 50),
          };
          return merged;
        }
        return [
          ...withoutOld,
          {
            cartItemId: newCartItemId,
            productId: product.id,
            productName: product.name,
            imageUrl: product.imageUrl,
            basePriceCents: product.priceCents,
            quantity: safeQty,
            selectedCustomizations: params.selectedCustomizations,
            notes: safeNotes,
            unitTotalCents,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.cartItemId !== cartItemId) return item;
          const nextQty = item.quantity + delta;
          if (nextQty <= 0) return null;
          return { ...item, quantity: clampQuantity(nextQty, 1, 50) };
        })
        .filter((x): x is CartItem => Boolean(x))
    );
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItemsCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalCents = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + Math.max(0, item.unitTotalCents) * item.quantity,
        0
      ),
    [items]
  );

  return {
    items,
    totalItemsCount,
    subtotalCents,
    addItem,
    replaceCartItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
