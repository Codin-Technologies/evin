import Link from "next/link";
import { formatInsightDate, published } from "@/lib/insights";

export function Latest({ limit = 3 }: { limit?: number }) {
  const items = published().slice(0, limit);
  if (!items.length) return <p className="border-y border-evin-line py-10 text-evin-soft">New research and case studies will appear here.</p>;
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl bg-evin-line md:grid-cols-2">
      {items.map((i) => (
        <article key={i.slug} className="group relative flex flex-col bg-white p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-semibold uppercase tracking-[.14em]">
            <span className="text-evin-amber">{i.type}</span>
            <span className="text-evin-soft">{formatInsightDate(i.date)}</span>
          </div>
          <h3 className="mt-5 font-display text-[26px] font-bold leading-snug text-evin-navy group-hover:text-evin-blue md:text-[30px]">
            {i.href ? <Link href={i.href} className="after:absolute after:inset-0">{i.title}</Link> : i.title}
          </h3>
          <p className="mt-4 flex-1 leading-relaxed text-evin-muted">{i.summary}</p>
          <div className="mt-6 flex items-center justify-between border-t border-evin-line pt-5 text-[14px]">
            <span className="text-evin-soft">{i.industry}</span>
            {i.href && <span aria-hidden className="font-semibold text-evin-blue">Read the review →</span>}
          </div>
        </article>
      ))}
    </div>
  );
}
