/** Shared class names that mirror the button styles of the redesign. */
export const btn = {
  amber:
    "group inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-4 text-base font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition-all hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl",
  blue: "group inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800",
  outline:
    "group inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-blue-700 hover:text-blue-700",
  outlineDark:
    "group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:text-amber-400",
  link: "group inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900",
} as const;

export const arrowMove = "h-5 w-5 transition-transform group-hover:translate-x-1";
