import type { Metadata } from "next";
import { Download, Mail, MapPin, Phone, Presentation } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact GSC Associates in Denver, Colorado to discuss your project.",
};

const contactItems = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "E-mail", value: site.email, href: site.emailHref },
  { icon: MapPin, label: "Office", value: `${site.street}, ${site.city}` },
];

export default function ContactPage() {
  return (
    <section
      id="top"
      className="hero-screen relative flex items-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-900 to-blue-950 pb-12 pt-24 lg:pb-8"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
        <div className="text-left">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">Contact GSC Associates</p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              E-mail us to discuss your project
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-normal text-slate-300">
              For more information about our services, products, or historical records, call or e-mail us, or send a
              message using the form.
            </p>
          </Reveal>
          <div className="mt-8 space-y-3">
            {contactItems.map((item, i) => (
              <Reveal key={item.label} delay={100 + i * 100}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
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
          <Reveal delay={450}>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a
                href={site.brochure}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-amber-400"
              >
                <Download className="h-4 w-4" />
                Company brochure (PDF)
              </a>
              <a href={site.capabilitiesBriefing} download className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-amber-400">
                <Presentation className="h-4 w-4" />
                Capabilities briefing (PPT)
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="rounded-3xl bg-white p-7 shadow-2xl shadow-black/30 sm:p-9">
            <h2 className="text-2xl font-semibold text-slate-900">Send us a message</h2>
            <p className="mt-2 text-sm text-slate-600">Fields marked * are required.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
