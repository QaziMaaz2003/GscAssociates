import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Building2,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Library,
  Lightbulb,
  MapPin,
  MessageSquareText,
  Network,
  Package,
  Phone,
  Presentation,
  ShieldCheck,
  Star,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { photos, site } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Systems Engineering & Consulting",
  description: site.description,
};

const stats = [
  { value: "Ph.D.", label: "Most of our staff hold Ph.D.s", icon: GraduationCap },
  { value: "20+", label: "Years of professional experience each", icon: Award },
  { value: "Officers", label: "Former officers in one of the US military services", icon: Star },
  { value: "SDVOSB", label: "Service Disabled Veteran Owned Small Business", icon: ShieldCheck },
];

const clientNames = [
  "Joint Munitions Command",
  "Office of Naval Research",
  "Joint Forces Command",
  "US Department of Defense",
  "Jet Propulsion Laboratory",
  "Intel Corporation",
  "Hughes Space and Communications Group",
  "TRW Defense and Space Systems Group",
  "Defense Information System Agency",
  "National Imagery and Mapping Agency",
  "National Institute of Standards and Technology",
  "Naval Air Systems Command",
  "Naval Ocean Systems Center",
  "Honeywell Information Systems",
];

const team = [
  { icon: GraduationCap, title: "Doctoral-level staff", text: "Most of our staff hold Ph.D.s." },
  { icon: Award, title: "Decades of experience", text: "Our staff have over 20 years of professional experience each." },
  { icon: Users, title: "Former military officers", text: "Our staff are former officers in one of the US military services." },
  {
    icon: MessageSquareText,
    title: "Clear communicators",
    text: "All have excellent written and oral communication skills.",
  },
];

const differentiators = [
  {
    icon: Lightbulb,
    title: "Originality",
    text: "The originality we show in developing innovative, new solutions to difficult problems.",
  },
  {
    icon: Network,
    title: "A systems approach",
    text: "The systems approach that we take to everything that we do, considering options and drawing on multiple engineering and scientific disciplines in conducting trade studies to select the best approaches.",
  },
  {
    icon: Zap,
    title: "Speed of execution",
    text: "Our speed of execution, resulting in lower cost, especially in rapidly prototyping new ideas to prove concepts.",
  },
  {
    icon: Brain,
    title: "Intellectual rigor",
    text: "The intellectual rigor and depth of our creative thinking.",
  },
  {
    icon: Target,
    title: "Understanding your challenges",
    text: "The depth to which we understand our customer's challenges and the quality and clarity of our work to state, refine, and clarify the dimensions of the problems to arrive at best value solutions.",
  },
];

const explore = [
  {
    icon: Users,
    title: "Collaboration",
    text: "Effective human-computer interfaces and computer supported collaborative work (CSCW).",
    href: "/collaboration",
  },
  {
    icon: Layers,
    title: "Modeling, Simulation, and Analysis",
    text: "Making MSA capabilities an integral feature of collaborative environments.",
    href: "/modeling-simulation-analysis",
  },
  {
    icon: Library,
    title: "Digital Libraries",
    text: "On-line digital libraries based on material previously published in other formats.",
    href: "/digital-libraries",
  },
  {
    icon: Building2,
    title: "Clients",
    text: "Long-term relationships with our customers, spanning a series of contracts over many years.",
    href: "/clients",
  },
  {
    icon: BookOpen,
    title: "Publications",
    text: "Selected standards, papers, presentations and courses by our staff members.",
    href: "/publications",
  },
  {
    icon: Package,
    title: "Products",
    text: "The Monitoring and Measurement System (MMS), Macintosh software and OEM products.",
    href: "/products",
  },
  {
    icon: Archive,
    title: "Historical Record Products",
    text: "Tennessee county records on CD-ROM for historians and genealogists.",
    href: "/",
  },
  {
    icon: Presentation,
    title: "Capabilities Briefing",
    text: "Download our capabilities briefing presentation.",
    href: site.capabilitiesBriefing,
    download: true,
  },
];

