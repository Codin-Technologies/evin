import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Btn, Card, Check, Grid, PageHero, Placeholder, Section, Split, Steps } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PROGRAMMES, bySlug } from "@/lib/programmes";
import { formFor } from "@/lib/forms";
import { SITE } from "@/lib/site";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => PROGRAMMES.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: Props): Metadata {
  const p = bySlug(params.slug);
  if (!p) return {};
  return { title: p.title, description: p.intro, alternates: { canonical: `/programmes/${p.slug}` }, openGraph: { title: p.title, description: p.intro } };
}

export default function ProgrammePage({ params }: Props) {
  const p = bySlug(params.slug);
  if (!p) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Course", name: p.title, description: p.intro, provider: { "@type": "EducationalOrganization", name: SITE.name, url: SITE.url } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={`${p.category} · ${p.status}`} title={p.title} text={p.intro}>
        <div className="flex flex-wrap items-center gap-3.5"><Btn href="#apply" variant="orange">{p.apply.kind === "interest" ? "Express Your Interest" : "Apply Now"}</Btn>
          <span className="font-medium">{p.glance.slice(0, 3).map((g) => g.v).join(" · ")}</span></div>
      </PageHero>
      <Section bg="tint" title="Programme at a glance"><Grid min={220}>{p.glance.map((g) => <Card key={g.k} title={g.k}>{g.v}</Card>)}</Grid></Section>
      <Split eyebrow="Who it is for" title={p.whoHeadline} text={p.whoText}>
        {p.audience.map((a) => <div key={a} className="flex items-center gap-4 rounded-xl bg-white px-5 py-4 shadow-[0_1px_0_#DDE3EE]"><Check /><span className="font-display text-xl font-bold text-evin-blue">{a}</span></div>)}
      </Split>
      {p.focus && <Section title="Programme focus"><p className="max-w-[780px] font-display text-xl leading-relaxed">{p.focus}</p></Section>}
      {p.journey && <Steps eyebrow="The journey" title={p.journey.title} steps={p.journey.steps} />}
      {p.develop && (
        <section className="bg-evin-navy"><div className="mx-auto w-full px-6 py-[72px] md:px-[50px]">
          <div className="mb-3 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-orange">Programme outcomes</div>
          <h2 className="mb-9 font-display text-[34px] font-bold text-white">What you will develop</h2>
          <ul className="grid gap-x-10 gap-y-5 md:grid-cols-3">{p.develop.map((d) => <li key={d} className="flex items-center gap-3.5 text-[17px] text-white"><span className="h-3 w-3 flex-none rounded-full bg-evin-orange" />{d}</li>)}</ul>
        </div></section>
      )}
      {p.formats && (
        <Section bg="tint" title="How you will learn"><ul className="flex flex-wrap gap-3">{p.formats.map((f) => <li key={f} className="flex items-center gap-2.5 rounded-full border border-evin-line bg-white px-5 py-3 font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-evin-orange" />{f}</li>)}</ul></Section>
      )}
      {p.places && <Section title="Where you will learn"><p className="mb-5 text-[17px] text-evin-muted">{p.places.text}</p><Grid min={200}>{p.places.items.map((i) => <Card key={i} title={i} />)}</Grid></Section>}
      {p.sessions && <Section bg="tint" title={p.sessions.title}><Grid min={220}>{p.sessions.items.map((s) => <Card key={s.label} title={s.label}>{s.sub}</Card>)}</Grid></Section>}
      {p.fee && <Section title="Fees and inclusions"><div className="flex flex-wrap items-center gap-8"><div className="font-display text-5xl font-extrabold text-evin-blue">{p.fee}</div><p className="text-[17px] leading-relaxed text-evin-muted">{p.feeNote}</p></div></Section>}
      <Section bg="tint" title="Programme details"><Grid min={240}>{p.pending.map((t) => <Placeholder key={t} title={t} />)}</Grid></Section>
      <Section id="apply" title={p.apply.title}>
        {p.apply.kind === "application" ? (
          <div className="max-w-[720px] rounded-2xl border border-evin-line border-t-[6px] border-t-evin-orange bg-white p-7">
            <p className="mb-5 text-[17px] leading-relaxed text-evin-muted">Apply online with your Evin account. You can track your application, upload documents and receive decisions by email.</p>
            <Btn href={`/apply/${p.slug}`}>Apply online</Btn>
          </div>
        ) : (
          <>
            {p.apply.note && <p className="mb-5 max-w-[720px] text-[17px] text-evin-muted">{p.apply.note}</p>}
            <div className="max-w-[720px] rounded-2xl border border-evin-line border-t-[6px] border-t-evin-orange bg-white p-7">
              <EnquiryForm kind="interest" programme={p.slug} fields={formFor("interest", p.slug)!} cta={p.apply.cta} />
            </div>
          </>
        )}
      </Section>
    </>
  );
}
