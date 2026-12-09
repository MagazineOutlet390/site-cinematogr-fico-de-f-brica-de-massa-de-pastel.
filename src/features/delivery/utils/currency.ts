const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatCentsBRL(cents: number): string {
  const safeCents = Number.isFinite(cents) ? Math.max(0, Math.round(cents)) : 0;
  return BRL_FORMATTER.format(safeCents / 100);
}

export function clampQuantity(value: number, min = 1, max = 50): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.trunc(value)));
}

export function calculateUnitPriceCents(
  basePriceCents: number,
  addons: Array<{ priceCents: number }>
): number {
  const safeBase = Math.max(0, Math.round(basePriceCents));
  const addonsSum = addons.reduce(
    (sum, item) => sum + Math.max(0, Math.round(item.priceCents)),
    0
  );
  return safeBase + addonsSum;
}
