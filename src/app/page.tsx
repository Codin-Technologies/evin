import type { Metadata } from "next";
import Link from "next/link";
import { Btn, Grid, Section, CtaBand, wrap } from "@/components/ui";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { Latest } from "@/components/Latest";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ClientLogos } from "@/components/ClientLogos";
import { RoundtableLogo } from "@/components/Logos";
import { PROGRAMMES } from "@/lib/programmes";
import { formFor } from "@/lib/forms";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: { absolute: `${SITE.name} | Developing Leaders. Strengthening Organisations.` }, alternates: { canonical: "/" } };

export default function Home() {
  const ld = { "@context": "https://schema.org", "@type": "EducationalOrganization", name: SITE.name, url: SITE.url, email: SITE.email, telephone: SITE.phone, description: SITE.tagline };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-evin-blue text-white">
        <div className={`${wrap} grid items-center gap-10 py-[72px] md:grid-cols-2`}>
          <div>
            <div className="mb-4 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-orange">{SITE.tagline}</div>
            <h1 className="mb-5 font-display text-4xl font-extrabold leading-tight md:text-[46px]">Developing Leaders. Strengthening Organisations. Transforming Futures.</h1>
            <p className="mb-8 max-w-[560px] text-lg leading-relaxed text-[#DCE6F7]">Evin School of Management advances leadership, management effectiveness and organisational development through research, professional education and work-based learning.</p>
            <div className="flex flex-wrap gap-3.5"><Btn href="/programmes" variant="orange">Explore Our Programmes</Btn><Btn href="/programmes#apply" variant="outline">Apply for a Programme</Btn></div>
            <div className="mt-5 flex gap-6 text-[15px] font-medium"><Link href="/corporate-training" className="underline">Corporate Training</Link><Link href="/about" className="underline">Learn About Evin</Link></div>
          </div>
          <div className="rounded-2xl border-t-[6px] border-evin-orange bg-white p-7 text-evin-ink">
            <div className="text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">Open for registration</div>
            <h2 className="mb-3.5 mt-2 font-display text-[22px] font-bold text-evin-blue">Leading for Growth and Effectiveness</h2>
            <p className="font-medium">Next face-to-face session</p>
            <p className="mb-4 font-display text-xl font-bold">Dar es Salaam, January 21–22, 2027</p>
            <p className="text-evin-muted">Virtual and face-to-face learning in Dar es Salaam, Arusha, Zanzibar and Mombasa.</p>
          </div>
        </div>
      </section>

      <ClientLogos />

      <Section id="programmes" bg="tint" title="Our Three Signature Programmes">
        <p className="-mt-3 mb-9 max-w-[700px] text-[17px] leading-relaxed text-evin-muted">Blended professional programmes for executives, managers and graduates, combining virtual learning, faculty-led sessions and practical application.</p>
        <Grid min={300}>{PROGRAMMES.map((p) => <ProgrammeCard key={p.slug} p={p} />)}</Grid>
      </Section>

      <Section title="What Evin Focuses On">
        <Grid min={260}>
          {[["Leadership and Management Development", "Developing effective leaders and managers who make sound strategic decisions."], ["Organisational Development (OD)", "Strengthening organisational performance through practical development work."], ["Research and Work-Based Learning", "Connecting knowledge with practical application in the workplace."]].map(([t, d]) => (
            <div key={t} className="rounded-r-xl border-l-4 border-evin-orange bg-evin-tint p-6"><h3 className="mb-2 font-display text-lg font-bold text-evin-blue">{t}</h3><p className="text-[15px] leading-relaxed text-evin-muted">{d}</p></div>
          ))}
        </Grid>
      </Section>

      <section className="bg-evin-tint2">
        <div className={`${wrap} grid items-center gap-10 py-16 md:grid-cols-[300px_1fr]`}>
          <RoundtableLogo className="block w-full max-w-[300px] rounded-md" />
          <div>
            <div className="mb-2.5 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">An Evin School of Management initiative</div>
            <h2 className="mb-3.5 font-display text-[32px] font-bold text-evin-blue">Managers Roundtable</h2>
            <p className="mb-5 text-[17px] leading-relaxed text-evin-muted">A platform for managers, administrators, researchers and academics to explore strategic management and leadership decision-making frameworks developed and tested over two decades. Annual membership includes scheduled live virtual sessions.</p>
            <p className="mb-5 font-semibold text-evin-blue">Annual membership: TZS 450,000</p>
            <Btn href="/contact">Enquire about Managers&apos; Roundtable</Btn>
          </div>
        </div>
      </section>

      <Section title="Research & Insights">
        <p className="-mt-3 mb-8 max-w-[760px] text-[17px] leading-relaxed text-evin-muted">Case studies, organisational assessments and tools in practice. Client work is published only with the client&apos;s consent.</p>
        <div className="grid border-t border-evin-line md:grid-cols-2">
          {[["Case Studies & Assessments", "Organisational assessments of different companies."], ["Tools in Practice", "Worked demonstrations of Evin's tools."], ["Reports & Publications", "Research reports on leadership, OD and work-based learning."], ["Blog & Articles", "Insights and news from Evin's faculty and team."]].map(([title, text], index) => (
            <div key={title} className={`border-b border-evin-line py-6 md:px-7 ${index % 2 === 0 ? "md:pl-0" : "md:border-l"} ${index > 1 ? "md:border-b-0" : ""}`}>
              <h3 className="font-display text-lg font-bold text-evin-blue">{title}</h3>
              <p className="mt-1.5 max-w-[420px] text-[15px] leading-relaxed text-evin-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section bg="tint" title="Latest Reports & Case Studies">
        <Latest />
        <div className="mt-8"><Btn href="/insights" variant="outline"><span className="text-evin-blue">View all insights</span></Btn></div>
      </Section>

      <CtaBand title="Training for your organisation" text="Request customised training, a quotation or a consultation for your team." href="/corporate-training#enquiry" label="Request Corporate Training" />
      <section className="bg-evin-tint">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-12`}>
          <div><h2 className="font-display text-2xl font-bold text-evin-blue">Get new insights by email</h2><p className="text-evin-muted">Subscribe to the Evin newsletter.</p></div>
          <EnquiryForm kind="newsletter" fields={formFor("newsletter")!} cta="Subscribe" compact />
        </div>
      </section>
    </>
  );
}
