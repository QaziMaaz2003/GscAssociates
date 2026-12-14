import { Disc3, Mail, Send } from "lucide-react";
import { formatPrice, orderMailto, type RecordProduct } from "@/lib/records";
import { BuyButtons } from "./BuyButtons";
import { Reveal } from "./Reveal";

/** A single orderable record product. CDs are bought online; e-mailed copies are requested by e-mail. */
export function ProductRow({ product }: { product: RecordProduct }) {
  const Icon = product.kind === "cd" ? Disc3 : Mail;
  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">{product.catalog}</p>
        <h4 className="mt-1 text-base font-semibold leading-snug text-slate-900">{product.title}</h4>
        {product.note && <p className="mt-1.5 text-sm leading-normal text-slate-600">{product.note}</p>}
      </div>
      <div className="flex flex-col gap-3 sm:items-end sm:justify-center">
        <p className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</p>
        {product.kind === "cd" ? (
          <BuyButtons product={product} />
        ) : (
          <a
            href={orderMailto(product)}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
          >
            <Send className="h-4 w-4" />
            Order by e-mail
          </a>
        )}
      </div>
    </div>
  );
}

export function ProductList({ products }: { products: RecordProduct[] }) {
  return (
    <div className="space-y-4">
      {products.map((p, i) => (
        <Reveal key={p.catalog} delay={Math.min(i, 5) * 60}>
          <ProductRow product={p} />
        </Reveal>
      ))}
    </div>
  );
}
