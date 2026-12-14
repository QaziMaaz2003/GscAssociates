import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type PageHeroProps = {
  badge: string;
  badgeIcon?: LucideIcon;
  title: ReactNode;
  description: ReactNode;
  actions?: ReactNode;
  meta?: ReactNode;
  image: { src: string; alt: string };
  /** Use "contain" for product shots that must not be cropped. */
  imageFit?: "cover" | "contain";
  /** Decorative cards positioned over the image. */
  overlays?: ReactNode;
};

/** Full-viewport hero used at the top of every page. */
export function PageHero({
  badge,
  badgeIcon: BadgeIcon,
  title,
  description,
  actions,
  meta,
  image,
  imageFit = "cover",
  overlays,
}: PageHeroProps) {
  return (
    <section
      id="top"
      className="hero-screen relative flex items-center overflow-hidden bg-linear-to-br from-slate-50 via-white to-blue-50 pb-12 pt-24 sm:pt-28 lg:pb-10 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] bg-size-[28px_28px] opacity-40" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-128 w-lg rounded-full bg-blue-200/40 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-medium text-blue-800 shadow-sm">
              {BadgeIcon && <BadgeIcon className="h-4 w-4 text-blue-700" />}
              {badge}
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="hero-title mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl xl:text-[3.5rem]">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="hero-desc mt-6 max-w-xl text-lg leading-normal text-slate-600">{description}</div>
          </Reveal>
          {actions && (
            <Reveal delay={300}>
              <div className="hero-actions mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:flex-wrap">{actions}</div>
            </Reveal>
          )}
          {meta && (
            <Reveal delay={400}>
              <div className="hero-meta mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600 sm:mt-10">{meta}</div>
            </Reveal>
          )}
        </div>

        <Reveal delay={200} className="relative hidden lg:block">
          <div className="relative mx-auto max-w-xl">
            <div
              className={`relative h-[clamp(20rem,60svh,34rem)] overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5 ${
                imageFit === "contain" ? "bg-white" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1280px) 576px, 50vw"
                className={
                  imageFit === "contain"
                    ? "object-contain p-8"
                    : "object-cover transition-transform duration-700 hover:scale-105"
                }
              />
            </div>
            {overlays}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Small floating card shown over the hero image. */
export function HeroCard({
  children,
  position,
  tone = "light",
}: {
  children: ReactNode;
  position: "bottom-left" | "top-right";
  tone?: "light" | "dark" | "blue";
}) {
  const pos = position === "bottom-left" ? "-bottom-6 -left-4 animate-float-slow" : "-right-3 top-8";
  const toneClass =
    tone === "dark"
      ? "bg-slate-900 text-white"
      : tone === "blue"
        ? "bg-blue-700 text-white"
        : "bg-white ring-1 ring-slate-900/5";
  return <div className={`absolute ${pos} max-w-64 rounded-2xl p-5 shadow-xl shadow-slate-900/10 ${toneClass}`}>{children}</div>;
}
