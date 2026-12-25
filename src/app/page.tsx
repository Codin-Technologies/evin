import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Btn, CtaBand, Eyebrow, Section, TextLink, wrap } from "@/components/ui";
import { ClientLogos } from "@/components/ClientLogos";
import { Latest } from "@/components/Latest";
import { RoundtableLogo } from "@/components/Logos";
import { Testimonials } from "@/components/Testimonials";
import { existsSync } from "node:fs";
import path from "node:path";
import { ChallengeCards } from "@/components/ChallengeCards";
import { PathwayJourney } from "@/components/PathwayJourney";
import { FrameworkStack } from "@/components/FrameworkStack";
import { DeliveryExperiences } from "@/components/DeliveryExperiences";
import { CHALLENGES, EVENTS, EXPERIENCES, STATS, eventParts, publishedTestimonials } from "@/lib/content";
import { SITE } from "@/lib/site";

export const revalidate = 86400; // keeps "upcoming" dates current
export const metadata: Metadata = {
  title: { absolute: `${SITE.name} | Management and Leadership Development in Tanzania` },
  alternates: { canonical: "/" },
};

export default function Home() {
  const today = new Date().toISOString().slice(0, 10);
  const testimonials = publishedTestimonials();
  const feedbackBg = existsSync(path.join(process.cwd(), "public/images/feedback-bg.jpg")) ? "/images/feedback-bg.jpg" : "/images/home/mentoring.jpg";
  const upcoming = EVENTS.filter((e) => (e.end ?? e.date) >= today).slice(0, 4);
  const ld = { "@context": "https://schema.org", "@type": "EducationalOrganization", name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.phone, foundingDate: String(SITE.founded), description: SITE.tagline, address: { "@type": "PostalAddress", addressLocality: "Dar es Salaam", addressCountry: "TZ" } };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-evin-paper">
        {/* Quiet backdrop: a soft blue wash and a faint dot grid behind the photographs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(11,79,156,.10),transparent_65%)]" />
          <div className="hero-dots absolute bottom-0 right-0 hidden h-[70%] w-[46%] lg:block" />
        </div>

        <div className={`${wrap} grid items-center gap-16 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-24 xl:gap-20`}>
          {/* Message */}
          <div className="rise min-w-0">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-evin-line bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-evin-navy backdrop-blur">
              <span className="rounded-full bg-evin-navy px-3 py-1 text-[11px] uppercase tracking-[.16em] text-white">Est. {SITE.founded}</span>
              Dar es Salaam, Tanzania
            </div>
            <h1 className="font-display text-[38px] font-bold leading-[1.06] tracking-[-0.025em] text-evin-navy sm:text-[44px] lg:text-[38px] xl:text-[48px] min-[1400px]:text-[50px]">
              Leaders who deliver growth, secure succession and{" "}
              <span className="text-evin-blue">
                retain what{" "}
                <span className="relative inline-block">
                  matters.
                  <svg aria-hidden viewBox="0 0 300 14" preserveAspectRatio="none" className="hero-underline absolute -bottom-1.5 left-0 h-3 w-full text-evin-orange"><path d="M2 10 C 70 2, 160 2, 298 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg>
                </span>
              </span>
            </h1>
            <p className="mt-7 max-w-[56ch] text-[16px] leading-relaxed text-evin-muted md:text-[17px]">
              {SITE.name} is an independent centre for research on organisational development and work-based learning. For two decades we have developed managers and leaders with integrity of heart and skillfulness of hands.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Btn href="/#pathways">Explore the three pathways</Btn>
              <Btn href="/contact" variant="ghost">Talk to Evin</Btn>
            </div>

            {/* Proof */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-evin-line pt-8">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[["/images/home/boardroom.jpg", "object-[88%_22%]"], ["/images/home/mentoring.jpg", "object-[78%_20%]"], ["/images/home/retreat.jpg", "object-[62%_45%]"]].map(([src, pos]) => (
                    <Image key={src} src={src} alt="" width={96} height={96} className={`h-11 w-11 rounded-full object-cover ring-[3px] ring-evin-paper ${pos}`} />
                  ))}
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-evin-orange text-[12px] font-bold text-evin-navy ring-[3px] ring-evin-paper">1k+</span>
                </div>
                <p className="text-[14px] leading-snug text-evin-muted"><span className="block font-display text-[18px] font-bold text-evin-navy">1,000+ leaders</span>trained since {SITE.founded}</p>
              </div>
              <span aria-hidden className="hidden h-10 w-px bg-evin-line xl:block" />
              <p className="text-[14px] leading-snug text-evin-muted"><span className="block font-display text-[18px] font-bold text-evin-navy">200+ organisations</span>private and public sector</p>
            </div>
          </div>

          {/* Photographs + intakes */}
          <div className="rise rise-2 relative mx-auto w-full max-w-[600px] lg:max-w-none">
            <div className="relative ml-auto w-[80%] sm:w-[70%] lg:w-[72%]">
              <div className="overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(12,31,61,.55)]">
                <Image src="/images/home/boardroom.jpg" alt="A leadership workshop with a small cohort of managers in Dar es Salaam" width={896} height={1120} priority
                  sizes="(min-width: 1280px) 440px, (min-width: 1024px) 34vw, 70vw" className="hero-zoom aspect-[5/6] w-full object-cover" />
              </div>
              {/* Retreat photo */}
              <div className="absolute -left-[14%] top-[30%] w-[48%] overflow-hidden rounded-[22px] border-[6px] border-evin-paper shadow-[0_30px_60px_-30px_rgba(12,31,61,.6)] sm:-left-[20%]">
                <Image src="/images/home/retreat.jpg" alt="Executives in a strategy conversation at a coastal retreat" width={1152} height={864} sizes="(min-width: 1024px) 230px, 40vw" className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>

            {/* Intakes */}
            <aside aria-labelledby="intakes" className="relative -mt-16 ml-auto w-[92%] rounded-2xl bg-white p-6 shadow-[0_30px_70px_-34px_rgba(12,31,61,.5)] ring-1 ring-evin-line sm:w-[78%] md:p-7 lg:-mt-28 lg:w-[90%] xl:w-[70%]">
              <div className="flex items-center justify-between gap-4">
                <h2 id="intakes" className="whitespace-nowrap font-display text-[20px] font-bold text-evin-navy">2027 intakes</h2>
                <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#E7F3EC] px-3 py-1 text-[12px] font-semibold text-[#1F6B47]">
                  <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2E8B57] opacity-60 motion-reduce:hidden" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E8B57]" /></span>
                  Registration open
                </span>
              </div>
              <ul className="mt-4 divide-y divide-evin-line border-t border-evin-line">
                {upcoming.slice(0, 3).map((e) => {
                  const d = eventParts(e);
                  return (
                    <li key={e.date + e.title}>
                      <Link href="/#pathways" className="group grid grid-cols-[64px_1fr_auto] items-center gap-4 py-3.5">
                        <span className="rounded-xl bg-evin-paper py-2 text-center">
                          <span className={`block whitespace-nowrap font-display font-bold leading-none text-evin-blue ${e.end ? "text-[15px]" : "text-[19px]"}`}>{d.day}</span>
                          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[.14em] text-evin-soft">{d.month}</span>
                        </span>
                        <span>
                          <span className="block text-[14px] font-semibold leading-snug text-evin-ink transition-colors group-hover:text-evin-blue">{e.title.split(":")[0]}</span>
                          <span className="block text-[12px] text-evin-soft">{e.place}</span>
                        </span>
                        <span aria-hidden className="text-evin-blue opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <ClientLogos />

      {/* The challenge */}
      <Section bg="navy" eyebrow="The organisational challenge" title="Why most growth plans stall without the right leadership system."
        intro="Evin's programmes address three interconnected, board-level needs.">
        <ChallengeCards items={CHALLENGES} />
      </Section>

      {/* Pathways */}
      <Section id="pathways" eyebrow="Evin's signature executive journey" title="Three pathways to executive effectiveness."
        intro="Management courses, leadership development, organisational development and work-based learning, from graduate to board level.">
        <PathwayJourney />
      </Section>

      {/* Delivery model */}
      <Section id="delivery" bg="navy" eyebrow="Delivery model" title="Five experiences. One growth journey."
        intro="Evin's delivery is not classroom-first. It is work-based, peer-powered and destination-driven, designed for busy executives in Tanzania and across Africa."
        headerAside={
          <p className="max-w-[380px] border-l-2 border-evin-orange pl-5 text-[15px] leading-relaxed text-[#C9D6EE]">
            <span className="font-semibold text-white">Mentoring with a destination.</span> Each experience is tailored to the executive, with a destination in mind: measurable growth, succession readiness and retention impact.
          </p>
        }>
        <DeliveryExperiences items={EXPERIENCES} />
      </Section>

      {/* Frameworks */}
      <Section id="frameworks" eyebrow="New knowledge-based theories, models and frameworks" title="Developed by Evin to turn decision-making into growth.">
        <FrameworkStack />
      </Section>

      {/* Impact */}
      <Section eyebrow="Impact and legacy" title="Over 1,000 leaders trained, with interconnected, sustainable outcomes.">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-evin-line lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col bg-white p-7 md:p-9">
              <dt className="order-2 mt-3 text-[15px] leading-snug text-evin-muted">{s.label}</dt>
              <dd className="font-display text-[48px] font-light leading-none text-evin-navy md:text-[64px]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-[80ch] text-lg leading-relaxed text-evin-muted">
          Programmes have contributed to growth and expansion, continuity of succession and retention, translating into organisational effectiveness, profitability, systemic effectiveness and community social impact. Alumni report stronger decision-making, higher trust and measurable improvement in business processes.
        </p>
      </Section>

      {testimonials.length > 0 && <Testimonials items={testimonials} background={feedbackBg} />}

      {/* Roundtable */}
      <section id="roundtable" className="scroll-mt-32 bg-evin-stone">
        <div className={`${wrap} grid items-center gap-12 py-20 md:grid-cols-[300px_1fr] md:gap-16`}>
          <RoundtableLogo className="mx-auto block w-full max-w-[300px] rounded-xl" />
          <div>
            <Eyebrow className="mb-5">Community of practice</Eyebrow>
            <h2 className="max-w-[24ch] font-display text-[32px] font-bold leading-[1.12] text-evin-navy md:text-[42px]">Leaders learn better with others who know where they are going.</h2>
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-evin-muted">The Managers Roundtable brings together up to 10 managers and leaders from different sectors for confidential, full-day gatherings to regain vision, celebrate wins and co-develop leadership strategic plans.</p>
            <div className="mt-8"><TextLink href="/about/roundtable">About the Managers Roundtable</TextLink></div>
          </div>
        </div>
      </section>

      <CtaBand title="Begin your growth and effectiveness journey." text="For programme details and registration, contact Evin School of Management. Programmes are delivered in English and Swahili, virtually and across Tanzania."
        href="/contact" label="Enquire or register" secondary={{ href: "/#pathways", label: "View programmes" }} />

      {/* Insights */}
      <Section eyebrow="Research & insights" title="Evin's frameworks, applied." intro="Independent reviews and case studies that apply Evin's frameworks to real organisations."
        headerAside={<TextLink href="/insights">All research and insights</TextLink>}>
        <Latest />
      </Section>


    </>
  );
}
