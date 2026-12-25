import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Btn, CtaBand, Eyebrow, wrap } from "@/components/ui";
import { EventsCalendar, type CalendarEvent } from "@/components/EventsCalendar";
import { EVENTS, eventParts } from "@/lib/content";
import { formatInsightDate, published } from "@/lib/insights";

export const revalidate = 86400;
export const metadata: Metadata = {
  title: "News & Events",
  description: "Upcoming Evin programme intakes and face-to-face sessions in Dar es Salaam, Arusha, Zanzibar and Mombasa, and news from Evin School of Management.",
  alternates: { canonical: "/news-events" },
};

const DAY = 86_400_000;

export default function NewsEvents() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = EVENTS.filter((e) => (e.end ?? e.date) >= today);
  const events: CalendarEvent[] = upcoming.map((e) => {
    const [programme, kind = "Session"] = e.title.split(": ");
    const faceToFace = /face-to-face/i.test(kind);
    return { ...e, ...eventParts(e), quarter: Math.floor((+e.date.slice(5, 7) - 1) / 3) + 1, programme, kind: faceToFace ? "Face-to-face" : kind.replace(/^\w/, (c) => c.toUpperCase()), faceToFace };
  });
  const next = events[0];
  const daysToNext = next ? Math.max(0, Math.round((Date.parse(next.date) - Date.parse(today)) / DAY)) : 0;
  const destinations = events.filter((e) => e.faceToFace);
  const news = published().slice(0, 4);
  const [lead, ...rest] = news;
  const ld = upcoming.map((e) => ({ "@context": "https://schema.org", "@type": "EducationEvent", name: e.title, startDate: e.date, endDate: e.end ?? e.date, location: { "@type": "Place", name: e.place, address: e.place }, organizer: { "@type": "EducationalOrganization", name: "Evin School of Management" } }));

  return (
    <>
      {ld.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}

      {/* Opening: headline + the next date, front and centre */}
      <section className="relative isolate overflow-hidden border-b border-evin-line bg-evin-paper">
        <div aria-hidden className="hero-dots pointer-events-none absolute bottom-0 left-0 -z-10 hidden h-[60%] w-[40%] lg:block" />
        <div className={`${wrap} grid items-center gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
          <div className="rise">
            <Eyebrow className="mb-7">News &amp; events</Eyebrow>
            <h1 className="font-display text-[40px] font-bold leading-[1.05] tracking-[-0.02em] text-evin-navy md:text-[56px]">
              What&apos;s next on the <span className="text-evin-blue">Evin calendar.</span>
            </h1>
            <p className="mt-7 max-w-[52ch] text-[17px] leading-relaxed text-evin-muted">
              Programme intakes, face-to-face sessions in four destinations across Tanzania and Kenya, and the latest research from Evin.
            </p>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-evin-line pt-7">
              {[[String(events.length), "upcoming dates"], [String(destinations.length), "face-to-face sessions"], ["10", "leaders per cohort, at most"]].map(([v, k]) => (
                <div key={k} className="flex flex-col">
                  <dt className="order-2 mt-1 text-[13px] text-evin-soft">{k}</dt>
                  <dd className="font-display text-[32px] font-bold leading-none text-evin-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {next && (
            <article aria-labelledby="next-up" className="rise rise-2 relative isolate overflow-hidden rounded-[26px] bg-evin-navy text-white shadow-[0_40px_80px_-40px_rgba(12,31,61,.6)]">
              <Image src="/images/home/boardroom.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="-z-10 object-cover object-[50%_30%] opacity-30 mix-blend-luminosity" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,rgba(12,31,61,.55)_0%,rgba(12,31,61,.95)_65%)]" />
              <div className="relative p-8 md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[.14em] backdrop-blur">
                    <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-evin-orange opacity-70 motion-reduce:hidden" /><span className="relative inline-flex h-2 w-2 rounded-full bg-evin-orange" /></span>
                    Next up
                  </span>
                  <span className="text-[13px] font-semibold text-[#C9D6EE]">{daysToNext === 0 ? "Today" : `In ${daysToNext} ${daysToNext === 1 ? "day" : "days"}`}</span>
                </div>
                <div className="mt-14 flex items-end gap-6">
                  <time dateTime={next.date} className="font-display text-[88px] font-bold leading-[.8] tracking-[-0.03em] md:text-[112px]">{next.day}</time>
                  <span className="pb-1 text-[14px] font-semibold uppercase tracking-[.18em] text-evin-orange">{next.month}<br />{next.year}</span>
                </div>
                <p className="mt-8 text-[13px] font-semibold uppercase tracking-[.14em] text-[#AFC2E2]">{next.kind}</p>
                <h2 id="next-up" className="mt-2 font-display text-[28px] font-bold leading-tight md:text-[32px]">{next.programme}</h2>
                <p className="mt-2 text-[15px] text-[#C9D6EE]">{next.place}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn href="/contact" variant="orange">Reserve a place</Btn>
                  <Btn href="#calendar" variant="outline">Full calendar</Btn>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Calendar */}
      <section id="calendar" className="scroll-mt-32 bg-white">
        <div className={`${wrap} py-20 md:py-28`}>
          <div className="mb-12 max-w-[640px]">
            <Eyebrow className="mb-5">Calendar</Eyebrow>
            <h2 className="font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">Upcoming programme dates.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-evin-muted">Choose a date to see the programme and register. Navy dates are face-to-face sessions.</p>
          </div>
          {events.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-evin-line bg-evin-paper px-6 py-16 text-center">
              <p className="font-display text-[24px] font-bold text-evin-navy">New dates will be announced soon.</p>
              <p className="mt-2 text-evin-muted"><Link href="/contact" className="font-semibold text-evin-blue underline underline-offset-4">Contact us</Link> to hear about the next intake.</p>
            </div>
          ) : <EventsCalendar events={events} />}
        </div>
      </section>

      {/* Destinations */}
      {destinations.length > 0 && (
        <section className="relative isolate overflow-hidden bg-evin-navy text-white">
          <Image src="/images/home/retreat.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_60%] opacity-[0.14] mix-blend-luminosity" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,31,61,.85),rgba(12,31,61,.97))]" />
          <div className={`${wrap} py-20 md:py-28`}>
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <Eyebrow tone="light" className="mb-5">Destination-driven</Eyebrow>
                <h2 className="max-w-[20ch] font-display text-[34px] font-bold leading-[1.1] md:text-[44px]">Four destinations. One growth journey.</h2>
              </div>
              <p className="max-w-[380px] border-l-2 border-evin-orange pl-5 text-[15px] leading-relaxed text-[#C9D6EE]">Face-to-face sessions move with the cohort, so each meeting brings a new setting and a fresh perspective.</p>
            </div>

            <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden border-t-2 border-dashed border-evin-orange/40 lg:block" />
              {destinations.map((e, i) => (
                <li key={e.date} className="relative lg:pr-8">
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-evin-orange bg-evin-navy font-display text-[14px] font-bold text-evin-orange">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-[28px] font-bold">{e.place}</h3>
                  <p className="mt-1 text-[14px] font-semibold uppercase tracking-[.14em] text-evin-orange">{e.day} {e.month} {e.year}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#AFC2E2]">{e.programme}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* News */}
      {lead && (
        <section className="bg-evin-paper">
          <div className={`${wrap} py-20 md:py-28`}>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow className="mb-5">From Evin</Eyebrow>
                <h2 className="font-display text-[34px] font-bold leading-[1.1] text-evin-navy md:text-[44px]">Latest publications.</h2>
              </div>
              <p className="max-w-[360px] text-[15px] leading-relaxed text-evin-muted">Independent reviews applying Evin&apos;s frameworks. Announcements from Evin will also appear here.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
              <article className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[22px] bg-evin-deep p-8 text-white md:p-10">
                <span aria-hidden className="journey-num journey-num-dark pointer-events-none absolute -right-4 -top-6 -z-10 font-display text-[180px] font-bold leading-none">01</span>
                <div>
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[.12em] text-[#C9D6EE]">{lead.type}</span>
                  <h3 className="mt-6 max-w-[24ch] font-display text-[26px] font-bold leading-snug md:text-[32px]">
                    {lead.href ? <Link href={lead.href} className="after:absolute after:inset-0">{lead.title}</Link> : lead.title}
                  </h3>
                  <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-[#C9D6EE]">{lead.summary}</p>
                </div>
                <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-5 text-[13px] text-[#AFC2E2]">
                  <span><time dateTime={lead.date}>{formatInsightDate(lead.date)}</time> · {lead.industry}</span>
                  {lead.href && <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-evin-orange text-evin-navy transition-transform duration-300 group-hover:translate-x-1">→</span>}
                </div>
              </article>

              <ul className="flex flex-col gap-4">
                {rest.map((n) => (
                  <li key={n.slug} className="group relative flex flex-1 flex-col rounded-[18px] border border-evin-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgba(12,31,61,.4)] md:p-8">
                    <div className="flex items-center justify-between gap-4 text-[12px] font-semibold uppercase tracking-[.12em]">
                      <span className="text-evin-amber">{n.type}</span>
                      <time dateTime={n.date} className="text-evin-soft">{formatInsightDate(n.date)}</time>
                    </div>
                    <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-evin-navy transition-colors group-hover:text-evin-blue md:text-[24px]">
                      {n.href ? <Link href={n.href} className="after:absolute after:inset-0">{n.title}</Link> : n.title}
                    </h3>
                    <p className={`mb-6 mt-3 text-[15px] leading-relaxed text-evin-muted ${rest.length > 1 ? "line-clamp-2" : ""}`}>{n.summary}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-evin-line pt-5 text-[13px] text-evin-soft">
                      <span>{n.industry}</span>
                      {n.href && <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full border border-evin-line text-evin-navy transition-all duration-300 group-hover:border-evin-blue group-hover:bg-evin-blue group-hover:text-white">→</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <CtaBand title="Reserve your place in a 2027 cohort." text="Cohorts are limited to 10 leaders, so places fill early." href="/contact" label="Enquire now" secondary={{ href: "/#pathways", label: "View programmes" }} />
    </>
  );
}
