import { cdsOf, findProduct, type RecordProduct } from "./records";
import { maxShippableCds, shippingCentsForCds } from "./shipping";

export type OrderLine = { catalog: string; quantity: number };

export const MAX_QUANTITY = 20;
const MAX_LINES = 60;

export type PricedLine = {
  product: RecordProduct;
  quantity: number;
  unitCents: number;
  totalCents: number;
};

export type PricedOrder = {
  lines: PricedLine[];
  subtotalCents: number;
  /** CDs that postage is charged on (products with free shipping are excluded). */
  shippingCds: number;
  shippingCents: number;
  totalCents: number;
  /** True when the order contains an item whose price already includes shipping. */
  hasFreeShippingItem: boolean;
};

export type PriceResult = { ok: true; order: PricedOrder } | { ok: false; error: string };

/**
 * Validates an order and prices it from the server-side catalogue. Prices are never taken from the
 * client, so a tampered cart cannot change what is charged.
 */
export function priceOrder(input: unknown): PriceResult {
  if (!Array.isArray(input) || input.length === 0) return { ok: false, error: "Your cart is empty." };
  if (input.length > MAX_LINES) return { ok: false, error: "Too many items in one order." };

  const quantities = new Map<string, number>();
  for (const raw of input) {
    const line = raw as Partial<OrderLine> | null;
    const quantity = line?.quantity;
    if (!line || typeof line.catalog !== "string" || typeof quantity !== "number" || !Number.isInteger(quantity)) {
      return { ok: false, error: "Invalid order." };
    }
    if (quantity < 1 || quantity > MAX_QUANTITY) {
      return { ok: false, error: `Quantities must be between 1 and ${MAX_QUANTITY}.` };
    }
    quantities.set(line.catalog, (quantities.get(line.catalog) ?? 0) + quantity);
  }

  const lines: PricedLine[] = [];
  for (const [catalog, quantity] of quantities) {
    const product = findProduct(catalog);
    if (!product) return { ok: false, error: `Unknown product ${catalog}.` };
    if (product.kind !== "cd") {
      return { ok: false, error: `${catalog} is delivered by e-mail and cannot be ordered online.` };
    }
    const unitCents = Math.round(product.price * 100);
    lines.push({ product, quantity, unitCents, totalCents: unitCents * quantity });
  }

  const shippingCds = lines.reduce(
    (sum, l) => sum + (l.product.freeShipping ? 0 : cdsOf(l.product) * l.quantity),
    0,
  );
  const shippingCents = shippingCentsForCds(shippingCds);
  if (shippingCents === null) {
    return {
      ok: false,
      error: `Online orders can include up to ${maxShippableCds} CDs. Please e-mail us to place a larger order.`,
    };
  }

  const subtotalCents = lines.reduce((sum, l) => sum + l.totalCents, 0);
  return {
    ok: true,
    order: {
      lines,
      subtotalCents,
      shippingCds,
      shippingCents,
      totalCents: subtotalCents + shippingCents,
      hasFreeShippingItem: lines.some((l) => l.product.freeShipping),
    },
  };
}

export const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;
