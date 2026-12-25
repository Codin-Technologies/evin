import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CtaBand, Eyebrow, PageHero, Section, TextLink, wrap } from "@/components/ui";
import { MaturityDiagram, PracticesDiagram, PyramidDiagram, WheelDiagram, WheelLegend } from "@/components/Diagrams";
import { BOOKS, FRAMEWORKS, FOUNDER } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frameworks",
  description: "Evin's frameworks: the Pyramid of Growth and Effectiveness, Normative Decision-Making, the Four Practices of Distributed Leadership and the Wheel of Leadership Effectiveness.",
  alternates: { canonical: "/about/frameworks" },
};

const fw = (id: string) => FRAMEWORKS.find((f) => f.id === id)!;

function Framework({ id, children, figure, flip = false, bg = "bg-white" }: { id: string; children: ReactNode; figure: ReactNode; flip?: boolean; bg?: string }) {
  const f = fw(id);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-28 border-t border-evin-line ${bg}`}>
      <div className={`${wrap} grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2 lg:gap-20`}>
        <div className={flip ? "lg:order-2" : ""}>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-[48px] font-light leading-none text-evin-orange">{f.numeral}</span>
            <span className="text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">{f.kicker}</span>
          </div>
          <h2 id={`${id}-h`} className="mt-6 font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">{f.title}</h2>
          <div className="mt-6 space-y-5 text-[17px] leading-[1.75] text-evin-muted">{children}</div>
        </div>
        <div className={flip ? "lg:order-1" : ""}>{figure}</div>
      </div>
    </section>
  );
}

export default function Frameworks() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About Evin" }, { href: "/about/frameworks", label: "Frameworks" }]}
        eyebrow="New knowledge-based theories, models and frameworks"
        title="Four frameworks that turn decision-making into growth."
        text={`Developed by ${FOUNDER.name} through more than two decades of research and practice, these frameworks inform every Evin mentoring session, retreat and decision lab.`}>
        <nav aria-label="Frameworks on this page">
          <ol className="grid gap-px overflow-hidden rounded-2xl bg-evin-line sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORKS.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="flex h-full gap-3 bg-white p-5 transition-colors hover:bg-evin-paper">
                  <span className="font-display text-evin-orange">{f.numeral}</span>
                  <span className="font-display text-[17px] leading-snug text-evin-navy">{f.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      <Framework id="pyramid" figure={<figure className="rounded-2xl bg-evin-paper p-6 md:p-10"><PyramidDiagram className="h-auto w-full" /><figcaption className="mt-4 text-center text-[13px] text-evin-soft">© Edward Gerald Ndilanha, 2010</figcaption></figure>}>
        <p>The Pyramid of Growth and Effectiveness is a normative framework with four hierarchies of growth, mapped against the level of impact, influence and performance. It shows how personal, professional, career, organisational and community goals are achieved.</p>
        <p>Growth begins with moral values and cultural competence, built on knowledge, skills and ideas. It rises through core shared values expressed in services, products and solutions, to position and recognition, and finally to growth and reward.</p>
        <p className="border-l-2 border-evin-orange pl-5 text-evin-ink"><strong>Executive use:</strong> assess where growth is constrained and target interventions precisely at that level.</p>
      </Framework>

      <Framework id="maturity" flip bg="bg-evin-paper" figure={<div className="rounded-2xl bg-white p-6 md:p-10"><MaturityDiagram className="h-auto w-full" /></div>}>
        <p>A normative framework for analysing the maturity of knowledge, values and behaviour across four specified contexts. As maturity rises, the level of control falls and the level of delegation rises.</p>
        <ul className="grid gap-px overflow-hidden rounded-xl bg-evin-line sm:grid-cols-2">
          {[["Engaging", "Entry, orientation and shared understanding."], ["Developing", "Capability building and guided practice."], ["Enabling", "Autonomy within clear accountability."], ["Empowering", "Self-directed leadership for systemic impact."]].map(([t, d]) => (
            <li key={t} className="bg-white p-5"><span className="block font-display text-[20px] text-evin-navy">{t}</span><span className="mt-1 block text-[15px]">{d}</span></li>
          ))}
        </ul>
      </Framework>

      <section id="practices" aria-labelledby="practices-h" className="scroll-mt-28 border-t border-evin-line bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-[48px] font-light leading-none text-evin-orange">{fw("practices").numeral}</span>
                <span className="text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">{fw("practices").kicker}</span>
              </div>
              <h2 id="practices-h" className="mt-6 font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">{fw("practices").title}</h2>
            </div>
            <p className="text-[17px] leading-[1.75] text-evin-muted">Coupled with the maturity framework, the four practices make decision-making multi-stakeholder, multi-level and multi-dimensional. Together they describe how managers and leaders contribute to growth and effectiveness.</p>
          </div>
          <PracticesDiagram className="mt-14" />
        </div>
      </section>

      <Framework id="wheel" flip bg="bg-evin-paper" figure={<div className="rounded-2xl bg-white p-6 md:p-10"><WheelDiagram className="mx-auto h-auto w-full max-w-[520px]" /></div>}>
        <p>A governance compass for inclusive green growth. Six leadership and decision-making principles — tolerance, engaging, developing, enabling, empowering and trust — surround Inclusive Green Growth (IGG) at the centre.</p>
        <p>They connect to outcomes at every level: individual effectiveness, profitability, systemic effectiveness and community social impact.</p>
        <div className="pt-4"><WheelLegend /></div>
      </Framework>

      <Section bg="navy" eyebrow="Books by Dr Ndilanha" title="Learn the frameworks in depth."
        intro={<>Digital editions are available from Evin. To order, email <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Book order")}`} className="text-white underline underline-offset-4">{SITE.email}</a>.</>}>
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {BOOKS.map((b) => (
            <li key={b.title} className="flex flex-col bg-evin-navy p-8 md:p-10">
              <span className="text-[12px] font-semibold uppercase tracking-[.16em] text-[#AFC2E2]">{b.format} edition</span>
              <span className="mt-5 flex-1 font-display text-[26px] font-bold leading-snug">{b.title}</span>
              <span className="mt-6 border-t border-white/10 pt-5 text-[15px] text-[#C9D6EE]">{FOUNDER.name} · <span className="font-semibold text-white">{b.price}</span></span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Eyebrow className="mb-5">In practice</Eyebrow>
            <h2 className="font-display text-[32px] font-bold leading-tight text-evin-navy md:text-[42px]">See the Wheel applied to Tanzanian organisations.</h2>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-evin-muted">Evin&apos;s independent reviews assess published disclosures against the IGG framework.</p>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <TextLink href="/insights">Read the research</TextLink>
            <Link href="/about" className="text-[15px] text-evin-soft underline underline-offset-4 hover:text-evin-navy">About the founder</Link>
          </div>
        </div>
      </Section>

      <CtaBand title="Apply the frameworks to your own organisation." href="/programmes" label="Explore programmes" secondary={{ href: "/contact", label: "Contact us" }} />
    </>
  );
}
