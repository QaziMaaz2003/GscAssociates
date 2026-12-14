"use client";

import { useState } from "react";
import { Check, Loader2, Send, ShoppingCart, Zap } from "lucide-react";
import { addToCart, startCheckout } from "@/lib/cart";
import { orderMailto, type RecordProduct } from "@/lib/records";

/** One-click ordering for a CD product: "Buy now" goes straight to Stripe, "Add to cart" builds a larger order. */
export function BuyButtons({
  product,
  size = "md",
  align = "end",
}: {
  product: RecordProduct;
  size?: "md" | "lg";
  align?: "start" | "end";
}) {
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const end = align === "end";
  const pad = size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2 text-sm";
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60 ${pad}`;

  async function buyNow() {
    setBusy(true);
    setError(null);
    const err = await startCheckout([{ catalog: product.catalog, quantity: 1 }]);
    if (err) {
      setError(err);
      setBusy(false);
    }
  }

  function add() {
    addToCart(product.catalog);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className={`flex flex-col items-stretch gap-2 ${end ? "sm:items-end" : "sm:items-start"}`}>
      <div className={`flex flex-wrap gap-2 ${end ? "sm:justify-end" : ""}`}>
        <button type="button" onClick={buyNow} disabled={busy} className={`${base} bg-amber-400 text-slate-900 hover:bg-amber-300`}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
          Buy now
        </button>
        <button
          type="button"
          onClick={add}
          className={`${base} border border-slate-300 bg-white text-slate-800 hover:border-blue-300 hover:text-blue-700`}
        >
          {added ? <Check className="h-4 w-4 text-emerald-600" /> : <ShoppingCart className="h-4 w-4" />}
          {added ? "Added" : "Add to cart"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="sr-only">
        {added ? `${product.catalog} added to your cart` : ""}
      </p>
      {error && (
        <p role="alert" className={`max-w-xs text-xs leading-normal text-red-700 ${end ? "sm:text-right" : ""}`}>
          {error}{" "}
          <a href={orderMailto(product)} className="inline-flex items-center gap-1 font-semibold underline">
            <Send className="h-3 w-3" />
            Order by e-mail
          </a>
        </p>
      )}
    </div>
  );
}
