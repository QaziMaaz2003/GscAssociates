import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, ExternalLink, FileSpreadsheet, Globe2, Layers, Network, Route, Share2 } from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Modelling, Simulation, and Analysis",
  description:
    "GSC Associates has developed a strong competency in Modelling, Simulation, and Analysis (MSA), especially in making MSA capabilities an integral feature of collaborative environments.",
};

const mdiApplications = ["Logistics", "Transportation", "Regional planning", "Environmental representation"];

const portalPoints = [
  {
    icon: Globe2,
    title: "Integrated geo-spatial visualization",
    text: "Web portals with integrated geo-spatial visualization, modelling, simulation, and analysis tools organized around a set of common data files based on a formal ontology.",
  },
  {
    icon: Share2,
    title: "A collaboratively defined ontology",
    text: "The formal ontology was defined collaboratively by stakeholders using a wikipedia interface for the problem domain, and is expressed in multiple formats including UML diagrams and Excel spreadsheets.",
  },
  {
    icon: FileSpreadsheet,
    title: "Interoperating tools",
    text: "MSA tools were integrated based on this ontology with their inputs and outputs connected through the use of Excel spreadsheets tied to the ontology, documenting object instances and their properties.",
  },
];

const standards = [
  { code: "ISO 18023", name: "Synthetic Environment Data Representation and Interchange Specification (SEDRIS)" },
  { code: "ISO 18025", name: "Environmental Data Coding Specification (EDCS)" },
  { code: "ISO 18026", name: "Spatial Reference Model (SRM)" },
];

const communities = [
  "US DoD",
  "International Hydrographic Organization (IHO)",
  "World Meteorological Organization (WMO)",
  "International Civil Aviation Organization (ICAO)",
  "OpenGIS Consortium (OGC)",
  "ISO TC 211 (Geographic Information - Geomatics)",
  "The SEDRIS Organization",
  "Simulation Interoperability Standard Organization (SISO)",
];

