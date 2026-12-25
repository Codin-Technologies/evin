import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, Eyebrow, wrap } from "@/components/ui";
import { FOUNDER, FRAMEWORKS, STATS } from "@/lib/content";
import { NAV, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Evin",
  description: `Founded in ${SITE.founded}, Evin School of Management is an independent centre for research on organisational development and work-based learning in Dar es Salaam, Tanzania.`,
  alternates: { canonical: "/about" },
};

/** The motto, split into its two halves, each tied to what Evin's mission promises. */
const PILLARS = [
  { n: "01", t: "Integrity of heart", d: "Leaders who retain what matters: people, values and impact. Character that earns trust inside the organisation and across the community." },
  { n: "02", t: "Skillfulness of hands", d: "Leaders who deliver growth and ensure succession. The management capability to turn strategy into decisions, and decisions into results." },
];

const BECOME = ["Strong", "Resilient", "Effective", "Impactful", "Influential"];

const label = "text-[12px] font-semibold uppercase tracking-[.18em]";

export default function About() {
  const more = NAV.find((n) => n.children)!.children!.filter((c) => c.href !== "/about");
  const years = new Date().getFullYear() - SITE.founded;
  const ld = { "@context": "https://schema.org", "@type": "Person", name: FOUNDER.name, jobTitle: FOUNDER.role, worksFor: { "@type": "EducationalOrganization", name: SITE.name, url: SITE.url } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Opening */}
      <section className="relative overflow-hidden border-b border-evin-line bg-evin-paper">
        <div className={`${wrap} grid gap-12 pb-20 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16`}>
          <div className="rise">
            <Eyebrow className="mb-7">About Evin · Est. {SITE.founded}</Eyebrow>
            <h1 className="max-w-[16ch] font-display text-[44px] font-bold leading-[1.03] tracking-[-0.02em] text-evin-navy md:text-[72px]">
              Developing managers and leaders <span className="text-evin-blue">since {SITE.founded}.</span>
            </h1>
            <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-evin-muted md:text-xl">
              {SITE.name} is an independent centre for research on organisational development and work-based learning, based in Dar es Salaam and working across Africa.
            </p>
          </div>
          <div aria-hidden className="rise rise-2 relative hidden select-none lg:block">
            <span className="about-years block text-right font-display text-[280px] font-bold leading-[0.78] tracking-[-0.04em]">{years}</span>
            <span className={`${label} mt-5 block text-right text-evin-amber`}>Years of leadership development</span>
          </div>
        </div>
      </section>

      {/* Purpose + figures */}
      <section className="bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
            <div>
              <Eyebrow className="mb-5">Our purpose</Eyebrow>
              <h2 className="max-w-[16ch] font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[46px]">Stronger people, organisations and communities.</h2>
            </div>
            <div className="space-y-5 text-[17px] leading-relaxed text-evin-muted md:text-lg">
              <p className="font-display text-[22px] leading-snug text-evin-navy md:text-[26px]">We support growth and expansion, succession planning and staff retention by strengthening the leadership and management capabilities organisations need.</p>
              <p>Evin works with individuals, organisations and communities to help them become stronger, more resilient, effective, impactful and influential. We do this by strengthening governance structures, clarifying roles, improving the flow of information and building effective decision-making systems.</p>
            </div>
          </div>

          <dl className="mt-20 grid grid-cols-2 gap-y-12 border-t border-evin-navy/80 pt-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className={`flex flex-col px-1 lg:px-8 ${i > 0 ? "lg:border-l lg:border-evin-line" : "lg:pl-0"}`}>
                <dt className={`${label} order-2 mt-4 text-evin-soft`}>{s.label}</dt>
                <dd className="font-display text-[52px] font-light leading-none tracking-[-0.02em] text-evin-navy md:text-[68px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Motto */}
      <section aria-labelledby="motto" className="relative overflow-hidden bg-evin-navy text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(11,79,156,.45),transparent_70%)]" />
        <div className={`${wrap} relative py-24 md:py-32`}>
          <div className="mx-auto max-w-[980px] text-center">
            <Eyebrow tone="light" className="mb-10 justify-center">Our guiding principle</Eyebrow>
            <svg aria-hidden width="52" height="40" viewBox="0 0 44 34" className="mx-auto mb-8 text-evin-orange"><path fill="currentColor" d="M0 34V20Q0 6 14 0l3 5q-8 4-8 12h8v17zm25 0V20q0-14 14-20l3 5q-8 4-8 12h8v17z" /></svg>
            <h2 id="motto" className="font-display text-[40px] font-light leading-[1.08] tracking-[-0.01em] md:text-[68px]">
              Integrity of <em className="font-bold not-italic text-evin-orange">heart</em> and skillfulness of <em className="font-bold not-italic text-evin-orange">hands.</em>
            </h2>
          </div>

          <div className="mx-auto mt-20 grid max-w-[1080px] border-t border-white/15 md:grid-cols-2">
            {PILLARS.map((p, i) => (
              <div key={p.n} className={`relative pt-10 md:pt-12 ${i === 0 ? "pb-12 md:pb-0 md:pr-14" : "border-t border-white/15 pt-12 md:border-l md:border-t-0 md:pl-14"}`}>
                <span aria-hidden className="journey-num journey-num-dark absolute right-0 top-6 font-display text-[110px] font-bold leading-none md:right-6">{p.n}</span>
                <span aria-hidden className="mb-6 block h-[3px] w-10 bg-evin-orange" />
                <h3 className="font-display text-[26px] font-bold md:text-[30px]">{p.t}</h3>
                <p className="mt-4 max-w-[42ch] text-[17px] leading-relaxed text-[#B7C6E0]">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-evin-paper">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid gap-16 md:grid-cols-2 md:gap-0">
            {[
              ["Our vision", "To develop managers and leaders with integrity of heart and skillfulness of hands, able to address growth and expansion, succession and retention."],
              ["Our mission", "To develop managers and leaders who can deliver growth, ensure succession and retain what matters: people, values and impact."],
            ].map(([k, v], i) => (
              <div key={k} className={i === 0 ? "md:pr-14" : "md:border-l md:border-evin-line md:pl-14"}>
                <Eyebrow className="mb-7">{k}</Eyebrow>
                <p className="font-display text-[26px] font-light leading-[1.3] text-evin-navy md:text-[32px]">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 border-t border-evin-line pt-10">
            <h3 className={`${label} mb-8 text-evin-soft`}>What we help organisations become</h3>
            <ol className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
              {BECOME.map((q, i) => (
                <li key={q} className="group">
                  <span className="block font-display text-[13px] font-semibold tracking-[.14em] text-evin-orange">0{i + 1}</span>
                  <span className="mt-2 block font-display text-[28px] font-bold text-evin-navy md:text-[34px]">{q}</span>
                  <span aria-hidden className="mt-3 block h-px w-8 bg-evin-navy/25 transition-all duration-500 group-hover:w-20 group-hover:bg-evin-orange" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="scroll-mt-32 bg-white">
        <div className={`${wrap} grid gap-14 py-20 md:py-28 lg:grid-cols-[400px_1fr] lg:gap-20`}>
          <div className="lg:sticky lg:top-36 lg:self-start">
            <div className="relative isolate">
              <Image src={FOUNDER.photo} alt={`${FOUNDER.name}, founder of ${SITE.name}`} width={803} height={576} sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[4/5] w-full rounded-2xl object-cover object-[60%_30%]" />
              <span aria-hidden className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl border border-evin-orange/60" />
            </div>
            <div className="mt-8 border-t border-evin-line pt-5">
              <div className="font-display text-[22px] font-bold text-evin-navy">{FOUNDER.name}</div>
              <div className="mt-1 text-[14px] text-evin-soft">{FOUNDER.credentials}</div>
              <div className="mt-1 text-[14px] text-evin-soft">{FOUNDER.specialism}</div>
            </div>
          </div>
          <div>
            <Eyebrow className="mb-5">Our founder</Eyebrow>
            <h2 className="font-display text-[38px] font-bold leading-[1.06] text-evin-navy md:text-[54px]">{FOUNDER.name}</h2>
            <p className="mt-3 text-lg font-semibold text-evin-amber">{FOUNDER.role}</p>
            <p className="mt-8 border-l-2 border-evin-orange pl-6 font-display text-[22px] font-light leading-snug text-evin-navy md:text-[27px]">{FOUNDER.summary}</p>

            <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-evin-line pt-10 md:grid-cols-2">
              {[["Core expertise", FOUNDER.expertise], ["Experience", FOUNDER.experience], ["Development outcomes", FOUNDER.outcomes], ["Research focus", FOUNDER.research]].map(([t, d]) => (
                <div key={t}>
                  <h3 className="mb-3 text-[15px] font-bold text-evin-navy">{t}</h3>
                  <p className="leading-relaxed text-evin-muted">{d}</p>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <h3 className={`${label} mb-4 text-evin-soft`}>Frameworks developed through his research</h3>
              <ul className="border-t border-evin-line">
                {FRAMEWORKS.map((f) => (
                  <li key={f.id} className="border-b border-evin-line">
                    <Link href="/#frameworks" className="group flex items-baseline gap-5 py-5">
                      <span className="w-8 font-display font-bold text-evin-orange">{f.numeral}</span>
                      <span className="flex-1 font-display text-[20px] font-semibold text-evin-navy transition-colors group-hover:text-evin-blue md:text-[22px]">{f.title}</span>
                      <span aria-hidden className="text-evin-blue opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2">
              {FOUNDER.fields.map((f) => <li key={f} className="rounded-full border border-evin-line px-4 py-2 text-[13px] font-semibold text-evin-muted">{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* More about Evin */}
      <section className="border-t border-evin-line bg-evin-paper">
        <div className={`${wrap} py-20 md:py-24`}>
          <Eyebrow className="mb-5">More about Evin</Eyebrow>
          <h2 className="font-display text-[32px] font-bold text-evin-navy md:text-[40px]">Explore how we work.</h2>
          <ul className="mt-12 grid border-t border-evin-navy/80 md:grid-cols-3">
            {more.map((c, i) => (
              <li key={c.href} className={`border-b border-evin-line md:border-b-0 ${i > 0 ? "md:border-l md:border-evin-line" : ""}`}>
                <Link href={c.href} className={`group flex h-full flex-col py-8 md:px-8 md:py-10 ${i === 0 ? "md:pl-0" : ""}`}>
                  <span className="font-display text-[13px] font-semibold tracking-[.14em] text-evin-orange">0{i + 1}</span>
                  <span className="mt-3 font-display text-[26px] font-bold text-evin-navy transition-colors group-hover:text-evin-blue">{c.label}</span>
                  {c.description && <span className="mt-2 leading-relaxed text-evin-muted">{c.description}</span>}
                  <span aria-hidden className="mt-6 text-evin-blue transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Find the pathway that fits you." text="Three programmes for graduates, managers and executives, delivered virtually and across Tanzania." href="/#pathways" label="View programmes" secondary={{ href: "/contact", label: "Contact us" }} />
    </>
  );
}
