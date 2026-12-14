"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Lock, Minus, Plus, Send, ShoppingCart, Trash2, Truck } from "lucide-react";
import { removeFromCart, setQuantity, startCheckout, useCart } from "@/lib/cart";
import { formatCents, MAX_QUANTITY, priceOrder } from "@/lib/order";
import { findProduct } from "@/lib/records";
import { shippingCarrier } from "@/lib/shipping";
import { site } from "@/lib/site";
import { btn } from "@/lib/ui";

const qtyButton =
  "flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700 disabled:opacity-40";

export function CartView() {
  const { lines } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const known = lines.filter((l) => findProduct(l.catalog));
  const priced = priceOrder(known);

  if (known.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
        <ShoppingCart className="mx-auto h-10 w-10 text-slate-400" />
        <h2 className="mt-4 text-xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-2 text-base text-slate-600">Add one or more CD-ROM products to see the postage and total.</p>
        <Link href="/#county-records" className={`${btn.blue} mt-6`}>
          Browse county records
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  async function checkout() {
    setBusy(true);
    setError(null);
    const err = await startCheckout(known);
    if (err) {
      setError(err);
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <ul className="space-y-4">
        {known.map((line) => {
          const product = findProduct(line.catalog)!;
          return (
            <li key={line.catalog} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">{product.catalog}</p>
              <h3 className="mt-1 text-base font-semibold leading-snug text-slate-900">{product.title}</h3>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="group" aria-label={`Quantity of ${product.catalog}`}>
                  <button
                    type="button"
                    className={qtyButton}
                    onClick={() => setQuantity(line.catalog, line.quantity - 1)}
                    disabled={line.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-base font-semibold tabular-nums" aria-live="polite">
                    {line.quantity}
                  </span>
                  <button
                    type="button"
                    className={qtyButton}
                    onClick={() => setQuantity(line.catalog, line.quantity + 1)}
                    disabled={line.quantity >= MAX_QUANTITY}
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(line.catalog)}
                    className="ml-2 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
                <p className="text-xl font-bold text-slate-900">{formatCents(Math.round(product.price * 100) * line.quantity)}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="h-fit rounded-3xl bg-slate-900 p-8 text-slate-200 lg:sticky lg:top-28">
        <h2 className="text-xl font-semibold text-white">Order summary</h2>
        {priced.ok ? (
          <>
            <dl className="mt-6 space-y-3 text-base">
              <div className="flex justify-between">
                <dt>Items</dt>
                <dd className="font-semibold text-white">{formatCents(priced.order.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="inline-flex items-center gap-2">
                  <Truck className="h-4 w-4 text-amber-400" />
                  {shippingCarrier} postage
                  {priced.order.shippingCds > 0 && (
                    <span className="text-sm text-slate-400">({priced.order.shippingCds} CDs)</span>
                  )}
                </dt>
                <dd className="font-semibold text-white">
                  {priced.order.shippingCents === 0 ? "Included" : formatCents(priced.order.shippingCents)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-lg">
                <dt className="font-semibold text-white">Total</dt>
                <dd className="font-bold text-white">{formatCents(priced.order.totalCents)}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={checkout}
              disabled={busy}
              className={`${btn.amber} mt-8 w-full disabled:opacity-60`}
            >
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Lock className="h-5 w-5" />}
              Pay securely with Stripe
            </button>
            <p className="mt-3 text-xs leading-normal text-slate-400">
              Postage is calculated from the total number of CDs. You will enter your shipping address on the secure
              Stripe page.
            </p>
          </>
        ) : (
          <p className="mt-6 text-base leading-normal text-amber-300">{priced.error}</p>
        )}
        {error && (
          <p role="alert" className="mt-4 text-sm leading-normal text-red-300">
            {error}
          </p>
        )}
        <a href={site.emailHref} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">
          <Send className="h-4 w-4" />
          Prefer to order by e-mail?
        </a>
      </aside>
    </div>
  );
}
