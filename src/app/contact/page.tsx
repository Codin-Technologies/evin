import type { Metadata } from "next";
import { PageHero, Placeholder, Section } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { formFor } from "@/lib/forms";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Evin School of Management by phone, email, WhatsApp or message.", alternates: { canonical: "/contact" } };

const Info = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="rounded-xl border border-evin-line border-l-[5px] border-l-evin-orange bg-white p-5"><div className="mb-1.5 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">{label}</div><div className="text-lg font-semibold text-evin-blue">{children}</div></div>
);

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Talk to Evin" text="Questions about a programme, corporate training or Managers Roundtable? Send us a message or call us." />
      <Section bg="tint"><div className="grid items-start gap-10 md:grid-cols-2">
        <div className="grid gap-4">
          <Info label="Telephone"><a href={SITE.phoneHref}>{SITE.phone}</a></Info>
          <Info label="Email"><a href={`mailto:${SITE.email}`}>{SITE.email}</a></Info>
          <Info label="Website"><a href={SITE.url}>evin.ac.tz</a></Info>
          <Info label="Address">{SITE.address}</Info>
          <a href={SITE.whatsapp} className="rounded-lg bg-[#1F8F4E] px-5 py-3.5 text-center font-semibold text-white">Chat on WhatsApp</a>
        </div>
        <div className="rounded-2xl border border-evin-line border-t-[6px] border-t-evin-orange bg-white p-7">
          <h2 className="mb-4 font-display text-2xl font-bold text-evin-blue">Send us a message</h2>
          <EnquiryForm kind="contact" fields={formFor("contact")!} cta="Send message" />
        </div>
      </div></Section>
      <Section title="Find us">
        <div className="grid gap-6 md:grid-cols-2"><div className="rounded-xl border border-evin-line bg-white p-5">
          <h2 className="mb-2 font-display text-xl font-bold text-evin-blue">Dar es Salaam, Tanzania</h2>
          <p className="text-evin-muted">Contact us for directions and further location details.</p>
        </div>
          <div className="flex min-h-[220px] items-center justify-center rounded-xl bg-[#DCE6F7] p-5 text-center text-evin-muted">Location map details to be added</div></div>
        <div className="mt-7"><Placeholder title="Social media" note="[Links to be added once confirmed by Evin]" /></div>
      </Section>
    </>
  );
}
