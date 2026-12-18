import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { InsightsBrowser } from "@/components/InsightsBrowser";
import { EnquiryForm } from "@/components/EnquiryForm";
import { published } from "@/lib/insights";
import { formFor } from "@/lib/forms";

export const metadata: Metadata = { title: "Research & Insights", description: "Case studies, organisational assessments, tools in practice, reports and articles from Evin School of Management.", alternates: { canonical: "/insights" } };

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Research & Insights" title="Evin's work in practice" text="Case studies, organisational assessments, tools in practice, reports and articles. Client work is published only with the client's consent." />
      <InsightsBrowser items={published()} />
      <section className="bg-evin-orange"><div className="mx-auto flex w-full flex-wrap items-center justify-between gap-6 px-6 py-12 md:px-[50px]">
        <div><h2 className="font-display text-[28px] font-bold text-evin-navy">Get new insights by email</h2><p className="font-medium text-evin-navy">Subscribe to the Evin newsletter.</p></div>
        <EnquiryForm kind="newsletter" fields={formFor("newsletter")!} cta="Subscribe" compact />
      </div></section>
    </>
  );
}
