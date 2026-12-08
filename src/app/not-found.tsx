import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { arrowMove, btn } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="hero-screen relative flex items-center overflow-hidden bg-linear-to-br from-slate-50 via-white to-blue-50 pb-16 pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[28px_28px] opacity-40" />
      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <Compass className="h-8 w-8" />
        </span>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Page not found</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-5 text-lg text-slate-600">
          The page you are looking for may have moved. Use the links below to continue.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/" className={btn.amber}>
            Go to the home page
            <ArrowRight className={arrowMove} />
          </Link>
          <Link href="/historical-records" className={btn.outline}>
            Historical record products
          </Link>
        </div>
      </div>
    </section>
  );
}
