import type { Metadata } from "next";
import Link from "next/link";
import { Bars, wrap } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student Login",
  description: "The Evin student portal is coming soon.",
  alternates: { canonical: "/student-portal" },
  robots: { index: false },
};

export default function StudentPortal() {
  return (
    <section className="bg-evin-paper">
      <div className={`${wrap} grid min-h-[70vh] items-center gap-16 py-20 lg:grid-cols-[1.2fr_1fr]`}>
        <div className="rise">
          <Bars className="mb-8" />
          <p className="text-[12px] font-semibold uppercase tracking-[.18em] text-evin-amber">Student portal · Coming soon</p>
          <h1 className="mt-5 max-w-[16ch] font-display text-[44px] font-bold leading-[1.05] text-evin-navy md:text-[64px]">Your learning space is on its way.</h1>
          <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-evin-muted">We are preparing the Evin student portal. Enrolled participants will be able to follow their programme, access course materials, join live sessions and submit assignments in one place.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Student support")}`} className="inline-flex items-center gap-3 rounded-full bg-evin-blue px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-evin-deep">Email student support</a>
            <Link href="/" className="inline-flex items-center gap-3 rounded-full border border-evin-navy/25 px-6 py-3.5 text-[15px] font-semibold text-evin-navy hover:border-evin-navy">Back to home</Link>
          </div>
        </div>
        <div className="rise rise-2 rounded-2xl bg-white p-8 ring-1 ring-evin-line md:p-10">
          <h2 className="font-display text-[24px] text-evin-navy">Current participants</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-evin-muted">Until the portal opens, your programme team will share materials and session links with you directly.</p>
          <dl className="mt-6 border-t border-evin-line">
            <div className="border-b border-evin-line py-4"><dt className="text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">Email</dt><dd className="mt-1"><a href={`mailto:${SITE.email}`} className="font-semibold text-evin-blue">{SITE.email}</a></dd></div>
            <div className="border-b border-evin-line py-4"><dt className="text-[12px] font-semibold uppercase tracking-[.16em] text-evin-soft">Phone</dt><dd className="mt-1"><a href={SITE.phoneHref} className="font-semibold text-evin-blue">{SITE.phone}</a></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
