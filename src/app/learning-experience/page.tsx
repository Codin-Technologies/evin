import type { Metadata } from "next";
import { Btn, Card, CtaBand, Grid, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Learning Experience", description: "Blended learning at Evin: virtual learning, faculty-led sessions, coaching and work-based projects.", alternates: { canonical: "/learning-experience" } };

export default function LearningExperience() {
  return (
    <>
      <PageHero eyebrow="Learning Experience" title="Learning that connects to your work" text="Evin programmes combine face-to-face sessions, virtual live-online and self-paced learning, faculty-led sessions, discussion groups, executive coaching and practical work-based projects." />
      <Section bg="tint" title="How learning is delivered"><Grid min={230}>
        {["Virtual learning", "Live online sessions", "Self-paced learning", "Faculty-led sessions", "Discussions and discussion groups", "Executive coaching", "Practical assignments", "Work-based projects"].map((t) => <Card key={t} title={t} />)}
      </Grid></Section>
      <Section title="Learning at Evin"><Grid min={230}>
        <Card title="Quality courses">Courses are carefully designed and delivered by experienced instructors.</Card>
        <Card title="Live sessions">Learn through live YouTube and Zoom sessions.</Card>
        <Card title="Certificates">Earn certificates upon course completion.</Card>
        <Card title="Book store">Access digital and physical books.</Card>
      </Grid></Section>
      <Section bg="tint" title="Online learning features"><Grid min={230}>
        <Card title="Bilingual platform">Learn in English or Swahili and switch languages on the platform.</Card>
        <Card title="Mobile learning">Use the mobile app to learn on your phone, including offline.</Card>
        <Card title="Digital certificates">Earn a digital certificate when you complete a course.</Card>
        <Card title="Live sessions">Join trainers through YouTube Live and Zoom.</Card>
      </Grid></Section>
      <Section title="Books to learn and grow"><Grid min={230}>
        <Card title="The Wheel of Leaders Effectiveness">Dr. Edward Gerald Ndilanha · TZS 30,000 · Digital</Card>
        <Card title="The Four Practices of Distributed Leadership">Dr. Edward Gerald Ndilanha · TZS 30,000 · Digital</Card>
        <Card title="The Pyramid of Growth and Effectiveness">Dr. Edward Gerald Ndilanha · TZS 20,000 · Digital</Card>
      </Grid>
      </Section>
      <Section bg="tint" title="Online courses and resources">
        <p className="mb-6 max-w-[800px] text-[17px] leading-relaxed text-evin-muted">
          Evin offers online courses, a marketplace and learning resources. Contact us for access and current availability.
        </p>
        <Btn href="/contact">Contact Evin</Btn>
      </Section>
      <CtaBand title="Find the programme that fits you" href="/programmes" label="Compare Programmes" />
    </>
  );
}
