import type { BasinManifest } from "@/lib/basins";

/** Partner credit at the top of the atlas rail. The partner's name is in the
 *  logo itself (alt text carries it); the light chip keeps the colour logo
 *  readable in dark mode. */
export function CollaborationCredit({ collaboration: c }: { collaboration: NonNullable<BasinManifest["collaboration"]> }) {
  return (
    <a
      href={c.url ?? "#"}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-2 block group rounded-md border border-slate-200 dark:border-slate-700 p-2 text-[11px] hover:bg-slate-50 dark:hover:bg-slate-800/60"
    >
      <span className="block text-[10px] uppercase tracking-wider text-slate-400">{c.label}</span>
      <span className="mt-1 block rounded bg-white px-2 py-1.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.logo} alt={c.name} className="w-full max-w-[210px] h-auto" />
      </span>
      {c.sub && <span className="mt-1 block leading-snug text-slate-500 dark:text-slate-400 group-hover:underline">{c.sub}</span>}
    </a>
  );
}
