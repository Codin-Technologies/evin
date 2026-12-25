import type { CSSProperties, ReactNode } from "react";
import { FRAMEWORKS } from "@/lib/content";
import { MaturityDiagram, PRACTICES, PyramidDiagram, WheelDiagram } from "./Diagrams";

/**
 * Frameworks as stacking cards, one per screen. On large screens each card is `position: sticky` and
 * fills the viewport below the header, so while scrolling the next card slides up over the previous one
 * (each pinned card leaves a thin strip visible). When the last card settles, the page carries on.
 * Pure CSS, so no scroll listeners. Below lg, and on short screens, the cards simply stack.
 */
const TONES = [
  { card: "bg-evin-paper border border-evin-line", title: "text-evin-navy", text: "text-evin-muted", meta: "text-evin-amber", num: "journey-num-light", panel: "bg-white", link: "text-evin-blue", rule: "border-evin-line" },
  { card: "bg-[#E9EEF6] border border-[#D5DEEC]", title: "text-evin-navy", text: "text-evin-muted", meta: "text-evin-amber", num: "journey-num-light", panel: "bg-white", link: "text-evin-blue", rule: "border-evin-navy/10" },
  { card: "bg-white border border-evin-line", title: "text-evin-navy", text: "text-evin-muted", meta: "text-evin-amber", num: "journey-num-light", panel: "bg-evin-paper", link: "text-evin-blue", rule: "border-evin-line" },
  { card: "bg-evin-navy border border-evin-navy", title: "text-white", text: "text-[#9DAECB]", meta: "text-evin-orange", num: "journey-num-dark", panel: "bg-white", link: "text-evin-orange", rule: "border-white/10" },
] as const;

const FIGURES: Record<string, ReactNode> = {
  pyramid: <PyramidDiagram className="h-full max-h-full w-full" />,
  maturity: <MaturityDiagram className="h-full max-h-full w-full" />,
  practices: <PracticesMini />,
  wheel: <WheelDiagram className="h-full max-h-full w-full" />,
};

export function FrameworkStack() {
  return (
    <ol className="fw-stack">
      {FRAMEWORKS.map((f, i) => {
        const t = TONES[i];
        return (
          <li key={f.id} className="fw-card lg:sticky lg:grid lg:grid-cols-[128px_1fr] lg:gap-10" style={{ "--i": i } as CSSProperties}>
            {/* Step rail: circle + dashed line. Offset by -i·peek so every circle pins in the same spot
                and each new one covers the last, as the cards stack. */}
            <div aria-hidden className="fw-rail relative hidden lg:block">
              <div className="fw-step relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-[#DCE5F2] bg-white">
                <span className="text-[12px] font-bold uppercase tracking-[.16em] text-evin-navy">Framework</span>
                <span className="mt-1 font-display text-[40px] font-bold leading-none text-evin-navy">{f.numeral}</span>
              </div>
              {i < FRAMEWORKS.length - 1 && <span className="fw-line absolute left-1/2 top-32 w-[3px] -translate-x-1/2" />}
            </div>
            <article aria-labelledby={`fw-${f.id}`}
              className={`fw-panel relative grid overflow-hidden rounded-3xl p-7 md:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:p-12 ${t.card}`}>
              <div className="flex min-h-0 flex-col">
                <span aria-hidden className="h-[3px] w-10 flex-none rounded-full bg-evin-orange" />
                <p className={`mt-6 text-[12px] font-semibold uppercase tracking-[.18em] ${t.meta}`}>Framework {f.numeral} · {f.kicker}</p>
                <h3 id={`fw-${f.id}`} className={`mt-3 font-display text-[28px] font-bold leading-[1.12] md:text-[34px] lg:text-[32px] xl:text-[36px] ${t.title}`}>{f.title}</h3>
                <p className={`mt-3 font-display text-[18px] font-medium ${t.title} opacity-90`}>{f.tagline}</p>
                <p className={`mt-3 max-w-[60ch] text-[15px] leading-relaxed ${t.text}`}>{f.body}</p>
                <ul className={`mt-6 grid gap-x-8 gap-y-4 border-t pt-6 sm:grid-cols-2 ${t.rule}`}>
                  {f.points.map((pt) => (
                    <li key={pt.t} className="flex gap-3">
                      <span aria-hidden className="mt-[9px] h-[3px] w-3 flex-none rounded-full bg-evin-orange" />
                      <span>
                        <span className={`block text-[15px] font-bold ${t.title}`}>{pt.t}</span>
                        <span className={`mt-0.5 block text-[14px] leading-snug ${t.text}`}>{pt.d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {f.note && <p className={`mt-6 text-[13px] italic ${t.text}`}>{f.note}</p>}
              </div>
              <figure className={`mt-8 flex min-h-0 items-center justify-center rounded-2xl p-5 md:p-8 lg:mt-0 ${t.panel}`}>
                {FIGURES[f.id]}
              </figure>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

/** Compact version of the Four Practices diagram for a card (the full one lives on the Frameworks page). */
function PracticesMini() {
  const order = [4, 3, 1, 2]; // same placement as the original framework: 4 3 / 1 2
  return (
    <div className="w-full max-w-[460px]">
      <p className="mx-auto mb-4 w-fit rounded-full bg-evin-navy px-5 py-2 text-center text-[13px] font-semibold text-white">Managers&apos; and leaders&apos; contribution</p>
      <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-evin-line">
        {order.map((n) => {
          const p = PRACTICES.find((x) => x.n === n)!;
          return (
            <li key={p.name} className="bg-white p-5">
              <span className="font-display text-[36px] font-light leading-none text-evin-orange">{p.n}</span>
              <p className="mt-2 font-display text-[19px] font-bold text-evin-navy">{p.name}</p>
              <p className="mt-0.5 text-[12px] text-evin-soft">{p.value}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
