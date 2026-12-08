import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const contactItems = [
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "E-mail", value: site.email, href: site.emailHref },
  { icon: MapPin, label: "Office", value: `${site.street}, ${site.city}` },
];

/** Dark contact band placed at the bottom of each page. */
export function ContactCta({
  eyebrow = "Start a conversation",
  title = "E-mail us to discuss your project",
  description = "For more information, select one of the links on this website or e-mail us to discuss your project.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-slate-900 via-slate-900 to-blue-950 py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
        <div>
          <SectionHeading tone="dark" eyebrow={eyebrow} title={title} description={description} />
          <Reveal delay={200}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className={btn.amber}>
                Contact us
                <ArrowRight className={arrowMove} />
              </Link>
              <a href={site.brochure} target="_blank" rel="noreferrer" className={btn.outlineDark}>
                Download our brochure
              </a>
            </div>
          </Reveal>
        </div>
        <div className="space-y-4">
          {contactItems.map((item, i) => (
            <Reveal key={item.label} delay={i * 100}>
              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-900">
                  <item.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-400">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block break-words text-base font-semibold text-white transition-colors hover:text-amber-400"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-base font-semibold text-white">{item.value}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
