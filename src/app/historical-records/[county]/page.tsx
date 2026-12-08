import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Disc3,
  ExternalLink,
  Film,
  MousePointerClick,
  Printer,
  Send,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { counties, countyCdLabel, formatPrice, getCounty, legacyLinks, orderMailto } from "@/lib/records";
import { arrowMove, btn } from "@/lib/ui";

export function generateStaticParams() {
  return counties.map((c) => ({ county: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/historical-records/[county]">): Promise<Metadata> {
  const { county: slug } = await params;
  const county = getCounty(slug);
  if (!county) return { title: "County not found" };
  return {
    title: `${county.name} County, Tennessee Records`,
    description: `${county.name} County, Tennessee records transcribed and indexed by the WPA. Catalog number ${county.catalog}, ${countyCdLabel(county).toLowerCase()}.`,
  };
}

const features = [
  {
    icon: MousePointerClick,
    text: "All pages in this publication can be directly accessed by page number - no need to search through a roll of microfilm to find the page of interest.",
  },
  {
    icon: Printer,
    text: "Pages can be printed directly on most printers attached to your local computer - no need to pay the high copying costs at a library or archives and accept the poor quality prints produced by most microfilm printers.",
  },
  {
    icon: Disc3,
    text: "This is the first time that these records have ever been made available to researchers on a media other than microfilm.",
  },
];

export default async function CountyPage({ params }: PageProps<"/historical-records/[county]">) {
  const { county: slug } = await params;
  const county = getCounty(slug);
  if (!county) notFound();

  const index = counties.findIndex((c) => c.slug === county.slug);
  const prev = counties[(index - 1 + counties.length) % counties.length];
  const next = counties[(index + 1) % counties.length];
  const wpaProduct = {
    catalog: county.catalog,
    title: `${county.name} County, Tennessee Records, Transcriptions and Indexes Prepared by the WPA`,
    price: county.price,
  };

  return (
    <>
      <PageHero
        badge={`Catalog number ${county.catalog}`}
        badgeIcon={Archive}
        title={
          <>
            {county.name} County, Tennessee{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Records</span>
          </>
        }
        description={
          <p>
            Records transcribed and indexed by the WPA. Publication {county.catalog} consists of{" "}
            {countyCdLabel(county).replace(/^A set of/, "").replace(/^One/, "one").trim()} containing sets of transcribed
            and indexed {county.name} County, Tennessee records.
          </p>
        }
        actions={
          <>
            <a href={orderMailto(wpaProduct)} className={btn.amber}>
              <Send className="h-5 w-5" />
              Order by e-mail · {formatPrice(county.price)}
            </a>
            <Link href="/historical-records#county-records" className={btn.outline}>
              <ArrowLeft className="h-5 w-5" />
              All counties
            </Link>
          </>
        }
        meta={
          <>
            <span className="inline-flex items-center gap-2">
              <Disc3 className="h-4 w-4 text-blue-700" />
              {countyCdLabel(county)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Film className="h-4 w-4 text-blue-700" />
              TSLA Record Group 107, Roll {county.roll}
            </span>
          </>
        }
        image={{ src: county.image, alt: `${county.name} County, Tennessee records CD-ROM` }}
        imageFit="contain"
        overlays={
          <HeroCard position="top-right" tone="dark">
            <p className="text-sm font-medium text-amber-400">{county.catalog}</p>
            <p className="mt-1 text-lg font-bold">{formatPrice(county.price)}</p>
          </HeroCard>
        }
      />

      {/* Contents */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow="What's included"
              title={`Transcribed and indexed ${county.name} County records`}
              description={county.indexNote}
            />
            {county.records.length > 0 && (
              <ul className="mt-10 grid gap-3 sm:grid-cols-2">
                {county.records.map((record, i) => (
                  <Reveal as="li" key={record} delay={Math.min(i, 6) * 50}>
                    <div className="flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium leading-snug text-slate-800">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {record}
                    </div>
                  </Reveal>
                ))}
              </ul>
            )}
            <Reveal delay={150}>
              <a href={county.indexHref} target="_blank" rel="noreferrer" className={`${btn.link} mt-8 text-base`}>
                <ExternalLink className="h-4 w-4" />
                View the on-line indexes
              </a>
            </Reveal>
          </div>

          <div className="space-y-5">
            {features.map((f, i) => (
              <Reveal key={f.text} delay={i * 100}>
                <div className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <p className="text-sm leading-normal text-slate-600">{f.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <div className="rounded-2xl bg-slate-900 p-6 text-left">
                <Film className="h-6 w-6 text-amber-400" />
                <p className="mt-4 text-sm leading-normal text-slate-300">
                  The page images contained in this product were prepared from microfilm published by the{" "}
                  <a
                    href={legacyLinks.tsla}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-amber-400 hover:text-amber-300"
                  >
                    Tennessee State Library and Archives
                  </a>{" "}
                  (TSLA) on Roll {county.roll} of Record Group 107. Record Group 107 contains county records transcribed
                  and indexed by the Works Progress Administration (WPA) in the 1930s.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Additional Bedford catalogues */}
      {county.groups && (
        <section className="bg-slate-50 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow={`More ${county.name} County products`}
              title={`Original records of ${county.name} County, Tennessee`}
              description="Other Bedford County, TN products are also available from GSC Associates, including the original documents for the above record sets."
            />
            <Reveal delay={100}>
              <nav aria-label="Product categories" className="mt-10 flex flex-wrap gap-2">
                {county.groups.map((g) => (
                  <a
                    key={g.title}
                    href={`#${g.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
                  >
                    {g.title} <span className="text-slate-400">({g.products.length})</span>
                  </a>
                ))}
              </nav>
            </Reveal>
            <div className="mt-14 space-y-16">
              {county.groups.map((group) => (
                <div key={group.title} id={group.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-28">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900">{group.title}</h3>
                      {group.description && <p className="mt-2 text-base text-slate-600">{group.description}</p>}
                    </div>
                    {group.indexHref && (
                      <a href={group.indexHref} target="_blank" rel="noreferrer" className={btn.link}>
                        <ExternalLink className="h-4 w-4" />
                        Indices to {group.title}
                      </a>
                    )}
                  </div>
                  <div className="mt-6">
                    <ProductList products={group.products} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* License + navigation */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-100 bg-blue-50/50 p-8 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <BookOpenCheck className="mt-1 h-7 w-7 shrink-0 text-blue-700" />
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Before ordering</h2>
                  <p className="mt-1 text-base text-slate-600">You should review the license agreement.</p>
                </div>
              </div>
              <Link href="/historical-records/license" className={btn.blue}>
                License agreement
                <ArrowRight className={arrowMove} />
              </Link>
            </div>
          </Reveal>

          <nav aria-label="Other counties" className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link
              href={`/historical-records/${prev.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition-all hover:border-blue-300 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <ArrowLeft className="h-5 w-5 text-blue-700 transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Previous</p>
                <p className="font-semibold text-slate-900">{prev.name} County</p>
              </div>
            </Link>
            <Link
              href={`/historical-records/${next.slug}`}
              className="group flex items-center justify-end gap-4 rounded-2xl border border-slate-200 p-5 text-right transition-all hover:border-blue-300 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Next</p>
                <p className="font-semibold text-slate-900">{next.name} County</p>
              </div>
              <ArrowRight className="h-5 w-5 text-blue-700 transition-transform group-hover:translate-x-1" />
            </Link>
          </nav>
        </div>
      </section>

      <ContactCta
        eyebrow="Ordering"
        title={`Order the ${county.name} County records`}
        description="E-mail us with the catalog numbers of the items you would like, or send a check or money order to our Denver office."
      />
    </>
  );
}
