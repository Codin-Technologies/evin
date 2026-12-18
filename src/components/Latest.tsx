import Link from "next/link";
import { formatInsightDate, published } from "@/lib/insights";

export function Latest() {
  const items = published().slice(0, 3);
  const cards = items.length ? items.map((i) => ({ k: i.slug, type: i.type, title: i.title, href: i.href, meta: `${formatInsightDate(i.date)} · ${i.industry}`, summary: i.summary, ph: false }))
    : ["Case Study", "Report", "Case Study"].map((t, n) => ({ k: String(n), type: t, title: ["[Most recent title]", "[Second most recent title]", "[Third most recent title]"][n], href: undefined, meta: "[Date] · [Industry]", summary: "[Short summary to be supplied by Evin.]", ph: true }));
  return (
    <div className="max-w-[1000px] border-t border-evin-line">
      {cards.map((c) => (
        <article key={c.k} className="grid gap-3 border-b border-evin-line py-7 md:grid-cols-[180px_1fr] md:gap-8">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">{c.type}</div>
            <div className="mt-2 text-[13px] font-medium text-evin-soft">{c.meta}</div>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight text-evin-blue">{c.href ? <Link href={c.href} className="hover:underline">{c.title}</Link> : c.title}</h3>
            <p className="mt-3 max-w-[760px] text-[16px] leading-relaxed text-evin-muted">{c.summary}</p>
            {c.href && <Link href={c.href} className="mt-4 inline-block font-semibold text-evin-blue underline underline-offset-4">Read the full review</Link>}
          </div>
        </article>
      ))}
    </div>
  );
}
