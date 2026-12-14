import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ClearCart } from "@/components/ClearCart";
import { site } from "@/lib/site";
import { btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Thank you for your order",
  robots: { index: false },
};

export default function OrderSuccessPage() {
  return (
    <section className="flex min-h-[70svh] items-center bg-slate-50 pb-24 pt-32">
      <ClearCart />
      <div className="mx-auto max-w-2xl px-6 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">Thank you for your order</h1>
        <p className="mt-4 text-lg leading-normal text-slate-600">
          Your payment was received and Stripe will e-mail you a receipt. Orders are normally shipped by the USPS within
          1 business day. Questions? E-mail{" "}
          <a href={site.emailHref} className="font-semibold text-blue-700 underline">
            {site.email}
          </a>
          .
        </p>
        <Link href="/" className={`${btn.blue} mt-8`}>
          Back to the record products
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}
