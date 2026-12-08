import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CircuitBoard,
  ExternalLink,
  Factory,
  Map as MapIcon,
  Radar,
  Ship,
  Users,
  Waypoints,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Research and Development in Collaboration",
  description:
    "GSC Associates develops effective human-computer interfaces and collaborative interfaces, and analyzes the effectiveness of computer supported collaborative work (CSCW).",
};

const challengingAreas = [
  { icon: CircuitBoard, text: "Conceptual design of complex systems including military aircraft and electronic circuits" },
  { icon: Radar, text: "The acquisition of new SIGINT targets for collection" },
  { icon: Waypoints, text: "Mission planning and mission management in intelligence collection systems" },
  { icon: Factory, text: '"Fly the business" interfaces for senior managers in manufacturing operations' },
];

const portalFeatures = [
  {
    icon: Ship,
    title: "Collaborative interface",
    text: "Allows military transportation planners and ship stow planners to cooperate in optimizing the transportation of unit equipment to ports and the loading of that equipment on board ships.",
  },
  {
    icon: BarChart3,
    title: "Logistics common operating picture",
    text: "Analyzes information for many different sources including EDI messages, RFID tag reads, and rail tracking data to present actionable information to the operators of coastal and inland ports.",
  },
  {
    icon: MapIcon,
    title: "Regional planning interface",
    text: "Includes a wikipedia and database of regional logistics and transportation information, geo-spatial visualizations, and modelling, simulation, and analysis tools organized around a set of common data files based on a formal ontology.",
  },
];

export default function CollaborationPage() {
  return (
    <>
      <PageHero
        badge="Capabilities"
        badgeIcon={Users}
        title={
          <>
            Research and Development in{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Collaboration</span>
          </>
        }
        description={
          <p>
            Throughout the company&apos;s history, one speciality of GSC Associates has been the development of effective
            human-computer interfaces. Such interfaces combine the perceptual and cognitive abilities of humans optimally
            with the capabilities of computer processing.
          </p>
        }
        actions={
          <>
            <a href="#projects" className={btn.amber}>
              See our recent work
              <ArrowRight className={arrowMove} />
            </a>
            <Link href="/contact" className={btn.outline}>
              Discuss your project
            </Link>
          </>
        }
        image={{ src: photos.laptopsTable, alt: "Team collaborating with laptops around a shared table" }}
        overlays={
          <HeroCard position="bottom-left">
            <p className="text-3xl font-bold text-slate-900">CSCW</p>
            <p className="mt-1 text-sm text-slate-600">Computer supported collaborative work</p>
          </HeroCard>
        }
      />

      {/* Challenging areas */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Human-computer interfaces"
            title="Important and challenging areas"
            description="Many of the human-computer interfaces we have developed have been in important and challenging areas including:"
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {challengingAreas.map((a, i) => (
              <Reveal key={a.text} delay={i * 90}>
                <div className="group h-full rounded-2xl border border-slate-200 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5">
                  <a.icon className="h-7 w-7 text-blue-700 transition-transform duration-300 group-hover:scale-110" />
                  <p className="mt-5 text-base font-medium leading-normal text-slate-800">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CSCW today */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              eyebrow="Collaborative work today"
              title="A significant technology base in collaborative interfaces"
            />
            <Reveal delay={150}>
              <div className="mt-6 space-y-5 text-lg leading-normal text-slate-600">
                <p>
                  Today, these complex human-computer interfaces typically involve a major element of computer supported
                  collaborative work (CSCW) among multiple individuals and organizations.
                </p>
                <p>
                  GSC Associates has gained considerable experience in the development of collaborative interfaces and the
                  analysis of the effectiveness of such interfaces and has developed a significant technology base in this
                  area. The areas in which we have been working in the recent past and are continuing to work include some
                  of the most challenging areas of collaborative work today.
                </p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={150} className="relative">
            <div className="relative h-104 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 lg:h-128">
              <Image
                src={photos.stickyNotes}
                alt="Team planning together with sticky notes on a wall"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading tone="dark" eyebrow="Selected work" title="Collaboration programs we have delivered" />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
                <p className="text-sm font-semibold text-amber-400">2004 · DARPA Integrated Battle Command</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Coalition Collaboration Aid (CCA)</h3>
                <p className="mt-4 text-base leading-normal text-slate-300">
                  As part of the Rolling Start for DARPA&apos;s Integrated Battle Command program in 2004, we designed and
                  developed the Coalition Collaboration Aid (CCA) system to support operations planning at a Joint Forces
                  headquarters. CCA analyzed the progress of collaborative interchanges in real-time using a variety of
                  measures of effectiveness based both on message externals and internals (linguistic content) and
                  alerted leaders to groups whose members were not interacting effectively.
                </p>
                <p className="mt-4 text-base leading-normal text-slate-300">
                  We participated in a demonstration of this technology at USJFCOM in November 2004 and presented a paper
                  about this work at the 10th International Command and Control Research and Technology Symposium
                  (ICCRTS).
                </p>
                <a
                  href="http://www.dodccrp.org/events/10th_ICCRTS/CD/papers/102.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-start gap-2 pt-8 text-sm font-semibold text-amber-400 hover:text-amber-300"
                >
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />
                  A Measurement and Monitoring System for Tracking and Visualizing Collaboration Metrics in Real-time and
                  for Later Analysis
                </a>
              </article>
            </Reveal>

            <Reveal delay={150}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
                <p className="text-sm font-semibold text-amber-400">2007 · Office of Naval Research</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Strategic Mobility 21 web portals</h3>
                <p className="mt-4 text-base leading-normal text-slate-300">
                  As part of the Strategic Mobility 21 research program conducted for the Office of Naval Research, in
                  2007 we conceptualized, designed, and developed a set of web portal interfaces. We implemented these
                  interfaces using SharePoint 2007 along with standard Microsoft Office file formats such as Excel. The
                  web portal provides a collection of web based interfaces for human users and operators of a
                  transportation and logistics management system for Southern California.
                </p>
                <a
                  href="http://www.dodccrp.org/events/12th_ICCRTS/CD/html/papers/067.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex items-start gap-2 pt-8 text-sm font-semibold text-amber-400 hover:text-amber-300"
                >
                  <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />
                  Collaboration in Regional Civilian and Military Transportation Planning (12th ICCRTS)
                </a>
              </article>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <h3 className="mt-16 text-lg font-semibold text-white">The Strategic Mobility 21 portal functionality includes:</h3>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {portalFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/10">
                  <f.icon className="h-7 w-7 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
                  <h4 className="mt-5 text-lg font-semibold text-white">{f.title}</h4>
                  <p className="mt-2 text-sm leading-normal text-slate-300">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-white py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Related capability</p>
            <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Modeling, Simulation, and Analysis</h2>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/modeling-simulation-analysis" className={btn.blue}>
              Explore MSA
              <ArrowRight className={arrowMove} />
            </Link>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
