import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { site } from "@/lib/site";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const records = [
  { label: "Tennessee County Records", href: "/#county-records" },
  { label: "Bedford County Original Records", href: "/historical-records/bedford" },
  { label: "Copies by E-mail", href: "/#other-records" },
  { label: "Ordering & Shipping", href: "/#ordering" },
  { label: "License Agreement", href: "/historical-records/license" },
  { label: "Your Cart", href: "/cart" },
];

const company = [
  { label: "Systems Engineering & Consulting", href: "/systems-engineering" },
  { label: "Collaboration", href: "/collaboration" },
  { label: "Modeling, Simulation & Analysis", href: "/modeling-simulation-analysis" },
  { label: "Digital Libraries", href: "/digital-libraries" },
  { label: "Clients", href: "/clients" },
  { label: "Publications", href: "/publications" },
  { label: "Software Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

const resources = [
  { label: "Company brochure (PDF)", href: site.brochure },
  { label: "Capabilities briefing (PPT)", href: site.capabilitiesBriefing },
];

const headingClass = "text-sm font-semibold uppercase tracking-[0.15em] text-white";
const linkClass = "text-sm transition-colors hover:text-amber-400";

export async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:px-8">
        <div className="text-left">
          <Link href="/" className="inline-flex rounded-2xl bg-white px-4 py-3" aria-label="GSC Associates home">
            <Image src="/images/gsc-logo.png" alt="GSC Associates" width={516} height={193} className="h-12 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-normal text-slate-400">
            A Service Disabled Veteran Owned Small Business (SDVOSB) that specializes in innovation in systems
            engineering and in research and development.
          </p>
        </div>

        <div className="text-left">
          <h3 className={headingClass}>Historical Records</h3>
          <ul className="mt-5 space-y-3">
            {records.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-left">
          <h3 className={headingClass}>Our Company</h3>
          <ul className="mt-5 space-y-3">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className={`${headingClass} mt-8`}>Resources</h3>
          <ul className="mt-5 space-y-3">
            {resources.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-left">
          <h3 className={headingClass}>Contact</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>GSC Associates</li>
            <li>{site.street}</li>
            <li>{site.city}</li>
            <li>
              <a href={site.phoneHref} className={linkClass}>
                {site.phone} (phone)
              </a>
            </li>
            <li>
              <a href={site.emailHref} className={linkClass}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-6 text-sm text-slate-500 sm:flex-row sm:items-center lg:px-8">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-medium text-slate-300 transition-colors hover:text-amber-400"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
