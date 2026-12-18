import Link from "next/link";
import type { ReactNode } from "react";
import { TBC } from "@/lib/site";

export const wrap = "mx-auto w-full px-6 md:px-[50px]";

export function Section({ id, title, children, bg = "white" }: { id?: string; title?: string; children: ReactNode; bg?: "white" | "tint" | "tint2" }) {
  const bgc = { white: "bg-white", tint: "bg-evin-tint", tint2: "bg-evin-tint2" }[bg];
  return (
    <section id={id} className={bgc}>
      <div className={`${wrap} py-16`}>
        {title && <h2 className="mb-6 font-display text-3xl font-bold text-evin-blue">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <section className="bg-evin-blue text-white">
      <div className={`${wrap} py-16`}>
        {eyebrow && <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-orange">{eyebrow}</div>}
        <h1 className="mb-5 font-display text-4xl font-extrabold leading-tight md:text-[44px]">{title}</h1>
        {text && <p className="mb-7 max-w-[740px] text-lg leading-relaxed text-[#DCE6F7]">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function Btn({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "orange" | "outline" | "navy" }) {
  const v = {
    primary: "bg-evin-blue text-white",
    orange: "bg-evin-orange text-evin-navy",
    outline: "border-2 border-white text-white",
    navy: "bg-evin-navy text-white",
  }[variant];
  return <Link href={href} className={`inline-block rounded-lg px-6 py-3.5 font-semibold transition hover:opacity-90 ${v}`}>{children}</Link>;
}

export function Grid({ min = 240, children }: { min?: number; children: ReactNode }) {
  return <div className="grid gap-5" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}>{children}</div>;
}

export function Card({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl border border-evin-line border-t-[5px] border-t-evin-orange bg-white p-5">
      <div className="font-display text-[19px] font-bold text-evin-blue">{title}</div>
      {children && <div className="mt-1.5 text-[15px] leading-relaxed text-evin-muted">{children}</div>}
    </div>
  );
}

export function Placeholder({ title, note = TBC }: { title: string; note?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#B7C3DA] bg-white p-5">
      <div className="mb-1.5 font-display text-[17px] font-bold text-evin-blue">{title}</div>
      <div className="text-[15px] text-evin-soft">{note}</div>
    </div>
  );
}

export function Check() {
  return (
    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-evin-orange" aria-hidden>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#14284B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
  );
}

export function Split({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children: ReactNode }) {
  return (
    <section className="bg-evin-tint2">
      <div className={`${wrap} grid items-center gap-12 py-[72px] md:grid-cols-2`}>
        <div>
          <div className="mb-3 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-amber">{eyebrow}</div>
          <h2 className="mb-4 font-display text-[34px] font-bold leading-tight text-evin-blue">{title}</h2>
          <p className="text-[17px] leading-[1.7] text-evin-muted">{text}</p>
        </div>
        <div className="grid gap-3">{children}</div>
      </div>
    </section>
  );
}

export function Steps({ title, eyebrow, steps }: { title: string; eyebrow?: string; steps: { t: string; d: string }[] }) {
  return (
    <section className="bg-evin-navy">
      <div className={`${wrap} py-[72px]`}>
        {eyebrow && <div className="mb-3 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-orange">{eyebrow}</div>}
        <h2 className="mb-11 font-display text-[34px] font-bold text-white">{title}</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.t} className="relative border-t-[3px] border-evin-orange pt-5">
              <span className="absolute -top-2.5 left-0 h-[17px] w-[17px] rounded-full bg-evin-orange" />
              <div className="mb-3 font-display text-5xl font-extrabold leading-none text-evin-orange">{String(i + 1).padStart(2, "0")}</div>
              <div className="mb-2 font-display text-2xl font-bold text-white">{s.t}</div>
              <div className="leading-relaxed text-[#C9D6EE]">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, text, href, label }: { title: string; text?: string; href: string; label: string }) {
  return (
    <section className="bg-evin-orange">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-14`}>
        <div className="max-w-[720px]">
          <h2 className="font-display text-3xl font-bold text-evin-navy">{title}</h2>
          {text && <p className="mt-2 text-[17px] font-medium text-evin-navy">{text}</p>}
        </div>
        <Btn href={href} variant="navy">{label}</Btn>
      </div>
    </section>
  );
}
