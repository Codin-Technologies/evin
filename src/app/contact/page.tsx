import type { Metadata } from "next";
import { Eyebrow, wrap } from "@/components/ui";
import { MailForm } from "@/components/MailForm";
import { PERSON_FIELDS } from "@/lib/mail-fields";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Evin School of Management in Dar es Salaam by phone, email or WhatsApp about programmes, training for your organisation or the Managers Roundtable.",
  alternates: { canonical: "/contact" },
};

const TOPICS = ["Programme registration", "Design Your Future", "Mastering Your Growth and Effectiveness", "Leading for Growth and Effectiveness", "Training for my organisation", "Managers Roundtable", "Research and reviews", "Books", "Something else"];

export default function Contact() {
  return (
    <section className="relative">
      {/* Warm paper band behind the headline; the form card sits over it on the right and runs down into the page. */}
      <div aria-hidden className="absolute inset-x-0 top-0 hidden h-[400px] border-b border-evin-line bg-evin-paper lg:block" />
      <div className={`${wrap} relative grid pb-24 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[344px_auto] lg:gap-x-20 lg:pt-14`}>
        <div className="rise -mx-6 bg-evin-paper px-6 pb-14 pt-12 md:-mx-10 md:px-10 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:bg-transparent lg:p-0">
          <Eyebrow className="mb-6">Contact &amp; registration</Eyebrow>
          <h1 className="max-w-[18ch] font-display text-[44px] font-bold leading-[1.04] tracking-[-0.015em] text-evin-navy md:text-[64px]">Talk to Evin.</h1>
          <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-evin-muted md:text-xl">Questions about a programme, training for your organisation or the Managers Roundtable? Send us a message, call or chat on WhatsApp.</p>
        </div>

        <div className="rise rise-2 mt-12 rounded-2xl border border-evin-line bg-white p-7 shadow-[0_30px_70px_-36px_rgba(11,31,58,.35)] md:p-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start">
          <Eyebrow className="mb-4">Send a message</Eyebrow>
          <h2 className="mb-8 font-display text-[30px] font-bold text-evin-navy">How can we help?</h2>
          <MailForm subject="Website enquiry" cta="Send message" fields={[...PERSON_FIELDS, { name: "subject", label: "Topic", type: "select", required: true, options: TOPICS }, { name: "message", label: "Message", type: "textarea", required: true }]} />
        </div>

        <div className="mt-16 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:pt-14">
          <dl className="border-t border-evin-navy/80">
            {[
              ["Telephone", <a key="t" href={SITE.phoneHref} className="hover:text-evin-blue">{SITE.phone}</a>],
              ["Email", <a key="e" href={`mailto:${SITE.email}`} className="hover:text-evin-blue">{SITE.email}</a>],
            ].map(([k, v]) => (
              <div key={String(k)} className="border-b border-evin-line py-5">
                <dt className="text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">{k}</dt>
                <dd className="mt-1.5 font-display text-[24px] text-evin-navy">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={SITE.whatsapp} className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#1E7C4A] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#186A3F]">
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z" /></svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
