import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileSearch,
  FileText,
  ImageIcon,
  Library,
  MousePointerClick,
  Printer,
  ScanLine,
} from "lucide-react";
import { ContactCta } from "@/components/ContactCta";
import { HeroCard, PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { legacyLinks } from "@/lib/records";
import { photos } from "@/lib/site";
import { arrowMove, btn } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Digital Libraries",
  description:
    "GSC Associates creates on-line digital libraries based on material previously published in other formats such as paper and microfilm.",
};

const services = [
  { icon: ScanLine, text: "Conversion of material from other formats (such as paper and microfilm) into digital images" },
  {
    icon: BookOpen,
    text: "Automated building of digital documents (such as e-books or web sites) to quickly access the individual digital images",
  },
  { icon: FileSearch, text: "Creation of metadata and indices to optimize search of the digital library" },
  { icon: FileText, text: "Conversion of some or all of the images into text" },
];

const stats = [
  { value: "50", label: "Rolls of microfilm converted" },
  { value: "70", label: "Volumes in the digital library" },
  { value: "1807–1870", label: "Every early county record" },
  { value: "31 GB", label: "Total library storage" },
];

const benefits = [
  {
    icon: MousePointerClick,
    title: "Instant access",
    text: "In a digital library, there is no need to mount and search through rolls of microfilm to locate a page of interest. With a few mouse clicks any page can be individually and quickly accessed.",
  },
  {
    icon: Printer,
    title: "Better prints",
    text: "Page images can be printed on most laser and ink-jet printers with a quality that typically exceeds what can be achieved printing from the original microfilm on a microfilm printer.",
  },
  {
    icon: ImageIcon,
    title: "Ready for image processing",
    text: "Pages are stored as gray scale images in JPEG format that can be easily accessed and subjected to further image processing if required to make portions of pages easier to read.",
  },
];

export default function DigitalLibrariesPage() {
  return (
    <>
      <PageHero
        badge="Capabilities"
        badgeIcon={Library}
        title={
          <>
            Digital{" "}
            <span className="bg-linear-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">Libraries</span>
          </>
        }
        description={
          <p>
            One service provided by GSC Associates is the creation of on-line digital libraries based on material
            previously published in other formats. Each library is customized to meet the unique needs of the client.
          </p>
        }
        actions={
          <>
            <a href="#example" className={btn.amber}>
              See an example library
              <ArrowRight className={arrowMove} />
            </a>
            <Link href="/contact" className={btn.outline}>
              Discuss your collection
            </Link>
          </>
        }
        image={{ src: photos.roundLibrary, alt: "Curved wall of library bookshelves" }}
        overlays={
          <HeroCard position="bottom-left">
            <p className="text-3xl font-bold text-slate-900">70 volumes</p>
            <p className="mt-1 text-sm text-slate-600">Bedford County, Tennessee digital library</p>
          </HeroCard>
        }
      />

      {/* Services */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we do"
            title="Building a digital library"
            description="While each library is customized to meet the unique needs of the client, the types of services we generally perform to create such a library include:"
          />
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.text} delay={i * 90}>
                <div className="group h-full rounded-2xl border border-slate-200 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 text-base font-medium leading-normal text-slate-800">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Example */}
      <section id="example" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Example library"
                title="Historical Record Products of Bedford County, Tennessee"
                description="All of the early public records of a single county were converted from page images on 50 rolls of microfilm into an on-line digital library."
              />
              <Reveal delay={150}>
                <div className="mt-6 space-y-5 text-base leading-normal text-slate-600">
                  <p>
                    This 70 volume digital library contains all of the early records of Bedford County, Tennessee from the
                    formation of the county in 1807 up to 1870. Thirty volumes are available for purchase on CD-ROM
                    either individually or as a set. These volumes include Circuit Court Records, Chancery Court Records,
                    County Court Records, Deed indices, Tax lists, Marriages, Wills, Church Records, and Bible Records.
                  </p>
                  <p>
                    The remaining 40 volumes of the library contain deeds that are accessed through an on-line service
                    that e-mails copies of a deed for $2.00. Because there are so many books of deeds and because most
                    users are interested in only a few deeds scattered in various deed books, it is more economical to
                    provide access to individual deeds by e-mail rather than by researchers purchasing an entire deed book
                    on CD-ROM.
                  </p>
                  <p>
                    The entire library requires 31 Gigabytes (GB) of storage (15 GB for the 30 &quot;for sale&quot; volumes
                    plus 16 GB for the 40 volumes of deeds) and can easily be installed on most modern hard disk drives.
                    All volumes of the library are in html format with direct links to every page of the original
                    documents.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={250}>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link href="/historical-records/bedford" className={btn.blue}>
                    Browse Bedford County records
                    <ArrowRight className={arrowMove} />
                  </Link>
                  <a href={legacyLinks.sampleVolume} target="_blank" rel="noreferrer" className={btn.outline}>
                    <ExternalLink className="h-5 w-5" />
                    View an example volume
                  </a>
                </div>
              </Reveal>
            </div>

            <div>
              <Reveal>
                <div className="relative h-80 overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10 lg:h-96">
                  <Image
                    src={photos.cardCatalog}
                    alt="Open drawer of an archive card catalog"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </Reveal>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <Reveal key={s.label} delay={i * 80}>
                    <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 text-left">
                      <p className="text-2xl font-bold text-slate-900">{s.value}</p>
                      <p className="mt-1 text-sm text-slate-600">{s.label}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading eyebrow="Why digital" title="No more searching through rolls of microfilm" />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 120}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-900/10">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-blue-700 to-sky-400 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                    <b.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{b.title}</h3>
                  <p className="mt-3 text-base leading-normal text-slate-600">{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Firsts + indices */}
      <section className="relative overflow-hidden bg-slate-900 py-24 lg:py-32">
        <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">A first</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">The complete, original, early records of a county</h3>
              <div className="mt-4 space-y-4 text-base leading-normal text-slate-300">
                <p>
                  The publication of this library marks the first time that the complete, original, early records of a
                  county have been published in digital format for easy access. GSC Associates applied its extensive
                  professional experience in digital imaging and publishing standards in creating this library.
                </p>
                <p>
                  The digital documents are automatically created by special software based on a few parameters (such as
                  the number of pages in the document and the starting and ending image file names of the page images
                  from microfilm scanning).
                </p>
                <p>
                  GSC Associates expects to publish similar digital libraries for other middle Tennessee counties in the
                  future. The company also accepts contract work to create digital libraries for government organizations
                  such as archives and county governments.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 text-left backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-400">Community benefit</p>
              <h3 className="mt-4 text-2xl font-semibold text-white">New, free on-line indices</h3>
              <div className="mt-4 space-y-4 text-base leading-normal text-slate-300">
                <p>
                  A side effect of this publishing work has been enabling the creation of new publicly available on-line
                  indices for many of these early records. GSC Associates has provided free copies of volumes of early
                  records to volunteers willing to create an index for those records or transcribe an existing index that
                  the volume contained.
                </p>
                <p>
                  The company benefits because researchers are more likely to purchase a volume if an on-line index shows
                  that it contains names they are researching. The research community benefits because these indices are
                  posted on-line for free, unlimited access.
                </p>
              </div>
              <a
                href="http://www.tngenweb.org/bedford/"
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-amber-400 hover:text-amber-300"
              >
                <ExternalLink className="h-4 w-4" />
                View the free on-line indices
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta
        eyebrow="Digital libraries"
        title="Create a digital library for your collection"
        description="GSC Associates accepts contract work to create digital libraries for government organizations such as archives and county governments. E-mail us to discuss your project."
      />
    </>
  );
}
