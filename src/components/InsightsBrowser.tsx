"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { formatInsightDate, TYPES, type Insight } from "@/lib/insights";

const plural = (t: string) => (t === "All" ? "All" : t === "Case Study" ? "Case studies" : t === "Tool in Practice" ? "Tools in practice" : `${t}s`);

/** Abstract cover for a publication: rising bars, a nod to growth and disclosure data. Varies by position. */
function Cover({ i, dark }: { i: number; dark: boolean }) {
  const seeds = [[38, 52, 46, 64, 58, 78, 72, 92], [44, 40, 58, 54, 70, 66, 84, 80], [30, 48, 60, 56, 74, 70, 82, 96]][i % 3];
  return (
    <svg aria-hidden viewBox="0 0 320 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[70%] w-full">
      {seeds.map((h, k) => (
        <rect key={k} x={14 + k * 38} y={120 - h} width="22" height={h} rx="3" fill={dark ? "#fff" : "#0B4F9C"} fillOpacity={0.06 + k * 0.018} />
      ))}
      <path d={`M14 ${120 - seeds[0] - 8} ${seeds.map((h, k) => `L${25 + k * 38} ${120 - h - 8}`).join(" ")}`} fill="none" stroke="#E2962F" strokeWidth="2" strokeOpacity=".8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InsightsBrowser({ items }: { items: Insight[] }) {
  const [type, setType] = useState<string>("All");
  const [industry, setIndustry] = useState("All industries");
  const [q, setQ] = useState("");
  const types = useMemo(() => TYPES.filter((t) => t === "All" || items.some((i) => i.type === t)), [items]);
  const industries = useMemo(() => ["All industries", ...Array.from(new Set(items.map((i) => i.industry)))], [items]);
  const shown = items.filter((i) => (type === "All" || i.type === type) && (industry === "All industries" || i.industry === industry) && `${i.title} ${i.summary}`.toLowerCase().includes(q.toLowerCase()));
  const count = (t: string) => (t === "All" ? items.length : items.filter((i) => i.type === t).length);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-evin-line bg-white p-2 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by type">
          {types.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[14px] font-semibold transition-colors ${type === t ? "bg-evin-navy text-white" : "text-evin-muted hover:bg-evin-paper hover:text-evin-navy"}`}>
              {plural(t)}
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${type === t ? "bg-white/15" : "bg-evin-paper"}`}>{count(t)}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 px-2 pb-2 md:p-0">
          {industries.length > 2 && (
            <select aria-label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)}
              className="rounded-xl border border-evin-line bg-evin-paper px-4 py-2.5 text-[14px] text-evin-ink focus:border-evin-blue focus:outline-none">
              {industries.map((i) => <option key={i}>{i}</option>)}
            </select>
          )}
          <label className="relative flex-1 md:w-72 md:flex-none">
            <span className="sr-only">Search publications</span>
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-evin-soft"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            <input type="search" placeholder="Search publications" value={q} onChange={(e) => setQ(e.target.value)}
              className="w-full rounded-xl border border-evin-line bg-evin-paper py-2.5 pl-10 pr-4 text-[14px] text-evin-ink placeholder:text-evin-soft focus:border-evin-blue focus:bg-white focus:outline-none" />
          </label>
        </div>
      </div>

      <p className="mb-6 mt-8 text-[14px] text-evin-soft" aria-live="polite">Showing {shown.length} of {items.length} {items.length === 1 ? "publication" : "publications"}</p>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-evin-line bg-evin-paper px-6 py-16 text-center">
          <p className="font-display text-[24px] font-bold text-evin-navy">{items.length === 0 ? "New publications are on the way." : "No publications match your search."}</p>
          {items.length > 0 && <button type="button" onClick={() => { setType("All"); setIndustry("All industries"); setQ(""); }} className="mt-4 font-semibold text-evin-blue underline underline-offset-4">Clear filters</button>}
        </div>
      ) : (
        <ol className="grid gap-6 md:grid-cols-2">
          {shown.map((it, i) => {
            const dark = i % 2 === 1;
            return (
              <li key={it.slug} className="group relative flex flex-col overflow-hidden rounded-[22px] border border-evin-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(12,31,61,.45)]">
                <div className={`relative h-44 overflow-hidden ${dark ? "bg-evin-navy" : "bg-evin-tint2"}`}>
                  <Cover i={i} dark={dark} />
                  <span className={`absolute left-6 top-6 inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[.14em] ${dark ? "bg-white/10 text-[#C9D6EE]" : "bg-white text-evin-blue"}`}>{it.type}</span>
                  <span className={`absolute right-6 top-6 text-[12px] font-semibold uppercase tracking-[.12em] ${dark ? "text-[#AFC2E2]" : "text-evin-soft"}`}>{formatInsightDate(it.date)}</span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <p className="text-[12px] font-semibold uppercase tracking-[.14em] text-evin-amber">{it.industry}</p>
                  <h2 className="mt-3 font-display text-[22px] font-bold leading-snug text-evin-navy transition-colors group-hover:text-evin-blue md:text-[24px]">
                    {it.href ? <Link href={it.href} className="after:absolute after:inset-0">{it.title}</Link> : it.title}
                  </h2>
                  <p className="mb-7 mt-3 text-[15px] leading-relaxed text-evin-muted">{it.summary}</p>
                  {it.href && (
                    <div className="mt-auto flex items-center justify-between border-t border-evin-line pt-5">
                      <span className="text-[14px] font-semibold text-evin-blue">Read the review</span>
                      <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full border border-evin-line text-evin-navy transition-all duration-300 group-hover:border-evin-blue group-hover:bg-evin-blue group-hover:text-white">→</span>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
