import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, tone = "light", className = "" }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal className={`max-w-3xl text-left ${className}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.18em] ${dark ? "text-amber-400" : "text-blue-700"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-bold leading-[1.2] sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-normal ${dark ? "text-slate-300" : "text-slate-600"}`}>{description}</p>
      )}
    </Reveal>
  );
}
