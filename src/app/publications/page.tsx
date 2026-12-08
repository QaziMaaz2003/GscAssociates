import type { Metadata } from "next";
import { ArrowRight, Award, BookOpen, FileText, Presentation, Users } from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RichText, type Segment } from "@/components/RichText";
import { SectionHeading } from "@/components/SectionHeading";
import publicationsData from "@/content/publications.json";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Selected publications by GSC Associates' staff members: International Standards, papers, presentations and courses, and program committees.",
};

type Section = { title: string; items: Segment[][][] };
const sections = publicationsData as Section[];

const sectionMeta: Record<string, { icon: typeof FileText; id: string }> = {
  Standards: { icon: Award, id: "standards" },
  Papers: { icon: FileText, id: "papers" },
  "Presentations and Courses": { icon: Presentation, id: "presentations" },
  "Program Committees": { icon: Users, id: "committees" },
};

const titleLink =
  "text-slate-900 underline decoration-slate-200 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700";
const detailLink = "font-medium text-blue-700 hover:text-blue-900";

export default function PublicationsPage() {
  const paperCount = sections.find((s) => s.title === "Papers")?.items.length ?? 0;
  return (
    <>
      <PageHero
        badge="Publications"
        badgeIcon={BookOpen}
        title={
          <>
            Selected Publications by{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
              GSC Associates&apos; Staff
            </span>
          </>
        }
        description={
          <p>
            International Standards, papers, presentations and courses, and conference program committees from GSC
            Associates&apos; staff members.
          </p>
        }
        actions={
          <a href="#standards" className={btn.amber}>
            Browse publications
            <ArrowRight className={arrowMove} />
          </a>
        }
        image={{ src: photos.bookSpines, alt: "Row of book spines on a shelf" }}
        overlays={
          <HeroCard position="bottom-left">
            <p className="text-3xl font-bold text-slate-900">{paperCount}+</p>
            <p className="mt-1 text-sm text-slate-600">Papers, articles and book chapters</p>
          </HeroCard>
        }
      />

      <section className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[16rem_1fr] lg:px-8">
          <aside className="hidden lg:block">
            <nav aria-label="Publication sections" className="sticky top-32 space-y-2">
              {sections.map((s) => {
                const meta = sectionMeta[s.title];
                return (
                  <a
                    key={s.title}
                    href={`#${meta?.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-200 hover:bg-white hover:text-blue-700"
                  >
                    <span className="flex items-center gap-3">
                      {meta && <meta.icon className="h-4 w-4 text-blue-700" />}
                      {s.title}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500">{s.items.length}</span>
                  </a>
                );
              })}
            </nav>
          </aside>

          <div className="space-y-20">
            {sections.map((section) => {
              const meta = sectionMeta[section.title];
              const isStandards = section.title === "Standards";
              return (
                <div key={section.title} id={meta?.id} className="scroll-mt-28">
                  <SectionHeading eyebrow={`${section.items.length} entries`} title={section.title} />
                  <div className={`mt-10 grid gap-4 ${isStandards ? "md:grid-cols-2" : ""}`}>
                    {section.items.map((lines, i) => (
                      <Reveal key={i} delay={Math.min(i, 4) * 50}>
                        <article
                          className={`group h-full rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5 ${
                            isStandards ? "" : "flex gap-5"
                          }`}
                        >
                          {isStandards ? (
                            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                              <Award className="h-6 w-6" />
                            </span>
                          ) : (
                            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 sm:flex">
                              {meta && <meta.icon className="h-5 w-5" />}
                            </span>
                          )}
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold leading-snug text-slate-900">
                              <RichText segments={lines[0]} linkClassName={titleLink} />
                            </h3>
                            {lines.slice(1).map((line, li) => (
                              <p key={li} className="mt-1.5 text-sm leading-normal text-slate-600">
                                <RichText segments={line} linkClassName={detailLink} />
                              </p>
                            ))}
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
