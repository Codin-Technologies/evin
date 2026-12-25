"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { PATHWAYS, PathwayDetail } from "@/lib/content";

type Pathway = (typeof PATHWAYS)[number];

/** Card front tones (light → navy) and the contrasting sheet that slides up over each. */
const TONES = [
  { card: "bg-white border border-evin-line", title: "text-evin-navy", text: "text-evin-muted", label: "text-evin-soft", meta: "text-evin-amber", rule: "border-evin-line", num: "journey-num-light", icon: "bg-evin-paper text-evin-blue", value: "text-evin-muted", status: "bg-[#E7F4EC] text-[#1E6B3E]", dot: "bg-[#2E9D5B]", handle: "bg-evin-navy/15", lift: "lg:min-h-[460px]", sheet: "dark" },
  { card: "bg-[#E9EEF6] border border-[#D5DEEC]", title: "text-evin-navy", text: "text-evin-muted", label: "text-evin-soft", meta: "text-evin-amber", rule: "border-evin-navy/10", num: "journey-num-light", icon: "bg-white text-evin-blue", value: "text-evin-muted", status: "bg-white text-[#1E6B3E]", dot: "bg-[#2E9D5B]", handle: "bg-evin-navy/15", lift: "lg:min-h-[500px]", sheet: "dark" },
  { card: "bg-evin-navy border border-evin-navy", title: "text-white", text: "text-[#C9D6EE]", label: "text-[#8FA1C0]", meta: "text-evin-orange", rule: "border-white/10", num: "journey-num-dark", icon: "bg-white/[0.07] text-evin-orange", value: "text-[#9DAECB]", status: "bg-white/10 text-white", dot: "bg-[#5BD68C]", handle: "bg-white/25", lift: "md:min-h-[460px] lg:min-h-[540px]", sheet: "light" },
] as const;

const SHEET = {
  dark: { bg: "bg-evin-navy text-white", label: "text-[#8FA1C0]", head: "text-white", value: "text-[#9DAECB]", meta: "text-evin-orange", icon: "bg-white/[0.07] text-evin-orange", rule: "divide-white/10", btn: "bg-evin-orange text-evin-navy hover:bg-[#EDA645]", place: "text-[#C9D6EE]" },
  light: { bg: "bg-white text-evin-ink", label: "text-evin-soft", head: "text-evin-navy", value: "text-evin-muted", meta: "text-evin-amber", icon: "bg-evin-paper text-evin-blue", rule: "divide-evin-line", btn: "bg-evin-blue text-white hover:bg-evin-deep", place: "text-evin-muted" },
} as const;