export default function ModelingSimulationAnalysisPage() {
  return (
    <>
      <PageHero
        badge="Capabilities"
        badgeIcon={Layers}
        title={
          <>
            Modelling, Simulation, and{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Analysis</span>
          </>
        }
        description={
          <p>
            Based on GSC Associates&apos; long-standing expertise in both computer science and mathematics, statistics and
            operations research, the company has developed a strong competency in Modelling, Simulation, and Analysis
            (MSA), and especially in making MSA capabilities an integral feature of{" "}
            <Link href="/collaboration" className="font-medium text-blue-700 underline decoration-blue-200 underline-offset-4 hover:decoration-blue-700">
              collaborative environments
            </Link>
            .
          </p>
        }
        actions={
          <>
            <a href="#mdi" className={btn.amber}>
              Explore our MSA work
              <ArrowRight className={arrowMove} />
            </a>
            <Link href="/contact" className={btn.outline}>
              Discuss your project
            </Link>
          </>
        }
        image={{ src: photos.earthNight, alt: "Satellite view of Earth at night showing networks of city lights" }}
        overlays={
          <HeroCard position="top-right" tone="dark">
            <p className="text-sm font-medium text-amber-400">Standards editors</p>
            <p className="mt-1 text-lg font-bold">ISO 18025 &amp; 18026</p>
          </HeroCard>
        }
      />

      {/* MDI */}
      <section id="mdi" className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="MDI framework"
              title="Modelling, Simulation, and Analysis Definition and Integration"
              description="We have developed a set of technologies and a framework that we call Modelling, Simulation, and Analysis Definition and Integration (MDI). This framework is based on widely used business tools including standard Microsoft Excel and SharePoint 2007."
            />
            <Reveal delay={150}>
              <p className="mt-6 text-base leading-normal text-slate-600">
                We have applied MDI to opportunities in logistics, transportation, regional planning, and environmental
                representation where it integrates such tools as time-domain based discrete event simulation and
                transportation optimization including Least Cost Path Optimization.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {mdiApplications.map((a) => (
                  <li
                    key={a}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <Route className="h-4 w-4 shrink-0 text-blue-700" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={150} className="relative">
            <div className="relative h-104 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 lg:h-128">
              <Image
                src={photos.dashboard}
                alt="Analytics dashboard with charts on a monitor"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 right-6 max-w-64 rounded-2xl bg-blue-700 p-6 text-white shadow-xl">
              <p className="text-sm font-medium text-blue-100">Built on familiar tools</p>
              <p className="mt-2 text-base font-semibold leading-normal">Microsoft Excel and SharePoint 2007</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SM21 */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Strategic Mobility 21"
            title="Web portals based on our MDI technology"
            description="As part of the Strategic Mobility 21 research program conducted for the Office of Naval Research, in 2007 we conceptualized, designed, and developed a set of web portal interfaces based on our MDI technology."
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {portalPoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-blue-700 to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                    <p.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold leading-[1.2] text-slate-900">{p.title}</h3>
                  <p className="mt-3 text-base leading-normal text-slate-600">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 rounded-3xl border border-blue-100 bg-white p-8 text-left">
              <p className="text-base leading-normal text-slate-700">
                One significance of this new technology is that it allows a group of experts to collaborate in defining
                the important characteristics of a domain (the formal ontology) as well as in making models,
                simulations, and analysis tools in that domain interoperate.
              </p>
              <a
                href="http://www.dodccrp.org/events/12th_ICCRTS/CD/html/papers/067.pdf"
                target="_blank"
                rel="noreferrer"
                className={`${btn.link} mt-5`}
              >
                <ExternalLink className="h-4 w-4" />
                Read the 12th ICCRTS paper: Collaboration in Regional Civilian and Military Transportation Planning
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Standards */}
      <section className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="Environmental representation"
              title="International Standards for modeling and simulation"
              description="For over seven years, we conducted research and development in environmental representation and geographic information technology to support the development of a series of International Standards for modeling and simulation."
            />
            <Reveal delay={150}>
              <p className="mt-6 text-base leading-normal text-slate-300">
                The goal of this research was to support military modeling and simulation efforts with improved
                representation and interchange technologies that were internationally accepted as well as to encourage
                the use of these technologies in applications such as entertainment.
              </p>
            </Reveal>
            <div className="mt-10 space-y-4">
              {standards.map((s, i) => (
                <Reveal key={s.code} delay={i * 100}>
                  <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 p-5">
                    <span className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-sm font-bold text-slate-900">
                      {s.code}
                    </span>
                    <p className="text-sm font-medium leading-normal text-white">{s.name}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
                <Boxes className="h-8 w-8 text-amber-400" />
                <h3 className="mt-5 text-xl font-semibold text-white">Editors of two International Standards</h3>
                <p className="mt-3 text-base leading-normal text-slate-300">
                  GSC Associates&apos; experts served as editors of two International Standards: the Environmental Data
                  Coding Specification (EDCS - ISO 18025) and the Spatial Reference Model (SRM - ISO 18026). We
                  participated in the ISO Joint Steering Group on Spatial Standards and Related Interoperability and
                  conducted liaison with many standards organizations worldwide. We were key contributors to data
                  representation model and transmittal format standards for spatial information interchange.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
                <Network className="h-8 w-8 text-amber-400" />
                <h3 className="mt-5 text-xl font-semibold text-white">A cohesive framework</h3>
                <p className="mt-3 text-base leading-normal text-slate-300">
                  We conducted research and development in spatial information processing and integrated concepts from a
                  diverse set of information communities into a cohesive framework:
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {communities.map((c) => (
                    <li key={c} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Related capability</p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Research and Development in Collaboration</h2>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/collaboration" className={btn.blue}>
              Explore collaboration
              <ArrowRight className={arrowMove} />
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
