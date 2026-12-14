import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <section className="bg-slate-50 pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Ordering</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Your cart</h1>
        <div className="mt-10">
          <CartView />
        </div>
      </div>
    </section>
  );
}
