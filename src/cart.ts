export interface CartLine {
  sku: string;
  name: string;
  variant: string;
  quantity: number;
  unitPrice: number;
}

export const cart: CartLine[] = [
  { sku: 'NW-1042', name: 'Aeron task chair', variant: 'Graphite, size B', quantity: 1, unitPrice: 1495 },
  { sku: 'NW-2210', name: 'Standing desk', variant: 'Oak, 160 × 80', quantity: 1, unitPrice: 899 },
  { sku: 'NW-3391', name: 'Monitor arm', variant: 'Silver, dual', quantity: 2, unitPrice: 149.5 },
  { sku: 'NW-4417', name: 'Desk mat', variant: 'Charcoal felt', quantity: 1, unitPrice: 45 },
];

export const SHIPPING_COST = 12;
export const TAX_RATE = 0.2;

export function subtotal(lines: CartLine[]): number {
  return round(lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0));
}

export function tax(lines: CartLine[]): number {
  return round(subtotal(lines) * TAX_RATE);
}

export function total(lines: CartLine[]): number {
  return round(subtotal(lines) + SHIPPING_COST + tax(lines));
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function money(value: number): string {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}
