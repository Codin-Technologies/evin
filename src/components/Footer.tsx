import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  const h = "mb-3 text-[13px] font-semibold uppercase tracking-[.12em] text-evin-orange";
  return (
    <footer className="bg-evin-navy text-white">
      <div className="mx-auto grid w-full gap-8 px-6 py-14 md:grid-cols-3 md:px-[50px]">
        <div><div className="mb-2.5 font-display text-[22px] font-bold">{SITE.name}</div><p className="leading-relaxed text-[#C9D6EE]">{SITE.tagline}.</p></div>
        <div><div className={h}>Contact</div>
          <div className="leading-8">Telephone: <a href={SITE.phoneHref}>{SITE.phone}</a><br />Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />Address: {SITE.address}<br />Website: <a href={SITE.url}>evin.ac.tz</a><br /><a href={SITE.whatsapp}>WhatsApp</a></div></div>
        <div><div className={h}>Explore</div>
          <div className="flex flex-col gap-1.5 text-[#C9D6EE]"><Link href="/programmes">Programmes</Link><Link href="/corporate-training">Corporate Training</Link><Link href="/insights">Research &amp; Insights</Link><Link href="/learning-experience">Learning Experience</Link><Link href="/contact">Contact Us</Link></div></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-[#C9D6EE]">© {new Date().getFullYear()} {SITE.name}</div>
    </footer>
  );
}
