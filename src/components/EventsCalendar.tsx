"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export type CalendarEvent = {
  date: string; end?: string; title: string; place: string; slug: string;
  day: string; month: string; year: string; quarter: number; programme: string; kind: string; faceToFace: boolean;
};

const FILTERS = [
  { id: "all", label: "All dates" },
  { id: "intake", label: "Programme intakes" },
  { id: "f2f", label: "Face-to-face sessions" },
] as const;
type Filter = (typeof FILTERS)[number]["id"];

const Q = ["", "January – March", "April – June", "July – September", "October – December"];

function Pin() {
  return <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.1-7-11.5a7 7 0 0114 0C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
}

/** Upcoming dates grouped by quarter, with a filter between intakes and face-to-face sessions. */
export function EventsCalendar({ events }: { events: CalendarEvent[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = useMemo(() => events.filter((e) => filter === "all" || (filter === "f2f" ? e.faceToFace : !e.faceToFace)), [events, filter]);
  const groups = useMemo(() => {
    const m = new Map<string, CalendarEvent[]>();
    shown.forEach((e) => { const k = `${e.year}-Q${e.quarter}`; m.set(k, [...(m.get(k) ?? []), e]); });
    return [...m.entries()];
  }, [shown]);

  return (
    <div>
      <div role="tablist" aria-label="Filter dates" className="mb-12 inline-flex flex-wrap gap-1 rounded-full border border-evin-line bg-white p-1">
        {FILTERS.map((f) => (
          <button key={f.id} role="tab" type="button" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}
            className={`rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${filter === f.id ? "bg-evin-navy text-white" : "text-evin-muted hover:text-evin-navy"}`}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-16">
        {groups.map(([key, list]) => {
          const [year, q] = key.split("-Q");
          return (
            <section key={key} aria-label={`${Q[+q]} ${year}`} className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
              <header className="lg:sticky lg:top-36 lg:self-start">
                <span className="block font-display text-[13px] font-semibold tracking-[.16em] text-evin-orange">Q{q} · {year}</span>
                <span className="mt-2 block font-display text-[22px] font-bold leading-tight text-evin-navy">{Q[+q]}</span>
                <span className="mt-2 block text-[14px] text-evin-soft">{list.length} {list.length === 1 ? "date" : "dates"}</span>
              </header>

              <ol className="space-y-4">
                {list.map((e) => (
                  <li key={e.date + e.title}>
                    <Link href="/contact"
                      className="group grid grid-cols-[84px_1fr] items-center gap-5 rounded-2xl border border-evin-line bg-white p-4 pr-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-evin-blue/40 hover:shadow-[0_24px_50px_-30px_rgba(12,31,61,.45)] sm:grid-cols-[104px_1fr_auto] sm:gap-7 sm:p-5">
                      <time dateTime={e.date} className={`flex aspect-square flex-col items-center justify-center rounded-xl ${e.faceToFace ? "bg-evin-navy text-white" : "bg-evin-paper text-evin-navy"}`}>
                        <span className={`font-display font-bold leading-none ${e.end ? "text-[22px] sm:text-[26px]" : "text-[30px] sm:text-[36px]"}`}>{e.day}</span>
                        <span className={`mt-1.5 text-[11px] font-semibold uppercase tracking-[.16em] ${e.faceToFace ? "text-evin-orange" : "text-evin-soft"}`}>{e.month}</span>
                      </time>
                      <span className="min-w-0">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[.12em] ${e.faceToFace ? "bg-evin-orange/15 text-evin-amber" : "bg-evin-blue/10 text-evin-blue"}`}>
                          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${e.faceToFace ? "bg-evin-orange" : "bg-evin-blue"}`} />{e.kind}
                        </span>
                        <span className="mt-2 block font-display text-[20px] font-bold leading-snug text-evin-navy transition-colors group-hover:text-evin-blue sm:text-[22px]">{e.programme}</span>
                        <span className="mt-1 flex items-center gap-1.5 text-[14px] text-evin-soft"><Pin />{e.place}</span>
                      </span>
                      <span className="col-span-2 flex items-center justify-between border-t border-evin-line pt-3 sm:col-span-1 sm:border-0 sm:pt-0">
                        <span className="text-[13px] font-semibold text-evin-blue sm:hidden">Register</span>
                        <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full border border-evin-line text-evin-navy transition-all duration-300 group-hover:border-evin-blue group-hover:bg-evin-blue group-hover:text-white">→</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
