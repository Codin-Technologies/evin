"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { formatInsightDate, INSIGHTS, TYPES, type Insight } from "@/lib/insights";

export function InsightsBrowser({ items }: { items: Insight[] }) {
  const [type, setType] = useState<string>("All");
  const [industry, setIndustry] = useState("All industries");
  const [q, setQ] = useState("");
  const industries = useMemo(() => ["All industries", ...Array.from(new Set(INSIGHTS.map((i) => i.industry)))], []);
  const shown = items.filter((i) => (type === "All" || i.type === type) && (industry === "All industries" || i.industry === industry) && (`${i.title} ${i.summary}`.toLowerCase().includes(q.toLowerCase())));
  const ctl = "rounded-lg border border-[#B7C3DA] bg-white px-3.5 py-2.5 text-[15px]";
  return (
    <>
      <div className="border-b border-evin-line bg-evin-tint">
        <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-[50px]">
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by type">
            {TYPES.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}
                className={`rounded-full border border-evin-blue px-4 py-2.5 text-[15px] font-semibold ${type === t ? "bg-evin-blue text-white" : "bg-white text-evin-blue"}`}>{t === "All" ? t : `${t}s`.replace("Studys", "Studies").replace("Tool in Practices", "Tools in Practice")}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <select aria-label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)} className={ctl}>{industries.map((i) => <option key={i}>{i}</option>)}</select>
            <input type="search" aria-label="Search insights" placeholder="Search insights" value={q} onChange={(e) => setQ(e.target.value)} className={ctl} />
          </div>
        </div>
      </div>
      <div className="mx-auto w-full px-6 py-12 md:px-[50px]">
        {shown.length === 0 ? (
          <div className="border-y border-dashed border-[#B7C3DA] py-10 text-center text-evin-soft">
            {items.length === 0 ? "Case studies, reports and articles will appear here once Evin publishes them." : "No results match your filters."}
          </div>
        ) : (
          <div className="mx-auto max-w-[1000px] border-t border-evin-line">
            {shown.map((i) => (
              <article key={i.slug} className="grid gap-3 border-b border-evin-line py-8 md:grid-cols-[180px_1fr] md:gap-8">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">{i.type}</div>
                  <div className="mt-2 text-[13px] text-evin-soft">{formatInsightDate(i.date)}</div>
                  <div className="mt-1 text-[13px] text-evin-soft">{i.industry}</div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight text-evin-blue">
                    {i.href ? <Link href={i.href} className="hover:underline">{i.title}</Link> : i.title}
                  </h3>
                  <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-evin-muted">{i.summary}</p>
                  {i.href && <Link href={i.href} className="mt-4 inline-block font-semibold text-evin-blue underline underline-offset-4">Read the full review</Link>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
