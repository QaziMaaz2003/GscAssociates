import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Archive,
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  FileCode2,
  FileInput,
  FileOutput,
  FileStack,
  Package,
  PenTool,
  Printer,
  ScanSearch,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Selected GSC Associates products: the Monitoring and Measurement System (MMS), software products for the Apple Macintosh, and OEM products.",
};

const macProducts = [
  { name: "GraphPorter", text: "Computer Graphics Metafile (CGM) generator", icon: FileOutput },
  { name: "MetaPICT", text: "Computer Graphics Metafile (CGM) interpreter", icon: FileInput },
  { name: "T-CALS", text: "MIL-STD 1840 document delivery solution", icon: FileStack },
  { name: "FAX2PICT", text: "Converts G3 and G4 fax files into PICT files", icon: Printer },
  { name: "PICT2FAX", text: "Converts PICT files into G3 and G4 fax files", icon: PenTool },
  { name: "G4 Validator", text: "Test tool for inspecting and validating G4 Fax files", icon: ScanSearch },
  {
    name: "CGM Validator",
    text: "Test tool for inspecting and validating Computer Graphics Metafiles (CGMs)",
    icon: BadgeCheck,
  },
];

const oemProducts = [
  { technology: "Computer Graphics Metafile (CGM) interpreter", licensees: ["Microsoft", "Apple Computer", "Symantec"] },
  { technology: "Computer Graphics Metafile (CGM) generator", licensees: ["Apple Computer"] },
  {
    technology: "Group 3 (T.4) and Group 4 (T.6) facsimile translators",
    licensees: ["Apple Computer", "Northrop Grumman"],
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        badge="Products"
        badgeIcon={Package}
        title={
          <>
            Selected GSC Associates{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Products</span>
          </>
        }
        description={
          <p>
            Software we have developed and sell, from the Monitoring and Measurement System (MMS) to products for the
            Apple Macintosh and OEM versions of our technology licensed by leading companies.
          </p>
        }
        actions={
          <>
            <a href="#mms" className={btn.amber}>
              View our products
              <ArrowRight className={arrowMove} />
            </a>
            <Link href="/historical-records" className={btn.outline}>
              Historical record products
            </Link>
          </>
        }
        image={{ src: photos.codeLaptop, alt: "Laptop displaying software source code" }}
        overlays={
          <HeroCard position="bottom-left">
            <p className="text-sm font-medium text-slate-500">Licensed by</p>
            <p className="mt-1 text-lg font-bold text-slate-900">Microsoft, Apple &amp; Symantec</p>
          </HeroCard>
        }
      />

      {/* MMS */}
      <section id="mms" className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative h-104 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 lg:h-128">
              <Image
                src={photos.dashboard}
                alt="Monitor showing real-time metrics and charts"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 right-6 max-w-64 rounded-2xl bg-blue-700 p-6 text-white shadow-xl">
              <p className="text-sm font-medium text-blue-100">Real-time</p>
              <p className="mt-2 text-base font-semibold leading-normal">Metrics on the effectiveness of collaborative work</p>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Featured product"
              title="MMS: Monitoring and Measurement System"
              description="MMS is a Monitoring and Measurement System for studying, evaluating, and exploiting communications traffic."
            />
            <Reveal delay={150}>
              <div className="mt-6 space-y-4 text-base leading-normal text-slate-600">
                <p>
                  One use of MMS is in evaluating the effectiveness of on-going collaboration, computing and displaying
                  various metrics in real time concerning the effectiveness of the collaborative work. MMS is also very
                  useful for analyzing and evaluating previously captured/intercepted communications traffic.
                </p>
                <p>
                  A paper and a presentation about MMS from the 10th International Command and Control Research and
                  Technology Symposium held in June 2005 in McLean, Virginia are available.
                </p>
                <p className="text-sm text-slate-500">
                  (The development of MMS was partially supported by DARPA under contract N66001-99-D-8622/0065.)
                </p>
              </div>
            </Reveal>
            <Reveal delay={250}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="http://www.dodccrp.org/events/10th_ICCRTS/CD/papers/102.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-700 hover:text-blue-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  Paper
                </a>
                <a
                  href="http://www.dodccrp.org/events/10th_ICCRTS/CD/presentations/102.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-700 hover:text-blue-700"
                >
                  <ExternalLink className="h-4 w-4" />
                  Presentation
                </a>
                <Link href="/contact" className={`${btn.blue} px-5 py-2.5 text-sm`}>
                  <Activity className="h-4 w-4" />
                  Contact us about licensing MMS
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Macintosh products */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Software for the Apple Macintosh"
            title="Graphics and document interchange tools"
            description="GSC Associates has developed and sells the following software products for the Apple Macintosh:"
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {macProducts.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 80}>
                <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{p.name}</h3>
                  <p className="mt-2 text-sm leading-normal text-slate-600">{p.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={240}>
              <Link
                href="/contact"
                className="group flex h-full flex-col justify-between rounded-2xl bg-slate-900 p-6 text-left transition-all duration-300 hover:-translate-y-1"
              >
                <FileCode2 className="h-7 w-7 text-amber-400" />
                <div>
                  <h3 className="mt-5 text-lg font-semibold text-white">Interested in a product?</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
                    Contact us
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OEM */}
      <section className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="OEM products"
            title="Our technology inside other companies' products"
            description="GSC Associates has adapted the technology in its commercial products into OEM versions. Some of our licensees are:"
          />
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {oemProducts.map((o, i) => (
              <Reveal key={o.technology} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/10">
                  <h3 className="text-lg font-semibold leading-snug text-white">{o.technology}</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {o.licensees.map((l) => (
                      <li key={l} className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-slate-900">
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Historical records teaser */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={photos.cardCatalog}
                  alt="Open drawer of an archive card catalog"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 text-left sm:p-12">
                <Archive className="h-8 w-8 text-blue-700" />
                <h2 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">Historical Record Products</h2>
                <p className="mt-4 text-base leading-normal text-slate-600">
                  GSC Associates publishes historical records on CD-ROM. This set of publications will be of interest to
                  historians, family history researchers, and genealogists.
                </p>
                <Link href="/historical-records" className={`${btn.blue} mt-8`}>
                  Browse historical records
                  <ArrowRight className={arrowMove} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
