import type { Metadata } from "next";
import { Grid, PageHero, Section } from "@/components/ui";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { PROGRAMMES } from "@/lib/programmes";

export const metadata: Metadata = { title: "Programmes", description: "Compare Evin's three signature programmes for executives, managers and graduates.", alternates: { canonical: "/programmes" } };

const rows: [string, (p: (typeof PROGRAMMES)[number]) => string][] = [
  ["Intended audience", (p) => p.audience.join(", ")],
  ["Programme focus", (p) => p.focus ?? "Accelerator and incubation for graduates"],
  ["Duration", (p) => p.glance.find((g) => g.k === "Duration")?.v ?? "To be confirmed"],
  ["Delivery format", (p) => p.formats ? p.formats.join(", ") : "To be confirmed"],
  ["Fee", (p) => p.fee ?? "To be confirmed"],
  ["Dates", (p) => p.sessions ? p.sessions.items.map((i) => `${i.label}${i.sub !== "2027 intake" ? ` (${i.sub})` : ""}`).join("; ") : "To be confirmed"],
  ["Registration", (p) => p.status],
];

export default function Programmes() {
  return (
    <>
      <PageHero eyebrow="Programmes" title="Signature programmes for leaders, managers and graduates" text="Explore Evin's three flagship programmes, compare them side by side and apply online." />
      <Section id="apply" bg="tint"><Grid min={300}>{PROGRAMMES.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</Grid></Section>
      <Section title="Compare the programmes">
        <div className="overflow-x-auto rounded-xl border border-evin-line">
          <table className="w-full min-w-[760px] border-collapse text-left text-[15px]">
            <thead><tr className="bg-evin-blue text-white"><th className="p-3.5"><span className="sr-only">Feature</span></th>{PROGRAMMES.map((p) => <th key={p.slug} scope="col" className="p-3.5 font-display">{p.title}</th>)}</tr></thead>
            <tbody>{rows.map(([label, fn], i) => (
              <tr key={label} className={i % 2 ? "bg-evin-tint" : "bg-white"}><th scope="row" className="p-3.5 align-top font-semibold text-evin-blue">{label}</th>{PROGRAMMES.map((p) => <td key={p.slug} className="p-3.5 align-top text-evin-muted">{fn(p)}</td>)}</tr>
            ))}</tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
