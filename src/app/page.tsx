import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  BookOpenCheck,
  Disc3,
  ExternalLink,
  FileSearch,
  Mail,
  MapPin,
  MousePointerClick,
  Package,
  ScrollText,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { ProductList } from "@/components/ProductList";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  counties,
  countyCdLabel,
  emailServices,
  formatPrice,
  legacyLinks,
  surveyServices,
} from "@/lib/records";
import { formatCents } from "@/lib/order";
import { maxShippableCds, shippingCarrier, shippingTable } from "@/lib/shipping";
import { photos, site } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: { absolute: "GSC Associates | Historical Record Products on CD-ROM" },
  description:
    "GSC Associates publishes historical records on CD-ROM. Tennessee county records previously available only on microfilm, for historians, family history researchers, and genealogists.",
};

const lowestPrice = Math.min(...counties.map((c) => c.price));
const half = Math.ceil(shippingTable.length / 2);

export default function HomePage() {
  return (
    <>
      <PageHero
        badge="Historical Record Products"
        badgeIcon={Archive}
        title={
          <>
            GSC Associates{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
              Historical Record Products
            </span>
          </>
        }
        description={
          <p>
            GSC Associates publishes historical records on CD-ROM. These records were previously available to researchers
            only on microfilm but are now available at low cost to anyone with a computer equipped with a CD-ROM reader.
            This set of publications will be of interest to historians, family history researchers, and genealogists.
          </p>
        }
        actions={
          <>
            <a href="#county-records" className={btn.amber}>
              Browse county records
              <ArrowRight className={arrowMove} />
            </a>
            <a href="#ordering" className={btn.outline}>
              How to order
            </a>
          </>
        }
        image={{ src: photos.pagesWall, alt: "Wall covered with pages from old books" }}
        overlays={
          <>
            <HeroCard position="bottom-left">
              <p className="text-3xl font-bold text-slate-900">{counties.length} counties</p>
              <p className="mt-1 text-sm text-slate-600">Tennessee county records on CD-ROM</p>
            </HeroCard>
            <HeroCard position="top-right" tone="dark">
              <p className="text-sm font-medium text-amber-400">CD-ROM sets from</p>
              <p className="mt-1 text-lg font-bold">{formatPrice(lowestPrice)}</p>
            </HeroCard>
          </>
        }
      />

      {/* Indexes note */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Reveal className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <FileSearch className="h-6 w-6" />
            </span>
            <p className="max-w-3xl text-base leading-normal text-slate-600">
              <span className="font-semibold text-slate-900">Indexes to most products are available on-line</span> to help
              potential purchasers evaluate whether a given publication contains entries of interest and to aid in
              ordering copies of individual records.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <a href={legacyLinks.indexes} target="_blank" rel="noreferrer" className={`${btn.outline} px-5 py-3 text-sm`}>
              <ExternalLink className="h-4 w-4" />
              View the indexes
            </a>
          </Reveal>
        </div>
      </section>

      {/* County records */}
      <section id="county-records" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Tennessee County Records"
            title="Records transcribed and indexed by the WPA"
            description="County records transcribed and indexed by the Works Progress Administration (WPA) in the 1930s, prepared from microfilm published by the Tennessee State Library and Archives (TSLA)."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {counties.map((county, i) => (
              <Reveal key={county.slug} delay={(i % 4) * 80}>
                <Link
                  href={`/historical-records/${county.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-left transition-all duration-500 hover:-translate-y-1 hover:border-blue-200 hover:shadow-2xl hover:shadow-slate-900/10"
                >
                  <div className="relative h-36 overflow-hidden border-b border-slate-100 bg-white">
                    <Image
                      src={county.image}
                      alt={`${county.name} County, Tennessee records CD-ROM`}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-700">{county.catalog}</p>
                    <h3 className="mt-2 text-xl font-semibold text-slate-900">{county.name} County</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                      <Disc3 className="h-4 w-4 text-slate-400" />
                      {countyCdLabel(county)}
                    </p>
                    {county.groups && (
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-600">
                        <Package className="h-4 w-4 text-slate-400" />
                        Plus 30 original-record CDs
                      </p>
                    )}
                    <div className="mt-auto flex items-end justify-between pt-6">
                      <p className="text-2xl font-bold text-slate-900">{formatPrice(county.price)}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                        Details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other records */}
      <section id="other-records" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading eyebrow="Other Tennessee records" title="Copies of individual records by e&#8209;mail" />

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <Mail className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Tennessee County Records</h3>
                    <p className="mt-2 text-base leading-normal text-slate-600">
                      Copies of individual records from the above Tennessee County Records are available by e-mail.
                    </p>
                  </div>
                </div>
              </Reveal>
              <div className="mt-8">
                <ProductList products={emailServices} />
              </div>
              <Reveal delay={150}>
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm leading-normal text-slate-600">
                  <p className="font-semibold text-slate-900">When ordering, please include:</p>
                  <ul className="mt-2 space-y-1">
                    <li>
                      <span className="font-medium text-slate-800">County:</span> Lincoln
                    </li>
                    <li>
                      <span className="font-medium text-slate-800">Record title:</span> Minute Docket Book, Volume 1,
                      1811-1812
                    </li>
                    <li>
                      <span className="font-medium text-slate-800">Name and page number:</span> Joseph Abel, page 44
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white">
                    <ScrollText className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Surveys of the Second Surveyor&apos;s District of Tennessee
                    </h3>
                    <p className="mt-2 text-base leading-normal text-slate-600">
                      Copies of Surveys of the Second Surveyor&apos;s District of Tennessee are also available by e-mail.
                    </p>
                    <a
                      href={legacyLinks.secondDistrictIntro}
                      target="_blank"
                      rel="noreferrer"
                      className={`${btn.link} mt-3`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Introduction to using the records of the Second Surveyor&apos;s District in research
                    </a>
                  </div>
                </div>
              </Reveal>
              <div className="mt-8">
                <ProductList products={surveyServices} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ordering */}
      <section id="ordering" className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="Ordering record products"
              title="How to order"
              description='Click "Buy now" next to a CD-ROM product to pay securely by card, or use "Add to cart" to order several products together. Postage is added automatically from the number of CDs in your order.'
            />
            <div className="mt-10 space-y-4">
              <Reveal>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                    <MousePointerClick className="h-5 w-5" />
                  </span>
                  <div className="text-base leading-normal text-slate-300">
                    <p className="font-semibold text-white">Order online</p>
                    <p className="mt-1">
                      Pay by card through Stripe. Copies of individual records and searches are delivered by e-mail, so
                      use the &quot;Order by e-mail&quot; button for those.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={50}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="text-base leading-normal text-slate-300">
                    <p className="font-semibold text-white">Order by mail</p>
                    <p className="mt-1">
                      To order by mail, send a check or money order for the purchase amount plus shipping to the Denver
                      office address: GSC Associates, {site.street}, {site.city}.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                    <Truck className="h-5 w-5" />
                  </span>
                  <div className="text-base leading-normal text-slate-300">
                    <p className="font-semibold text-white">Shipping</p>
                    <p className="mt-1">
                      All orders are shipped by the {shippingCarrier}, normally within 1 business day of receipt. Virginia
                      residents add 5% state sales tax.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                    <BookOpenCheck className="h-5 w-5" />
                  </span>
                  <div className="text-base leading-normal text-slate-300">
                    <p className="font-semibold text-white">License agreement</p>
                    <p className="mt-1">Before ordering, you should review the license agreement.</p>
                    <Link
                      href="/historical-records/license"
                      className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300"
                    >
                      Read the license agreement
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={150}>
            <div id="shipping" className="rounded-3xl bg-white p-8 shadow-2xl shadow-black/30 sm:p-10">
              <h3 className="text-xl font-semibold text-slate-900">Shipping costs</h3>
              <p className="mt-2 text-sm leading-normal text-slate-600">
                Postage is based on the total number of CDs in your order (NOT products) and is added automatically
                when you order online. If you order by mail, include this amount in your check. For example, the Coffee
                County WPA Records (2 CDs) and the Franklin County WPA Records (4 CDs) make a total of 6 CDs. Online
                orders can include up to {maxShippableCds} CDs; e-mail us for larger orders.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        CDs ordered
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">
                        Shipping
                      </th>
                      <th scope="col" className="border-l border-slate-200 px-4 py-3 font-semibold">
                        CDs ordered
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-semibold">
                        Shipping
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {shippingTable.slice(0, half).map(([cds, cents], i) => {
                      const second = shippingTable[i + half];
                      return (
                        <tr key={cds}>
                          <td className="px-4 py-2.5 text-slate-700">{cds}</td>
                          <td className="px-4 py-2.5 text-right font-semibold text-slate-900">{formatCents(cents)}</td>
                          <td className="border-l border-slate-200 px-4 py-2.5 text-slate-700">{second?.[0]}</td>
                          <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                            {second && formatCents(second[1])}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Company band, deliberately far down the page */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <Reveal className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-slate-900">About GSC Associates</h2>
              <p className="mt-2 max-w-2xl text-base leading-normal text-slate-600">
                GSC Associates is a Service Disabled Veteran Owned Small Business (SDVOSB) that specializes in
                innovation in systems engineering and in research and development.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/systems-engineering" className={`${btn.outline} px-6 py-3 text-sm`}>
              Systems engineering &amp; consulting
              <ArrowRight className={arrowMove} />
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactCta
        eyebrow="Questions about a record?"
        title="E-mail us about historical record products"
        description="Contact us with any questions about our historical record products or about ordering copies of individual records."
      />
    </>
  );
}
