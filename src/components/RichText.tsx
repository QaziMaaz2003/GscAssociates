import { site } from "@/lib/site";

export type Segment = { text: string; href?: string };

/** Resolves links copied from the original website so they work on the new site. */
export function resolveHref(href: string) {
  const fixed = href.replace(/^http:\/\/http:\/\//, "http://");
  if (/^(https?:|mailto:)/i.test(fixed)) return fixed;
  return `${site.legacyUrl}/${fixed.replace(/^\//, "")}`;
}

export function RichText({ segments, linkClassName = "font-medium text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-blue-900 hover:decoration-blue-700" }: { segments: Segment[]; linkClassName?: string }) {
  return (
    <>
      {segments.map((s, i) =>
        s.href ? (
          <a key={i} href={resolveHref(s.href)} target="_blank" rel="noreferrer" className={linkClassName}>
            {s.text}
          </a>
        ) : (
          <span key={i}>{s.text}</span>
        )
      )}
    </>
  );
}
