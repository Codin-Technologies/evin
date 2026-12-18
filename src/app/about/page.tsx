import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Card, Grid, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Evin",
  description: "Founded in 2006, Evin School of Management is an independent centre for research on organisational development and work-based learning.",
  alternates: { canonical: "/about" },
};

const programmes = [
  { title: "Design Your Future", audience: "Young adults, fresh graduates and junior managers aspiring to build as owner-managers.", href: "/programmes/design-your-future" },
  { title: "Mastering Your Growth", audience: "Middle and senior managers, including those aspiring to these roles.", href: "/programmes/mastering-your-growth-and-effectiveness" },
  { title: "Leading for Growth", audience: "Senior managers, executives and boards of directors.", href: "/programmes/leading-for-growth-and-effectiveness" },
];

const deliveryExperiences = [
  { title: "Mentoring experiences", text: "Flexible one-to-three-hour face-to-face or virtual sessions with a coach and peer, tailored to the executive and their goals." },
  { title: "Private and peer retreats", text: "Monthly full-day gatherings for small groups of up to 10 managers and leaders to reflect, celebrate progress and develop leadership plans." },
  { title: "Strategy and visioning", text: "Quarterly off-site experiences, lasting one to five days, focused on important strategic matters." },
  { title: "Reflection experiences", text: "Guided activities that help executives, managers and leaders review business and personal processes and identify improvements." },
  { title: "Team experiences", text: "On-site management and leadership decision labs that help teams apply concepts and insights to organisational challenges." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Evin"
        title="Developing managers and leaders since 2006"
        text="Evin School of Management is an independent centre for research on organisational development and work-based learning. We help develop managers and leaders with integrity of heart and skillfulness of hand."
      />

      <Section bg="tint2">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <div className="mb-3 text-[13px] font-semibold uppercase tracking-[.14em] text-evin-amber">Our purpose</div>
            <h2 className="mb-4 font-display text-[34px] font-bold leading-tight text-evin-blue">Stronger people, organisations and communities</h2>
            <p className="text-[17px] leading-[1.75] text-evin-muted">
              We support growth and expansion, succession planning and staff retention by strengthening the leadership and management capabilities organisations need. To date, more than 1,000 individuals have trained with Evin, and the programmes have contributed to interconnected sustainable development outcomes.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white p-6">
              <div className="font-display text-4xl font-extrabold text-evin-blue">2006</div>
              <div className="mt-1 text-evin-muted">Year founded</div>
            </div>
            <div className="rounded-xl bg-white p-6">
              <div className="font-display text-4xl font-extrabold text-evin-blue">1,000+</div>
              <div className="mt-1 text-evin-muted">Individuals trained</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Our goal">
        <p className="mb-6 max-w-[1000px] text-[17px] leading-relaxed text-evin-muted">
          Evin works with individuals, organisations and communities to help them become stronger, more resilient, effective, impactful and influential. We do this by strengthening governance structures, clarifying roles, improving information flow and building effective decision-making systems.
        </p>
        <div className="flex flex-wrap gap-3">
          {["Strong", "Resilient", "Effective", "Impactful", "Influential"].map((quality) => (
            <span key={quality} className="rounded-full bg-evin-tint px-5 py-2.5 font-semibold text-evin-blue">{quality}</span>
          ))}
        </div>
      </Section>

      <Section bg="tint" title="Vision and mission">
        <Grid min={300}>
          <Card title="Our vision">
            A passionate community of scholars dedicated to high-level teaching and research, created and shared with students, communities and partners for the benefit of society.
          </Card>
          <Card title="Our mission">
            To seek truth and disseminate knowledge through education and scholarly inquiry, pursuing this mission with integrity for the benefit of people and the world.
          </Card>
        </Grid>
      </Section>

      <Section title="Research frameworks">
        <p className="-mt-3 mb-8 max-w-[900px] text-[17px] leading-relaxed text-evin-muted">
          Evin&apos;s research has developed practical frameworks and tools for growth, distributed leadership and effective governance.
        </p>
        <Grid min={280}>
          <Card title="The Pyramid of Growth">
            A decision-making framework spanning strategy and planning, decision support, performance measurement and impact evaluation, and control.
          </Card>
          <Card title="Knowledge, values and behaviour maturity">
            A framework for analysing maturity across weak, moderate, high and strong levels.
          </Card>
          <Card title="The Four Practices of Distributed Leadership">
            Engaging, developing, enabling and empowering people in multi-stakeholder decision-making.
          </Card>
          <Card title="The Wheel of Leadership Effectiveness">
            A governance and accountability framework for delivering sustainable outcomes for individuals, organisations and communities.
          </Card>
        </Grid>
      </Section>

      <Section title="Programmes for three levels of management and leadership">
        <p className="-mt-3 mb-8 max-w-[900px] text-[17px] leading-relaxed text-evin-muted">
          Evin&apos;s advanced management and leadership development programmes are designed for people at different stages of their management journey.
        </p>
        <Grid min={280}>
          {programmes.map((programme) => (
            <article key={programme.href} className="rounded-xl border border-evin-line border-t-[5px] border-t-evin-orange bg-white p-5">
              <h3 className="mb-2 font-display text-xl font-bold text-evin-blue">{programme.title}</h3>
              <p className="mb-4 text-[15px] leading-relaxed text-evin-muted">{programme.audience}</p>
              <Link href={programme.href} className="font-semibold text-evin-blue underline">Explore programme</Link>
            </article>
          ))}
        </Grid>
      </Section>

      <Section bg="tint2" title="Our approach">
        <p className="mb-7 max-w-[1000px] text-[17px] leading-relaxed text-evin-muted">
          The Advanced Strategic Management and Leadership Decision Making programme combines face-to-face sessions, virtual live-online and self-paced learning, faculty-led sessions, discussion groups and executive coaching.
        </p>
        <Grid min={280}>
          <Card title="60 credit hours">
            Participants can earn a 60 credit-hour award after the blended learning sessions and a work-based project lasting six to twelve months.
          </Card>
          <Card title="Projects grounded in real challenges">
            Work-based projects and assignments address significant challenges in participants&apos; projects, programmes, organisations, businesses or institutions.
          </Card>
          <Card title="Meaningful organisational value">
            Projects aim to deliver measurable value through cost savings, improved efficiency or productivity, increased revenue or customers, or saving lives.
          </Card>
        </Grid>
        <div className="mt-8">
          <h3 className="mb-4 font-display text-xl font-bold text-evin-blue">Indicative project values</h3>
          <Grid min={220}>
            <Card title="Small projects">Over $100,000</Card>
            <Card title="Medium projects">Over $500,000</Card>
            <Card title="Large projects">Over $1,000,000</Card>
          </Grid>
        </div>
      </Section>

      <Section title="How we deliver">
        <Grid min={280}>
          {deliveryExperiences.map((experience) => (
            <Card key={experience.title} title={experience.title}>{experience.text}</Card>
          ))}
        </Grid>
      </Section>

      <Section bg="tint" title="What Evin focuses on">
        <Grid min={260}>
          {[
            ["Leadership and Management Development", "Developing effective leaders and managers who make sound strategic decisions."],
            ["Organisational Development", "Strengthening organisational performance through practical development work."],
            ["Research and Work-Based Learning", "Connecting knowledge with practical application in the workplace."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-r-xl border-l-4 border-evin-orange bg-white p-6">
              <h3 className="mb-2 font-display text-lg font-bold text-evin-blue">{title}</h3>
              <p className="text-evin-muted">{text}</p>
            </div>
          ))}
        </Grid>
      </Section>

      <CtaBand title="Explore what Evin offers" href="/programmes" label="View Our Programmes" />
    </>
  );
}
