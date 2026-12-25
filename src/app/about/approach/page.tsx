import type { Metadata } from "next";
import { CtaBand, Eyebrow, Facts, PageHero, Section, TextLink } from "@/components/ui";
import { EXPERIENCES } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "Evin's delivery model: five experiences of work-based, peer-powered learning — mentoring, retreats, strategy and visioning, reflection and team labs.",
  alternates: { canonical: "/about/approach" },
};

const FORMATS = ["Face-to-face sessions", "Virtual live-online learning", "Self-paced learning", "Faculty-led sessions", "Discussion groups", "Executive coaching", "Practical assignments", "Work-based projects"];

export default function Approach() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About Evin" }, { href: "/about/approach", label: "Our Approach" }]}
        eyebrow="Delivery model · Curriculum and work-based learning"
        title="Five experiences. One growth journey."
        text="Evin's delivery is not classroom-first. It is work-based, peer-powered and driven by a destination, designed for busy executives in Tanzania and across Africa." />

      <Section>
        <div className="mb-16 grid gap-8 rounded-2xl bg-evin-paper p-8 md:grid-cols-[auto_1fr] md:items-center md:p-12">
          <span className="font-display text-[40px] font-bold leading-tight text-evin-orange md:text-[52px]">Mentoring with a destination.</span>
          <p className="text-lg leading-relaxed text-evin-muted">Each experience is tailored to the executive but designed with a destination in mind: measurable growth, readiness for succession and impact on retention.</p>
        </div>

        <ol className="border-t border-evin-navy/80">
          {EXPERIENCES.map((x, i) => (
            <li key={x.n} id={`experience-${i + 1}`} className="grid gap-6 border-b border-evin-line py-12 md:grid-cols-[100px_1fr_1fr] md:gap-12">
              <div className="flex items-baseline gap-3 md:block">
                <span className="font-display text-[44px] font-semibold leading-none text-evin-orange">{x.n}</span>
                <span className="text-[12px] font-semibold uppercase tracking-[.14em] text-evin-soft md:mt-3 md:block">{i + 1} of 5</span>
              </div>
              <div>
                <h2 className="font-display text-[32px] font-bold leading-tight text-evin-navy md:text-[38px]">{x.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-evin-muted">{x.text}</p>
              </div>
              <Facts items={[{ k: "Rhythm", v: x.meta[0] }, { k: "Format", v: x.meta[1] }, { k: "Setting", v: x.meta[2] }]} />
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="navy" eyebrow="Advanced Strategic Management and Leadership Decision-Making" title="Learning that is measured by what it changes at work.">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {[
            ["60 credit hours", "Participants can earn a 60 credit-hour award after the blended learning sessions and a work-based project lasting six to twelve months."],
            ["Real challenges", "Work-based projects and assignments address significant challenges in participants' own projects, programmes, organisations, businesses or institutions."],
            ["Organisational value", "Projects aim to deliver measurable value: cost savings, improved efficiency or productivity, more revenue or customers, or lives saved."],
          ].map(([t, d]) => (
            <div key={t} className="bg-evin-navy p-8 md:p-10">
              <h3 className="font-display text-[28px] font-bold">{t}</h3>
              <p className="mt-4 leading-relaxed text-[#C9D6EE]">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <h3 className="font-display text-[26px] text-white">Indicative project values</h3>
          <dl className="grid gap-6 sm:grid-cols-3">
            {[["Small", "$100,000+"], ["Medium", "$500,000+"], ["Large", "$1,000,000+"]].map(([k, v]) => (
              <div key={k} className="border-t border-evin-orange pt-4">
                <dt className="text-[13px] font-semibold uppercase tracking-[.14em] text-[#AFC2E2]">{k} projects</dt>
                <dd className="mt-2 font-display text-[26px] font-light md:text-[34px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section eyebrow="How you learn" title="Blended, flexible and in your language.">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-evin-line sm:grid-cols-2">
            {FORMATS.map((f) => <li key={f} className="bg-white px-6 py-5 font-display text-[20px] text-evin-navy">{f}</li>)}
          </ul>
          <div>
            <Facts items={[
              { k: "Languages", v: SITE.languages },
              { k: "Where", v: "Virtually, and in Dar es Salaam, Arusha, Zanzibar and Mombasa" },
              { k: "Cohort size", v: "Up to 10 leaders" },
              { k: "Who", v: "Graduates, managers, executives and board members" },
            ]} />
          </div>
        </div>
      </Section>

      <Section bg="stone">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <Eyebrow className="mb-5">For organisations</Eyebrow>
            <h2 className="font-display text-[32px] font-bold leading-tight text-evin-navy md:text-[42px]">Bring the decision lab to your team.</h2>
            <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-evin-muted">Team experiences take Evin&apos;s strategic management and leadership decision lab on-site, so your managers and leaders share the same concepts and your organisation improves as a system. Contact us to discuss your organisation&apos;s needs.</p>
          </div>
          <div className="md:justify-self-end"><TextLink href="/contact">Discuss training for your organisation</TextLink></div>
        </div>
      </Section>

      <CtaBand title="Choose your pathway." href="/programmes" label="View programmes" secondary={{ href: "/contact", label: "Contact us" }} />
    </>
  );
}
