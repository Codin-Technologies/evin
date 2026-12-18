import type { Metadata } from "next";
import { Card, Grid, PageHero, Placeholder, Section } from "@/components/ui";
import { PROGRAMMES } from "@/lib/programmes";

export const metadata: Metadata = { title: "News & Events", description: "Upcoming Evin programmes, sessions and institutional announcements.", alternates: { canonical: "/news-events" } };

export default function NewsEvents() {
  const sessions = PROGRAMMES.flatMap((p) => (p.sessions?.items ?? []).map((s) => ({ p: p.title, ...s })));
  return (
    <>
      <PageHero eyebrow="News & Events" title="Upcoming sessions and announcements" text="Programme dates for 2027 and institutional news from Evin." />
      <Section bg="tint" title="Programme dates for 2027"><Grid min={250}>{sessions.map((s) => <Card key={s.p + s.label} title={s.label}>{s.p}{s.sub !== "2027 intake" && ` · ${s.sub}`}</Card>)}</Grid></Section>
      <Section title="News and announcements"><Placeholder title="Latest news" note="News and institutional announcements will be published here by Evin." /></Section>
    </>
  );
}
