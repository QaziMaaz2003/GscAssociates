import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Scale } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import licenseData from "@/content/license.json";
import { photos, site } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "License Agreement - Historical Record Products",
  description: "End-User License Agreement (EULA) for GSC Associates Historical Record Products.",
};

type LicenseBlock = { type: "h"; text: string } | { type: "p"; text: string; lead?: string };
const blocks = licenseData as LicenseBlock[];

const isUpper = (t: string) => t === t.toUpperCase();

export default function LicensePage() {
  return (
    <>
      <PageHero
        badge="Historical Record Products"
        badgeIcon={Scale}
        title={
          <>
            License{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Agreement</span>
          </>
        }
        description={
          <p>
            This End-User License Agreement (&quot;EULA&quot;) is a legal agreement between you (either an individual or a
            single entity) and GSC Associates. Please review it before ordering historical record products.
          </p>
        }
        actions={
          <>
            <a href="#agreement" className={btn.amber}>
              Read the agreement
              <ArrowRight className={arrowMove} />
            </a>
            <Link href="/historical-records" className={btn.outline}>
              <ArrowLeft className="h-5 w-5" />
              Back to products
            </Link>
          </>
        }
        image={{ src: photos.openBook, alt: "Open book resting on a desk" }}
      />

      <section id="agreement" className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 text-left shadow-sm sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
              GSC Associates Historical Record Products
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">License Agreement</h2>
            <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-slate-600">
              {blocks.map((block, i) => {
                if (block.type === "h") {
                  return (
                    <h3 key={i} className="pt-6 text-lg font-bold text-slate-900">
                      {block.text}
                    </h3>
                  );
                }
                if (block.lead && isUpper(block.lead)) {
                  return (
                    <div key={i}>
                      <h3 className="pt-6 text-lg font-bold text-slate-900">{block.lead}</h3>
                      <p className="mt-3">{block.text}</p>
                    </div>
                  );
                }
                return (
                  <p key={i}>
                    {block.lead && <strong className="font-semibold text-slate-900">{block.lead}. </strong>}
                    {block.text}
                  </p>
                );
              })}
            </div>
            <div className="mt-10 rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Questions about this agreement?</p>
              <p className="mt-1">
                Write to GSC Associates, {site.street}, {site.city}, or e-mail{" "}
                <a href={site.emailHref} className="font-medium text-blue-700 hover:text-blue-900">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
