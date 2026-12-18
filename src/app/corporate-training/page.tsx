import type { Metadata } from "next";
import { Btn, Card, Grid, PageHero, Placeholder, Section, Steps } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { formFor } from "@/lib/forms";

export const metadata: Metadata = { title: "Corporate Training", description: "Request customised training, a quotation or a consultation for your organisation.", alternates: { canonical: "/corporate-training" } };

export default function Corporate() {
  return (
    <>
      <PageHero eyebrow="Corporate Training" title="Training that strengthens your organisation" text="Work with Evin to develop your leaders, managers and teams through customised professional training."><Btn href="#enquiry" variant="orange">Request Corporate Training</Btn></PageHero>
      <Section bg="tint" title="What you can request"><Grid min={230}>
        <Card title="Customised training">Request training designed around your organisation.</Card>
        <Card title="Quotations">Tell us your team size and needs and request a quotation.</Card>
        <Card title="Consultations">Arrange a consultation to discuss your requirements.</Card>
      </Grid></Section>
      <Section title="Our corporate offerings"><Grid min={300}><Placeholder title="Training offerings" /><Placeholder title="Delivery options" /></Grid></Section>
      <Steps title="How it works" steps={[
        { t: "Share your requirements", d: "Tell us about your organisation and what you need." },
        { t: "Request a quotation or consultation", d: "Choose how you would like to take it forward." },
        { t: "Hear from Evin", d: "Our team follows up on your enquiry." }]} />
      <Section bg="tint" title="Organisational development services"><Grid min={300}><Placeholder title="Service descriptions" /><Placeholder title="Consultation process" /></Grid></Section>
      <Section id="enquiry" title="Send us your enquiry"><div className="max-w-[720px] rounded-2xl border border-evin-line border-t-[6px] border-t-evin-orange bg-white p-7"><EnquiryForm kind="corporate" fields={formFor("corporate")!} cta="Send enquiry" /></div></Section>
    </>
  );
}