export default function SystemsEngineeringPage() {
  return (
    <>
      <PageHero
        badge="Service Disabled Veteran Owned Small Business"
        badgeIcon={ShieldCheck}
        title={
          <>
            Innovation in systems engineering and{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
              research and development
            </span>
          </>
        }
        description={
          <p>
            Welcome to the website of GSC Associates, a Service Disabled Veteran Owned Small Business (SDVOSB) that
            specializes in innovation in systems engineering and in research and development.
          </p>
        }
        actions={
          <>
            <Link href="/contact" className={btn.amber}>
              Discuss your project
              <ArrowRight className={arrowMove} />
            </Link>
            <a href={site.brochure} target="_blank" rel="noreferrer" className={btn.outline}>
              <Download className="h-5 w-5" />
              Company brochure (PDF)
            </a>
          </>
        }
        meta={
          <>
            <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium text-slate-800 hover:text-blue-700">
              <Phone className="h-4 w-4 text-blue-700" />
              {site.phone}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-700" />
              Denver, Colorado
            </span>
          </>
        }
        image={{ src: photos.engineerLab, alt: "Engineer working with laboratory equipment and a laptop" }}
        overlays={
          <>
            <HeroCard position="bottom-left">
              <p className="text-3xl font-bold text-slate-900">Ph.D.</p>
              <p className="mt-1 text-sm text-slate-600">Most of our staff hold doctorates</p>
            </HeroCard>
            <HeroCard position="top-right" tone="dark">
              <p className="text-sm font-medium text-amber-400">Experience</p>
              <p className="mt-1 text-lg font-bold">20+ years each</p>
            </HeroCard>
          </>
        }
      />

      {/* Stats + client marquee */}
      <section className="relative border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-slate-50/60 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-900/5 sm:p-6">
                  <s.icon className="h-6 w-6 text-blue-700 transition-transform duration-300 group-hover:scale-110" />
                  <p className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">{s.value}</p>
                  <p className="mt-2 text-sm leading-normal text-slate-600">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="overflow-hidden border-t border-slate-200 bg-slate-900 py-5" aria-label="Selected clients">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
            {[...clientNames, ...clientNames].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="inline-flex items-center gap-10 text-sm font-medium text-slate-200"
                aria-hidden={i >= clientNames.length}
              >
                {name}
                <Target className="h-3.5 w-3.5 text-amber-400" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative h-104 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 lg:h-128">
              <Image
                src={photos.teamMeeting}
                alt="Colleagues working together around a table"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 right-6 max-w-64 rounded-2xl bg-blue-700 p-6 text-white shadow-xl">
              <p className="text-sm font-medium text-blue-100">What we provide</p>
              <p className="mt-2 text-base font-semibold leading-normal">
                Systems Engineering and Development services as well as Management Consulting.
              </p>
            </div>
          </Reveal>

          <div className="order-1 text-left lg:order-2">
            <SectionHeading
              eyebrow="About GSC Associates"
              title="Systems engineering, development, and management consulting"
              description="We provide Systems Engineering and Development services as well as Management Consulting for our clients. We also publish a series of historical records on CD-ROM."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {team.map((t, i) => (
                <Reveal key={t.title} delay={i * 100}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:border-blue-200 hover:bg-slate-50 hover:shadow-lg hover:shadow-slate-900/5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                      <t.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{t.title}</h3>
                      <p className="mt-1 text-sm leading-normal text-slate-600">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={400}>
              <Link href="/" className={`${btn.link} mt-8 text-base`}>
                See our historical records on CD-ROM
                <ArrowRight className={arrowMove} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why GSC Associates"
            title="We are distinguished from our competitors by"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 120}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-blue-700 to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                      <d.icon className="h-7 w-7" />
                    </span>
                    <span className="text-4xl font-bold text-slate-100 transition-colors group-hover:text-blue-100">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-[1.2] text-slate-900">{d.title}</h3>
                  <p className="mt-3 text-base leading-normal text-slate-600">{d.text}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={240}>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-slate-900 p-8 text-left">
                <div>
                  <FileText className="h-8 w-8 text-amber-400" />
                  <h3 className="mt-6 text-xl font-semibold text-white">Learn more about GSC Associates</h3>
                  <p className="mt-3 text-base leading-normal text-slate-300">
                    Our company brochure in PDF format is available on this website.
                  </p>
                </div>
                <a href={site.brochure} target="_blank" rel="noreferrer" className={`${btn.amber} mt-8 w-fit px-6 py-3 text-sm`}>
                  <Download className="h-4 w-4" />
                  Download the brochure
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore"
            title="Learn more about our work"
            description="For more information, select one of the links below or e-mail us to discuss your project."
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e, i) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <e.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{e.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-normal text-slate-600">{e.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                    {e.download ? "Download" : "Learn more"}
                    {e.download ? (
                      <Download className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    )}
                  </span>
                </>
              );
              const cardClass =
                "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5";
              return (
                <Reveal key={e.title} delay={(i % 4) * 80}>
                  {e.download ? (
                    <a href={e.href} download className={cardClass}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={e.href} className={cardClass}>
                      {inner}
                    </Link>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products highlight */}
      <section className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="Products"
            title="Software and historical record products"
            description="Beyond our engineering and consulting services, GSC Associates develops software products and publishes historical records on CD-ROM."
          />
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <Link
                href="/"
                className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/40"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={photos.cardCatalog}
                    alt="Open drawer of an archive card catalog"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent" />
                  <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-slate-900 shadow-lg">
                    <Archive className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-8 text-left">
                  <h3 className="text-2xl font-semibold text-white">Historical Record Products</h3>
                  <p className="mt-3 text-base leading-normal text-slate-300">
                    Records previously available to researchers only on microfilm, now available at low cost to anyone
                    with a computer equipped with a CD-ROM reader.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
                    Browse Tennessee county records
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={150}>
              <Link
                href="/products"
                className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition-all duration-500 hover:-translate-y-1 hover:border-amber-400/40"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={photos.codeLaptop}
                    alt="Laptop displaying software source code"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent" />
                  <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400 text-slate-900 shadow-lg">
                    <Package className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-8 text-left">
                  <h3 className="text-2xl font-semibold text-white">Software Products</h3>
                  <p className="mt-3 text-base leading-normal text-slate-300">
                    The Monitoring and Measurement System (MMS), software products for the Apple Macintosh, and OEM
                    versions licensed by Microsoft, Apple Computer, Symantec, and Northrop Grumman.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-400">
                    View our products
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
