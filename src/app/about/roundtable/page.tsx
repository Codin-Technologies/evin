import type { Metadata } from "next";
import { CtaBand, Eyebrow, Facts, PageHero, Section } from "@/components/ui";
import { RoundtableLogo } from "@/components/Logos";
import { MailForm } from "@/components/MailForm";
import { PERSON_FIELDS } from "@/lib/mail-fields";

export const metadata: Metadata = {
  title: "Managers Roundtable",
  description: "The Managers Roundtable is Evin's community of practice: monthly full-day gatherings of up to 10 managers and leaders for peer learning and accountability.",
  alternates: { canonical: "/about/roundtable" },
};

export default function Roundtable() {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/about", label: "About Evin" }, { href: "/about/roundtable", label: "Managers Roundtable" }]}
        eyebrow="Community of practice"
        title="Leaders learn better with others who know where they are going."
        text="Peer learning, accountability and strategic companionship for managers and leaders, grounded in distributed leadership and work-based learning."
        aside={<RoundtableLogo className="mx-auto block w-full max-w-[340px] rounded-2xl" />} />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="prose-evin">
            <p className="!text-[22px] !leading-snug font-display !text-evin-navy md:!text-[26px]">The Managers Roundtable is Evin&apos;s community learning platform: monthly, full-day gatherings of up to 10 managers and leaders from different backgrounds.</p>
            <p>It is a confidential space to regain vision, celebrate wins, focus on self-improvement and co-develop leadership strategic plans.</p>
            <p>The Roundtable is also where managers, administrators, researchers and academics explore the strategic management and leadership decision-making frameworks that Evin has developed and tested over two decades.</p>
          </div>
          <div>
            <Facts items={[
              { k: "Rhythm", v: "Monthly, full-day gatherings" },
              { k: "Group size", v: "Up to 10 managers and leaders" },
              { k: "Membership", v: "Annual membership, TZS 450,000" },
              { k: "Includes", v: "Scheduled live virtual sessions" },
            ]} />
          </div>
        </div>
      </Section>

      <Section bg="paper" eyebrow="What members gain" title="Small, cross-sector and accountable.">
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-evin-line md:grid-cols-3">
          {[
            ["Small cohort", "Up to 10 leaders, chosen for a diversity of background and experience."],
            ["Peer accountability", "A review of wins, commitments and strategic plans at every gathering."],
            ["Cross-sector", "Leaders from private, public and social enterprises learning from one another."],
          ].map(([t, d], i) => (
            <li key={t} className="bg-white p-8 md:p-10">
              <span className="font-display text-[15px] text-evin-orange">0{i + 1}</span>
              <h3 className="mt-5 font-display text-[28px] font-bold text-evin-navy">{t}</h3>
              <p className="mt-3 leading-relaxed text-evin-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="join">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Eyebrow className="mb-5">Membership</Eyebrow>
            <h2 className="font-display text-[34px] font-bold leading-tight text-evin-navy md:text-[44px]">Enquire about joining.</h2>
            <p className="mt-5 text-lg leading-relaxed text-evin-muted">Tell us about your role and we will share the next Roundtable dates and membership details. Programme alumni receive invitations directly.</p>
          </div>
          <div className="rounded-2xl border border-evin-line bg-white p-7 md:p-10">
            <MailForm subject="Managers Roundtable membership" cta="Send enquiry" fields={[...PERSON_FIELDS, { name: "role", label: "Your role", half: true, autoComplete: "organization-title" }, { name: "sector", label: "Sector", type: "select", half: true, options: ["Private sector", "Public sector", "Social enterprise or NGO", "Academia or research"] }, { name: "message", label: "Message", type: "textarea" }]} />
          </div>
        </div>
      </Section>

      <CtaBand title="Start with a programme." text="Roundtable members often begin with one of Evin's three pathways." href="/programmes" label="View programmes" />
    </>
  );
}
