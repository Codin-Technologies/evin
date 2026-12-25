import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Section, TextLink } from "@/components/ui";
import { PATHWAYS } from "@/lib/content";
import { bySlug, type Programme } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Evin's three pathways to executive effectiveness: Design Your Future, Mastering Your Growth and Effectiveness, and Leading for Growth and Effectiveness.",
  alternates: { canonical: "/programmes" },
};

const known = (v?: string) => (v && !/to be confirmed/i.test(v) ? v : "On request");
const glance = (p: Programme, k: string) => known(p.glance.find((g) => g.k === k)?.v);

const rows: [string, (p: Programme) => string][] = [
  ["Who it is for", (p) => p.audience.join(", ")],
  ["Duration", (p) => glance(p, "Duration")],
  ["Delivery", (p) => (p.formats ? p.formats.slice(0, 4).join(", ") : "On request")],
  ["Where", (p) => known(p.glance.find((g) => g.k === "Locations" || g.k === "Where")?.v)],
  ["Fee", (p) => known(p.fee)],
  ["Dates", (p) => (p.sessions ? p.sessions.items.map((i) => (i.sub.includes("intake") ? i.label : `${i.label} (${i.sub})`)).join("; ") : "On request")],
  ["Status", (p) => p.status],
];

export default function Programmes() {
  const progs = PATHWAYS.map((pw) => ({ pw, p: bySlug(pw.slug)! }));
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About Evin" }, { href: "/programmes", label: "Programmes" }]}
        eyebrow="2027 intakes · Limited cohorts"
        title="Three pathways to executive effectiveness."
        text="Management courses, leadership development, organisational development and work-based learning, from graduate to board level. Each pathway builds on the one before." />

      <Section>
        <div aria-hidden className="mb-10 hidden grid-cols-3 gap-6 md:grid">
          {progs.map(({ pw }, i) => (
            <div key={pw.slug} className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">
              <span className="h-2.5 w-2.5 rounded-full bg-evin-orange" />{pw.stage}
              {i < 2 && <span className="h-px flex-1 bg-evin-line" />}
            </div>
          ))}
        </div>
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-evin-line md:grid-cols-3">
          {progs.map(({ pw, p }) => (
            <li key={pw.slug} className="flex flex-col bg-white p-8 md:p-10">
              <span className="font-display text-[64px] font-light leading-none text-evin-orange">{pw.n}</span>
              <span className="mt-6 text-[12px] font-semibold uppercase tracking-[.16em] text-evin-amber">{pw.level}</span>
              <h2 className="mt-3 font-display text-[30px] font-bold leading-tight text-evin-navy">{p.title}</h2>
              <p className="mt-4 flex-1 leading-relaxed text-evin-muted">{p.intro}</p>
              <div className="mt-8 border-t border-evin-line pt-5">
                <div className="font-display text-[24px] text-evin-navy">{known(p.fee)}</div>
                <div className="mt-1 text-[14px] text-evin-soft">{p.status}</div>
              </div>
              <div className="mt-6"><TextLink href={`/programmes/${pw.slug}`}>View the programme</TextLink></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section bg="paper" eyebrow="At a glance" title="Compare the programmes.">
        <div className="overflow-x-auto rounded-2xl border border-evin-line bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Comparison of Evin programmes</caption>
            <thead>
              <tr className="border-b border-evin-navy/80">
                <th scope="col" className="w-[180px] p-5"><span className="sr-only">Feature</span></th>
                {progs.map(({ pw, p }) => (
                  <th key={pw.slug} scope="col" className="p-5 align-bottom">
                    <span className="block font-display text-[15px] font-normal text-evin-orange">{pw.n}</span>
                    <Link href={`/programmes/${pw.slug}`} className="mt-1 block font-display text-[21px] font-bold leading-snug text-evin-navy hover:text-evin-blue">{p.title}</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, fn]) => (
                <tr key={label} className="border-b border-evin-line last:border-0">
                  <th scope="row" className="p-5 align-top text-[12px] font-semibold uppercase tracking-[.12em] text-evin-soft">{label}</th>
                  {progs.map(({ p }) => <td key={p.slug} className="p-5 align-top leading-relaxed text-evin-ink">{fn(p)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaBand title="Not sure which pathway fits?" text="Tell us about your role and goals, and we will recommend the right starting point." href="/contact" label="Ask Evin" />
    </>
  );
}