export function PathwayCard({ pw, title, tone }: { pw: Pathway; title: string; tone: 0 | 1 | 2 }) {
  const t = TONES[tone];
  const s = SHEET[t.sheet];
  const [open, setOpen] = useState(false); // touch devices: tap toggles (pointer devices use :hover)
  const FRONT: PathwayDetail["k"][] = ["Target group", "Focus"];
  const front = pw.details.filter((d) => FRONT.includes(d.k));
  const sheet = pw.details.filter((d) => !FRONT.includes(d.k));

  return (
    <article aria-labelledby={`pw-${pw.n}`} data-open={open || undefined}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        if (!matchMedia("(hover: hover) and (pointer: fine)").matches) setOpen((v) => !v);
      }}
      className={`pw-card group relative flex w-full flex-col overflow-hidden rounded-2xl p-7 md:p-8 ${t.card} ${t.lift}`}>
      {/* ---------- Front ---------- */}
      <span aria-hidden className={`journey-num pointer-events-none absolute right-6 top-6 select-none font-display text-[80px] font-bold leading-[0.8] ${t.num}`}>{pw.n}</span>
      <span aria-hidden className="h-[3px] w-10 rounded-full bg-evin-orange" />

      <div className="mt-auto pt-8">
        <p className={`pr-20 text-[12px] font-semibold uppercase tracking-[.18em] ${t.meta}`}>Pathway {pw.n} · {pw.stage}</p>
        <h3 id={`pw-${pw.n}`} className={`mt-3 font-display text-[24px] font-bold leading-[1.15] xl:text-[26px] ${t.title}`}>{title}</h3>
        <p className={`mt-2 text-[14px] ${t.text}`}>{pw.strap}</p>

        <dl className="mt-5 space-y-3">
          {front.map((d) => (
            <div key={d.k} className="flex gap-3">
              <span className={`mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full ${t.icon}`}><Icon name={ICON_FOR[d.k]} /></span>
              <div className="min-w-0">
                <dt className={`text-[10.5px] font-bold uppercase tracking-[.16em] ${t.title}`}>{d.k}</dt>
                <dd className={`mt-0.5 text-[14px] leading-snug ${t.value}`}>{d.v}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className={`mt-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3 border-t pt-5 ${t.rule}`}>
          <div>
            <div className={`text-[11px] font-semibold uppercase tracking-[.16em] ${t.label}`}>Investment</div>
            <div className={`mt-1 whitespace-nowrap font-display text-[28px] font-bold leading-none tabular-nums lg:text-[24px] xl:text-[28px] ${t.title}`}>{pw.fee}</div>
            {pw.feeNote && <div className={`mt-1.5 text-[12px] ${t.text}`}>{pw.feeNote}</div>}
          </div>
          <span className={`inline-flex flex-none items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-semibold ${t.status}`}>
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${t.dot}`} /><span className="sr-only">Status: </span>{pw.status}
          </span>
        </div>
      </div>
      {/* Sheet handle: the only cue, hinting that something slides up */}
      <span aria-hidden className={`pw-handle absolute bottom-3 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full ${t.handle}`} />

      {/* ---------- Details sheet (slides up inside the card) ---------- */}
      <div className={`pw-sheet absolute inset-x-0 bottom-0 top-3 z-10 flex flex-col rounded-t-[22px] ${s.bg}`}>
        <span aria-hidden className={`mx-auto mt-2.5 h-1 w-10 flex-none rounded-full ${t.sheet === "dark" ? "bg-white/25" : "bg-evin-navy/15"}`} />
        <div className="flex flex-none items-baseline justify-between gap-4 px-7 pt-4 md:px-8">
          <p className={`text-[12px] font-semibold uppercase tracking-[.18em] ${s.meta}`}>Pathway {pw.n} · Details</p>
          <p className="font-display text-[16px] font-bold tabular-nums">{pw.fee}</p>
        </div>

        <dl className="min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-7 py-5 md:px-8">
          {sheet.map((d) => (
            <div key={d.k} className="flex gap-3">
              <span className={`mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full ${s.icon}`}><Icon name={ICON_FOR[d.k]} /></span>
              <div className="min-w-0">
                <dt className={`text-[10.5px] font-bold uppercase tracking-[.16em] ${s.head}`}>{d.k}</dt>
                <dd className={`mt-0.5 text-[14px] leading-snug ${s.value}`}>{d.v}</dd>
              </div>
            </div>
          ))}
          {pw.dates && (
            <div className="flex gap-3">
              <span className={`mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full ${s.icon}`}><Icon name="calendar" /></span>
              <div className="min-w-0 flex-1">
                <dt className={`text-[10.5px] font-bold uppercase tracking-[.16em] ${s.head}`}>{pw.dates.title}</dt>
                <dd className="mt-1">
                  <ul className={`divide-y ${s.rule}`}>
                    {pw.dates.items.map((x) => (
                      <li key={x.d} className="flex items-baseline justify-between gap-3 py-1 text-[13.5px]">
                        <span className="font-semibold tabular-nums">{x.d}</span><span className={s.place}>{x.place}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </div>
          )}
        </dl>

        <div className="flex-none px-7 pb-7 pt-1 md:px-8">
          <Link href="/contact"
            className={`group/btn flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${s.btn}`}>
            {pw.register}
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover/btn:translate-x-0.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

type IconName = "users" | "target" | "clock" | "layers" | "pin" | "calendar";
const ICON_FOR: Record<PathwayDetail["k"], IconName> = {
  "Target group": "users", Focus: "target", Duration: "clock", Format: "layers", "Duration & format": "clock", Locations: "pin",
};
const PATHS: Record<IconName, ReactNode> = {
  users: <><circle cx="6" cy="5.5" r="2.5" /><path d="M1.5 14c.4-2.6 2.2-4 4.5-4s4.1 1.4 4.5 4" /><path d="M10.5 3.2a2.4 2.4 0 010 4.6M12 10.3c1.3.5 2.2 1.7 2.5 3.7" /></>,
  target: <><circle cx="8" cy="8" r="6.2" /><circle cx="8" cy="8" r="3.4" /><circle cx="8" cy="8" r=".8" fill="currentColor" /></>,
  clock: <><circle cx="8" cy="8" r="6.2" /><path d="M8 4.5V8l2.5 1.6" /></>,
  layers: <><path d="M8 2l6 3.2-6 3.2-6-3.2L8 2z" /><path d="M2 8.2l6 3.2 6-3.2M2 11l6 3.2 6-3.2" /></>,
  pin: <><path d="M8 14.5s5-4.4 5-8.2A5 5 0 003 6.3c0 3.8 5 8.2 5 8.2z" /><circle cx="8" cy="6.3" r="1.8" /></>,
  calendar: <><rect x="2" y="3" width="12" height="11" rx="1.6" /><path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" /></>,
};
function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{PATHS[name]}</svg>;
}
