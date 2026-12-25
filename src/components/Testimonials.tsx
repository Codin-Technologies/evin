"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/content";

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

/**
 * "What Students Say": two quotes per slide on large screens, one on phones.
 * Native scroll-snap carousel (swipe, trackpad, keyboard) with dot navigation.
 * Autoplays every AUTO_MS while on screen; hovering, focusing or touching the quotes pauses it,
 * and it stays off for visitors who prefer reduced motion. The active dot fills as the timer runs.
 */
const AUTO_MS = 4000;

export function Testimonials({ items, background }: { items: Testimonial[]; background?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const section = useRef<HTMLElement>(null);
  const running = auto && visible && !held && pages > 1;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setAuto(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
      setPage(Math.round(el.scrollLeft / el.clientWidth));
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { el.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [items.length]);

  const go = (i: number) => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: "smooth" });
  const next = () => go((page + 1) % pages);

  return (
    <section ref={section} aria-labelledby="feedback-h" className="relative isolate overflow-hidden bg-evin-navy text-white">
      {background && <Image src={background} alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_35%] opacity-60 mix-blend-luminosity" />}
      {/* Large faint quotation mark and a soft orange glow, so the band reads as more than a flat colour */}
      <svg aria-hidden viewBox="0 0 22 18" className="pointer-events-none absolute -right-10 -top-6 -z-10 h-[340px] w-[420px] text-white opacity-[0.05] md:right-10"><path fill="currentColor" d="M0 18V10Q0 3 7 0l1.6 2.5Q4.6 4.6 4.6 8.5H9V18zm13 0V10q0-7 7-10l1.6 2.5q-4 2.1-4 6H22V18z" /></svg>
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(226,150,47,.18),transparent_65%)]" />
      <div aria-hidden className={`absolute inset-0 -z-10 ${background ? "bg-[linear-gradient(100deg,rgba(12,31,61,.96)_0%,rgba(12,31,61,.88)_55%,rgba(12,31,61,.78)_100%)]" : "bg-[radial-gradient(ellipse_at_top_right,#123a6e_0%,transparent_60%),radial-gradient(ellipse_at_bottom_left,#0a2a55_0%,transparent_55%)]"}`} />

      <div className="mx-auto max-w-site px-6 py-24 md:px-10 md:py-32">
        <div className="max-w-[1080px] lg:mx-auto">
          <p className="text-[15px] font-semibold text-evin-orange">Feedback</p>
          <h2 id="feedback-h" className="mt-3 font-display text-[36px] font-bold leading-tight md:text-[50px]">What Students Say</h2>

          <ul ref={track} tabIndex={0} aria-label="Testimonials"
            onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
            onTouchStart={() => setHeld(true)} onTouchEnd={() => setTimeout(() => setHeld(false), 4000)}
            onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
            className="-mx-6 mt-10 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] focus-visible:outline-none md:mt-14 [&::-webkit-scrollbar]:hidden">
            {items.map((t, i) => (
              <li key={i} className="w-full shrink-0 snap-start px-6 pt-8 lg:w-1/2">
                <figure className="grid grid-cols-[76px_1fr] gap-8 sm:grid-cols-[104px_1fr] sm:gap-12">
                  <div className="relative h-[76px] w-[76px] sm:h-[104px] sm:w-[104px]">
                    <div className="h-full w-full overflow-hidden rounded-full border-[3px] border-white bg-evin-blue">
                      {t.photo
                        ? <Image src={t.photo} alt="" width={208} height={208} className="h-full w-full object-cover" />
                        : <span className="flex h-full w-full items-center justify-center font-display text-[24px] text-white/90 sm:text-[30px]">{initials(t.name)}</span>}
                    </div>
                    <span aria-hidden className="absolute -right-4 -top-4 flex h-10 w-10 items-center sm:-right-6 sm:-top-6 sm:h-[52px] sm:w-[52px] justify-center rounded-full bg-evin-orange text-evin-navy [&>svg]:w-4 sm:[&>svg]:w-[22px]">
                      <svg width="22" height="18" viewBox="0 0 22 18" fill="currentColor"><path d="M0 18V10Q0 3 7 0l1.6 2.5Q4.6 4.6 4.6 8.5H9V18zm13 0V10q0-7 7-10l1.6 2.5q-4 2.1-4 6H22V18z" transform="rotate(180 11 9)" /></svg>
                    </span>
                  </div>
                  <div>
                    <blockquote className="text-[15px] leading-[1.7] text-white/90 sm:text-[16px]">{t.quote}</blockquote>
                    <figcaption className="mt-6">
                      <span className="block text-[16px] font-semibold text-white">{t.name}</span>
                      <span className="mt-1 block text-[14px] text-white/75">{t.role}</span>
                    </figcaption>
                  </div>
                </figure>
              </li>
            ))}
          </ul>

          {/* Row is always rendered (dots appear once measured) so the section height doesn't jump after load and break #anchor jumps below it. */}
          {items.length > 1 && <div className="mt-16 flex h-6 justify-center gap-3" role="group" aria-label="Choose testimonials">
            {pages > 1 && Array.from({ length: pages }, (_, i) => (
                <button key={i} type="button" onClick={() => go(i)} aria-label={`Show testimonials ${i + 1} of ${pages}`} aria-current={page === i}
                  className="flex h-6 items-center justify-center px-1">
                  {page === i
                    ? <span className="relative h-3 w-10 overflow-hidden rounded-full bg-white/25">
                        <span key={page} className="fb-fill absolute inset-y-0 left-0 w-full rounded-full bg-evin-orange" data-running={running || undefined}
                          style={{ animationDuration: `${AUTO_MS}ms` }} onAnimationEnd={next} />
                      </span>
                    : <span className="h-3 w-3 rounded-full bg-white/35 transition-colors hover:bg-white/60" />}
                </button>
              ))}
          </div>}
        </div>
      </div>
    </section>
  );
}
