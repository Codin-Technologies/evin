"use client";
import { useState } from "react";
import type { CHALLENGES } from "@/lib/content";

type Challenge = (typeof CHALLENGES)[number];

/**
 * Flip cards for the three organisational challenges.
 * Front: title + description (top left), outlined numeral (bottom right).
 * Back: how Evin tackles the challenge.
 * Pointer devices flip on hover; touch devices on tap; keyboard users with Enter or Space.
 * Both faces stay in the accessibility tree, so screen readers get all content without flipping.
 */
export function ChallengeCards({ items }: { items: readonly Challenge[] }) {
  return (
    <ol className="grid gap-6 lg:grid-cols-3">
      {items.map((c) => <Card key={c.n} c={c} />)}
    </ol>
  );
}

function Card({ c }: { c: Challenge }) {
  const [flipped, setFlipped] = useState(false);
  const id = `challenge-${c.n}`;

  return (
    // Pointer devices turn the card on hover; touch devices on tap; keyboard users with Enter or Space.
    <li className="flip h-[460px] rounded-2xl md:h-[380px] lg:h-[480px]" data-flipped={flipped} tabIndex={0}
      onClick={() => { if (!matchMedia("(hover: hover) and (pointer: fine)").matches) setFlipped((v) => !v); }}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((v) => !v); } }}
      onBlur={() => setFlipped(false)}>
      <div className="flip-inner">
        {/* Front */}
        <div className="flip-face flex flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#122a50] p-8 md:p-9">
          <span aria-hidden className="h-[3px] w-10 rounded-full bg-evin-orange" />
          <h3 id={id} className="mt-7 font-display text-[30px] font-bold leading-[1.1] text-white">{c.title}</h3>
          <p className="mt-4 max-w-[34ch] text-[16px] leading-relaxed text-[#9DAECB]">{c.text}</p>
          <span aria-hidden className="flip-numeral pointer-events-none absolute bottom-8 right-5 select-none font-display text-[120px] font-bold leading-[0.8] md:right-6 lg:text-[128px]">{c.n}</span>
        </div>

        {/* Back */}
        <div className="flip-face flip-back flex flex-col overflow-hidden rounded-2xl bg-white p-8 text-evin-ink md:p-9">
          <div className="flex justify-end">
            <span aria-hidden className="font-display text-[15px] font-bold tabular-nums text-evin-navy/35">{c.n}<span className="text-evin-navy/20"> / 03</span></span>
          </div>
          <p aria-hidden className="mt-3 font-display text-[26px] font-bold leading-tight text-evin-navy lg:text-[24px] xl:text-[26px]">{c.title}</p>
          <ul className="mt-6 border-t border-evin-line">
            {c.points.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 border-b border-evin-line py-3.5 text-[16px] lg:py-3 leading-snug">
                <span aria-hidden className="w-6 flex-none font-display text-[13px] font-bold text-evin-orange">{String(i + 1).padStart(2, "0")}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </li>
  );
}
