import type { Metadata } from "next";
import Link from "next/link";
import { Btn, CtaBand, Eyebrow, wrap } from "@/components/ui";
import { InsightsBrowser } from "@/components/InsightsBrowser";
import { FRAMEWORKS } from "@/lib/content";
import { formatInsightDate, published } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Research & Insights",
  description: "Independent reviews, case studies and organisational assessments from Evin School of Management, applying Evin's frameworks to real organisations.",
  alternates: { canonical: "/insights" },
};

const STEPS = [
  { t: "Desk-based review", d: "We study the organisation's published disclosures: audited accounts, sustainability reporting and interim results." },
  { t: "Assessed against Evin's frameworks", d: "Findings are tested against Evin's growth, leadership and Inclusive Green Growth frameworks." },
  { t: "An independent opinion", d: "We publish a balanced third-party view. Client work appears only with the client's consent, or anonymised." },
];

export default function Insights() {
  const items = published();
  const featured = items[0];

  return (
    <>
      {/* Opening */}
      <section className="relative isolate overflow-hidden border-b border-evin-line bg-evin-paper">
        <div aria-hidden className="hero-dots pointer-events-none absolute bottom-0 left-0 -z-10 hidden h-[60%] w-[40%] lg:block" />
        <div className={`${wrap} grid items-center gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16`}>
          <div className="rise">
            <Eyebrow className="mb-7">Research &amp; insights</Eyebrow>
            <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-[-0.02em] text-evin-navy md:text-[56px]">
              Research that informs every decision <span className="text-evin-blue">we teach.</span>
            </h1>
            <p className="mt-7 max-w-[54ch] text-[17px] leading-relaxed text-evin-muted">
              Independent reviews, case studies and organisational assessments that apply Evin&apos;s frameworks to real organisations.
            </p>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-evin-line pt-7">
              {[[String(items.length), items.length === 1 ? "publication" : "publications"], [String(FRAMEWORKS.length), "proprietary frameworks"], ["100%", "published with consent"]].map(([v, k]) => (
                <div key={k} className="flex flex-col">
                  <dt className="order-2 mt-1 text-[13px] text-evin-soft">{k}</dt>
                  <dd className="font-display text-[32px] font-bold leading-none text-evin-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {featured && (
            <article className="rise rise-2 group relative isolate overflow-hidden rounded-[26px] bg-evin-navy p-8 text-white shadow-[0_40px_80px_-40px_rgba(12,31,61,.6)] md:p-10">
              <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_100%_0%,rgba(11,79,156,.6),transparent_70%)]" />
              <svg aria-hidden viewBox="0 0 320 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-40 w-full">
                {[30, 44, 40, 58, 52, 70, 66, 88].map((h, k) => <rect key={k} x={14 + k * 38} y={120 - h} width="22" height={h} rx="3" fill="#fff" fillOpacity={0.04 + k * 0.012} />)}
              </svg>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[.14em]">
                  <span className="h-2 w-2 rounded-full bg-evin-orange" />Latest {featured.type.toLowerCase()}
                </span>
                <time dateTime={featured.date} className="text-[13px] font-semibold text-[#C9D6EE]">{formatInsightDate(featured.date)}</time>
              </div>
              <p className="mt-12 text-[12px] font-semibold uppercase tracking-[.14em] text-evin-orange">{featured.industry}</p>
              <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.15] md:text-[34px]">{featured.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#C9D6EE]">{featured.summary}</p>
              {featured.href && <div className="mt-9"><Btn href={featured.href} variant="orange">Read the review</Btn></div>}
            </article>
          )}
        </div>
      </section>

      {/* Library */}
      <section id="library" className="scroll-mt-32 bg-white">
        <div className={`${wrap} py-20 md:py-24`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-5">The library</Eyebrow>
              <h2 className="font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">All publications.</h2>
            </div>
            <p className="max-w-[380px] text-[15px] leading-relaxed text-evin-muted">Filter by type or search by organisation. New reviews are added as they are approved for publication.</p>
          </div>
          <InsightsBrowser items={items} />
        </div>
      </section>

      {/* Method */}
      <section className="relative isolate overflow-hidden bg-evin-navy text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgba(11,79,156,.45),transparent_70%)]" />
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <Eyebrow tone="light" className="mb-5">How we review</Eyebrow>
              <h2 className="max-w-[20ch] font-display text-[34px] font-bold leading-[1.1] md:text-[44px]">Independent, evidence-led, framework-based.</h2>
            </div>
          </div>
          <ol className="mt-14 grid divide-y divide-white/10 overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-y-0">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative p-8 md:p-10">
                <span aria-hidden className="journey-num journey-num-dark absolute right-6 top-4 font-display text-[96px] font-bold leading-none">0{i + 1}</span>
                <span aria-hidden className="mb-6 block h-[3px] w-10 bg-evin-orange" />
                <h3 className="font-display text-[22px] font-bold">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#B7C6E0]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Frameworks used */}
      <section className="bg-evin-paper">
        <div className={`${wrap} py-20 md:py-24`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-5">The lens behind every review</Eyebrow>
              <h2 className="font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">Evin&apos;s frameworks.</h2>
            </div>
            <Link href="/#frameworks" className="text-[15px] font-semibold text-evin-blue underline decoration-evin-blue/30 underline-offset-[6px] hover:decoration-evin-blue">See how they work →</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORKS.map((f) => (
              <li key={f.id} className="rounded-[18px] border border-evin-line bg-white p-7">
                <span className="font-display text-[28px] font-bold text-evin-orange">{f.numeral}</span>
                <h3 className="mt-4 font-display text-[19px] font-bold leading-snug text-evin-navy">{f.title}</h3>
                <p className="mt-2 text-[13px] text-evin-soft">{f.kicker}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand eyebrow="Work with Evin" title="Request an independent review or assessment." text="Evin assesses organisations against its growth, leadership and IGG frameworks. Contact us to discuss a review for your organisation." href="/contact" label="Contact Evin" />
    </>
  );
}
