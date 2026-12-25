import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const wrap = "mx-auto w-full max-w-site px-6 md:px-10";

/** The three bars from the Evin logo, used as the brand's signature mark. */
export function Bars({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex items-center gap-[3px] ${className}`}>
      <span className="h-[3px] w-5 -skew-x-[30deg] bg-evin-red" />
      <span className="h-[3px] w-5 -skew-x-[30deg] bg-evin-blue" />
      <span className="h-[3px] w-5 -skew-x-[30deg] bg-evin-orange" />
    </span>
  );
}

export function Eyebrow({ children, tone = "dark", className = "" }: { children: ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[.18em] ${tone === "light" ? "text-[#C9D6EE]" : "text-evin-amber"} ${className}`}>
      <Bars />{children}
    </div>
  );
}

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const c = tone === "light" ? "text-[#C9D6EE]" : "text-evin-soft";
  return (
    <nav aria-label="Breadcrumb" className={`mb-8 text-[13px] ${c}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? <span aria-current="page">{it.label}</span> : <Link href={it.href} className="underline-offset-4 hover:underline">{it.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Page opening: editorial headline on warm paper, or on Evin blue for feature pages. */
export function PageHero({ eyebrow, title, text, children, crumbs, tone = "paper", aside }: {
  eyebrow?: string; title: string; text?: string; children?: ReactNode; crumbs?: Crumb[]; tone?: "paper" | "blue"; aside?: ReactNode;
}) {
  const blue = tone === "blue";
  return (
    <section className={blue ? "bg-evin-deep text-white" : "border-b border-evin-line bg-evin-paper"}>
      <div className={`${wrap} pb-16 pt-12 md:pb-20 md:pt-14`}>
        {crumbs && <Breadcrumbs items={crumbs} tone={blue ? "light" : "dark"} />}
        <div className={aside ? "grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end" : ""}>
          <div className="rise">
            {eyebrow && <Eyebrow tone={blue ? "light" : "dark"} className="mb-6">{eyebrow}</Eyebrow>}
            <h1 className={`max-w-[18ch] font-display text-[44px] font-bold leading-[1.04] tracking-[-0.015em] md:text-[64px] ${blue ? "text-white" : "text-evin-navy"}`}>{title}</h1>
            {text && <p className={`mt-7 max-w-[62ch] text-lg leading-relaxed md:text-xl ${blue ? "text-[#D5E0F2]" : "text-evin-muted"}`}>{text}</p>}
            {children && <div className="mt-9">{children}</div>}
          </div>
          {aside && <div className="rise rise-2">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

type Bg = "white" | "paper" | "stone" | "navy" | "blue" | "tint" | "tint2";
const BG: Record<Bg, string> = {
  white: "bg-white", paper: "bg-evin-paper", stone: "bg-evin-stone", navy: "bg-evin-navy text-white", blue: "bg-evin-deep text-white",
  tint: "bg-evin-paper", tint2: "bg-evin-stone",
};

export function Section({ id, eyebrow, title, intro, children, bg = "white", className = "", headerAside }: {
  id?: string; eyebrow?: string; title?: string; intro?: ReactNode; children?: ReactNode; bg?: Bg; className?: string; headerAside?: ReactNode;
}) {
  const dark = bg === "navy" || bg === "blue";
  return (
    <section id={id} className={`${BG[bg]} scroll-mt-32`}>
      <div className={`${wrap} py-20 md:py-28 ${className}`}>
        {(eyebrow || title) && (
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <div className="max-w-[760px]">
              {eyebrow && <Eyebrow tone={dark ? "light" : "dark"} className="mb-5">{eyebrow}</Eyebrow>}
              {title && <h2 className={`font-display text-[34px] font-bold leading-[1.1] tracking-[-0.01em] md:text-[46px] ${dark ? "text-white" : "text-evin-navy"}`}>{title}</h2>}
              {intro && <div className={`mt-5 text-lg leading-relaxed ${dark ? "text-[#C9D6EE]" : "text-evin-muted"}`}>{intro}</div>}
            </div>
            {headerAside}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function Btn({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "orange" | "outline" | "navy" | "light" | "ghost"; className?: string }) {
  const v = {
    primary: "bg-evin-blue text-white hover:bg-evin-deep",
    navy: "bg-evin-navy text-white hover:bg-evin-deep",
    orange: "bg-evin-orange text-evin-navy hover:bg-[#EDA645]",
    light: "bg-white text-evin-navy hover:bg-evin-paper",
    outline: "border border-current hover:bg-white/10",
    ghost: "border border-evin-navy/25 text-evin-navy hover:border-evin-navy",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors ${v} ${className}`}>
      {children}<Arrow className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function TextLink({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 font-semibold underline decoration-1 underline-offset-[6px] ${tone === "light" ? "text-white decoration-white/40 hover:decoration-white" : "text-evin-blue decoration-evin-blue/30 hover:decoration-evin-blue"}`}>
      {children}<Arrow className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Key facts as a definition list: label on the left, value on the right. */
export function Facts({ items, tone = "dark" }: { items: { k: string; v: ReactNode }[]; tone?: "dark" | "light" }) {
  const line = tone === "light" ? "border-white/15" : "border-evin-line";
  return (
    <dl className={`border-t ${line}`}>
      {items.map((f) => (
        <div key={f.k} className={`grid grid-cols-[minmax(110px,38%)_1fr] gap-4 border-b py-4 ${line}`}>
          <dt className={`text-[13px] font-semibold uppercase tracking-[.12em] ${tone === "light" ? "text-[#AFC2E2]" : "text-evin-soft"}`}>{f.k}</dt>
          <dd className={`text-[16px] leading-snug ${tone === "light" ? "text-white" : "text-evin-ink"}`}>{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CtaBand({ eyebrow = "Begin your journey", title, text, href, label, secondary }: {
  eyebrow?: string; title: string; text?: string; href: string; label: string; secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-evin-navy text-white">
      {/* Pale backdrop: a faded retreat photograph under a navy wash, plus a dashed "growth journey" path. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/images/home/retreat.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_60%] opacity-[0.16] mix-blend-luminosity" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0C1F3D_0%,rgba(12,31,61,.92)_38%,rgba(12,31,61,.55)_100%)]" />
        <svg className="absolute -right-10 bottom-0 h-full w-[62%] min-w-[520px] text-white" viewBox="0 0 800 400" preserveAspectRatio="xMaxYMax meet" fill="none">
          <g opacity=".14" stroke="currentColor">
            <circle cx="640" cy="120" r="70" /><circle cx="640" cy="120" r="140" /><circle cx="640" cy="120" r="210" /><circle cx="640" cy="120" r="280" />
          </g>
          <path d="M40 380 C 220 370, 260 260, 400 250 S 560 170, 640 120" stroke="#E2962F" strokeOpacity=".55" strokeWidth="2" strokeDasharray="6 9" strokeLinecap="round" />
          {[[40, 380], [400, 250], [640, 120]].map(([x, y], i) => (
            <g key={i}><circle cx={x} cy={y} r="14" fill="#E2962F" fillOpacity=".12" /><circle cx={x} cy={y} r="5" fill="#E2962F" fillOpacity={i === 2 ? 0.9 : 0.55} /></g>
          ))}
        </svg>
      </div>
      <div className={`${wrap} grid gap-10 py-20 md:grid-cols-[1.5fr_1fr] md:items-end md:py-24`}>
        <div>
          <Eyebrow tone="light" className="mb-6">{eyebrow}</Eyebrow>
          <h2 className="max-w-[20ch] font-display text-[36px] font-bold leading-[1.1] md:text-[52px]">{title}</h2>
          {text && <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-[#C9D6EE]">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Btn href={href} variant="orange">{label}</Btn>
          {secondary && <Btn href={secondary.href} variant="outline">{secondary.label}</Btn>}
        </div>
      </div>
    </section>
  );
}
