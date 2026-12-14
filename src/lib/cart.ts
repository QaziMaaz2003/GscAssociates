"use client";

import { useSyncExternalStore } from "react";
import { MAX_QUANTITY, type OrderLine } from "./order";

const KEY = "gsc-cart";
const EMPTY: OrderLine[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedLines: OrderLine[] = EMPTY;

function read(): OrderLine[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return cachedLines;
  }
  if (raw === cachedRaw) return cachedLines;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedLines = Array.isArray(parsed)
      ? parsed.filter(
          (l): l is OrderLine => typeof l?.catalog === "string" && Number.isInteger(l?.quantity) && l.quantity > 0,
        )
      : EMPTY;
  } catch {
    cachedLines = EMPTY;
  }
  if (cachedLines.length === 0) cachedLines = EMPTY;
  return cachedLines;
}

function write(lines: OrderLine[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // Storage unavailable (private mode): keep the cart in memory for this page view.
    cachedRaw = JSON.stringify(lines);
    cachedLines = lines.length ? lines : EMPTY;
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useCart() {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY);
  return { lines, count: lines.reduce((n, l) => n + l.quantity, 0) };
}

export function addToCart(catalog: string, quantity = 1) {
  const lines = read();
  const existing = lines.find((l) => l.catalog === catalog);
  write(
    existing
      ? lines.map((l) => (l === existing ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + quantity) } : l))
      : [...lines, { catalog, quantity: Math.min(MAX_QUANTITY, quantity) }],
  );
}

export function setQuantity(catalog: string, quantity: number) {
  const q = Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
  write(read().map((l) => (l.catalog === catalog ? { ...l, quantity: q } : l)));
}

export function removeFromCart(catalog: string) {
  write(read().filter((l) => l.catalog !== catalog));
}

export function clearCart() {
  write([]);
}

/** Sends the order to the checkout API and redirects the browser to Stripe. Returns an error message on failure. */
export async function startCheckout(lines: OrderLine[]): Promise<string | null> {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines }),
    });
    const data: { url?: string; error?: string } = await res.json().catch(() => ({}));
    if (res.ok && data.url) {
      window.location.assign(data.url);
      return null;
    }
    return data.error ?? "We could not start the checkout. Please try again or order by e-mail.";
  } catch {
    return "We could not reach the checkout. Please check your connection or order by e-mail.";
  }
}
