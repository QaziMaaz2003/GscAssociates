"use client";

import { useEffect } from "react";
import { clearCart } from "@/lib/cart";

/** Empties the cart once an order has been paid for. */
export function ClearCart() {
  useEffect(() => {
    clearCart();
  }, []);
  return null;
}
