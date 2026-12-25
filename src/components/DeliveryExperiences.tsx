"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { EXPERIENCES } from "@/lib/content";

type Experience = (typeof EXPERIENCES)[number];

/**
 * "Five experiences. One growth journey." as an expanding panel gallery.
 * Desktop: five tall panels side by side; hovering, focusing or clicking one widens it to reveal the
 * full experience while the others narrow to a numeral and a vertical title.
 * Mobile: the same panels stack as an accordion.
 *
 * Autoplay (desktop only): the current journey segment fills over AUTO_MS, and when its CSS animation
 * ends the next experience opens. Hover or focus pauses the fill (animation-play-state), so resuming
 * continues exactly where it stopped. Off when the section is off screen, under reduced motion, and on
 * touch layouts (an accordion that opens by itself would shift the page while people read).
 */
const AUTO_MS = 4000;
export function DeliveryExperiences({ items }: { items: readonly Experience[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);       // autoplay allowed on this device
  const [held, setHeld] = useState(false);       // hovered or focused: user is in control
  const [visible, setVisible] = useState(false); // section on screen
  const ref = useRef<HTMLOListElement>(null);
  const total = items.length;
  const next = () => setActive((a) => (a + 1) % total);

  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    const update = () => setAuto(mq.matches);
    update();
    mq.addEventListener("change", update);
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 }) : null;
    if (el && io) io.observe(el);
    return () => { mq.removeEventListener("change", update); io?.disconnect(); };
  }, []);

  const running = auto && visible && !held;

  return (
    <ol ref={ref} data-running={running || undefined} data-auto={auto || undefined}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHeld(false); }}
      onFocus={() => setHeld(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false); }}
      className="exp-list flex flex-col gap-3 lg:h-[540px] lg:flex-row">
      {items.map((x, i) => {
        const open = i === active;
        const id = `exp-${x.n}`;
        return (
          <li key={x.n} data-open={open || undefined}
            // pointermove (not enter): panels shift under a still cursor while animating, which must not open them
            onPointerMove={(e) => { if (e.pointerType === "mouse" && !open) setActive(i); }}
            className="exp-panel group relative overflow-hidden rounded-2xl border lg:min-w-0">
            {/* Trigger covers the whole panel (keyboard + touch) */}
            <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setActive(i)} onFocus={() => setActive(i)}
              className="exp-trigger absolute inset-0 z-20 rounded-2xl">
              <span className="sr-only">Experience {x.n}: {x.title}</span>
            </button>

            {/* Collapsed face: numeral + vertical title (desktop) / row (mobile) */}
            <div aria-hidden className="exp-collapsed flex items-center gap-4 px-6 py-5 lg:absolute lg:inset-0 lg:flex-col lg:items-center lg:justify-between lg:px-0 lg:py-8">
              <span className="font-display text-[22px] font-bold text-evin-orange lg:text-[26px]">{x.n}</span>
              <span className="exp-vertical font-display text-[20px] font-bold text-white lg:text-[22px]">{x.title}</span>
              <span className="ml-auto text-[12px] font-semibold tabular-nums text-[#8FA1C0] lg:ml-0">{i + 1} / {total}</span>
            </div>

            {/* Expanded content */}
            <div id={id} role="region" aria-label={x.title} className="exp-content relative z-10 flex h-full flex-col p-7 md:p-9 lg:p-11">
              <div className="flex items-baseline justify-between gap-6">
                <p className="text-[12px] font-semibold uppercase tracking-[.18em] text-evin-amber">Experience {x.n}</p>
                <p className="text-[12px] font-semibold tabular-nums text-evin-soft">{i + 1} / {total}</p>
              </div>
              <span aria-hidden className="mt-6 h-[3px] w-10 rounded-full bg-evin-orange" />
              <h3 className="mt-5 font-display text-[30px] font-bold leading-[1.1] text-evin-navy md:text-[36px]">{x.title}</h3>

              <ul className="mt-6 flex flex-wrap gap-2">
                {x.meta.map((m, k) => (
                  <li key={m} className="inline-flex items-center gap-2 rounded-full border border-evin-navy/10 bg-white px-3.5 py-1.5 text-[13px] font-medium text-evin-navy">
                    <span className="text-evin-blue">{META_ICONS[k]}</span>{m}
                  </li>
                ))}
              </ul>

              <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-evin-muted">{x.text}</p>

              {/* Where this experience sits in the growth journey */}
              <div className="mt-auto pt-8">
                <div aria-hidden className="flex gap-1.5">
                  {items.map((_, k) => (
                    <span key={k} className="relative h-1 flex-1 overflow-hidden rounded-full bg-evin-navy/10">
                      <span className={`absolute inset-y-0 left-0 rounded-full bg-evin-orange ${k < i ? "w-full" : k === i ? "exp-fill w-full" : "w-0"}`}
                        style={k === i ? { animationDuration: `${AUTO_MS}ms` } : undefined}
                        onAnimationEnd={k === i ? next : undefined} />
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">Step {i + 1} of {total} in the growth journey</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const ico = (d: ReactNode) => <svg aria-hidden width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
/** cadence · setting · who */
const META_ICONS = [
  ico(<><circle cx="8" cy="8" r="6.2" /><path d="M8 4.5V8l2.5 1.6" /></>),
  ico(<><path d="M8 14.5s5-4.4 5-8.2A5 5 0 003 6.3c0 3.8 5 8.2 5 8.2z" /><circle cx="8" cy="6.3" r="1.8" /></>),
  ico(<><circle cx="6" cy="5.5" r="2.5" /><path d="M1.5 14c.4-2.6 2.2-4 4.5-4s4.1 1.4 4.5 4" /><path d="M10.5 3.2a2.4 2.4 0 010 4.6M12 10.3c1.3.5 2.2 1.7 2.5 3.7" /></>),
];
