import type { Metadata } from "next";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RichText, type Segment } from "@/components/RichText";
import { SectionHeading } from "@/components/SectionHeading";
import clientsData from "@/content/clients.json";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "A partial list of the clients of GSC Associates. In most cases we have had long-term relationships with our customers, receiving a series of contracts spanning many years.",
};

type Block = { type: "p"; segments: Segment[] } | { type: "list"; items: Segment[][] };
type Client = { name: string; blocks: Block[] };

const clients = clientsData.clients as Client[];
const intro = clientsData.intro[0];

const clientId = (name: string, i: number) =>
  `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${i}`;

export default function ClientsPage() {
  return (
    <>
      <PageHero
        badge="Our clients"
        badgeIcon={Building2}
        title={
          <>
            Some Clients of{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">GSC Associates</span>
          </>
        }
        description={<p>{intro}</p>}
        actions={
          <>
            <a href="#client-list" className={btn.amber}>
              View our clients
              <ArrowRight className={arrowMove} />
            </a>
          </>
        }
        image={{ src: photos.presentation, alt: "Team meeting around a conference table during a presentation" }}
        overlays={
          <HeroCard position="top-right" tone="dark">
            <p className="text-sm font-medium text-amber-400">Selected clients</p>
            <p className="mt-1 text-lg font-bold">{clients.length} organizations</p>
          </HeroCard>
        }
      />

      <section id="client-list" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client list"
            title="Long-term relationships across government and industry"
          />

          <Reveal delay={150}>
            <nav aria-label="Jump to client" className="mt-10 flex flex-wrap gap-2">
              {clients.map((c, i) => (
                <a
                  key={clientId(c.name, i)}
                  href={`#${clientId(c.name, i)}`}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
                >
                  {c.name}
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="mt-14 gap-6 lg:columns-2">
            {clients.map((client, i) => (
              <article
                key={clientId(client.name, i)}
                id={clientId(client.name, i)}
                className="mb-6 break-inside-avoid rounded-3xl border border-slate-200 bg-white p-7 text-left transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-900/5 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <h2 className="pt-2 text-lg font-semibold leading-snug text-slate-900">{client.name}</h2>
                </div>
                <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-slate-600">
                  {client.blocks.map((block, bi) =>
                    block.type === "p" ? (
                      <p key={bi}>
                        <RichText segments={block.segments} />
                      </p>
                    ) : (
                      <ul key={bi} className="space-y-2.5">
                        {block.items.map((item, ii) => (
                          <li key={ii} className="flex gap-3">
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>
                              <RichText segments={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
