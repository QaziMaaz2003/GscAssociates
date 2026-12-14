import rates from "@/content/shipping-rates.json";

/**
 * USPS postage, driven entirely by `src/content/shipping-rates.json` so the rates can be changed
 * without touching any code. Amounts are handled in integer cents to avoid rounding errors.
 */
export const shippingCarrier = rates.carrier;
export const maxShippableCds = rates.maxCds;

const toCents = (dollars: number) => Math.round(dollars * 100);

const table = Object.entries(rates.ratesByCds as Record<string, number>)
  .map(([cds, dollars]) => [Number(cds), toCents(dollars)] as const)
  .sort((a, b) => a[0] - b[0]);

/** The rate table as [number of CDs, postage in cents] rows, for display. */
export const shippingTable = table;

/** Postage in cents for an order containing `cds` CDs, or `null` if it is too large to ship online. */
export function shippingCentsForCds(cds: number): number | null {
  if (cds <= 0) return 0;
  if (cds > rates.maxCds) return null;
  const row = table.find(([n]) => n === cds);
  return row ? row[1] : null;
}
