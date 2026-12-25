import Image from "next/image";
import Link from "next/link";
import { NAV, SITE, SOCIAL } from "@/lib/site";
import { BackToTop } from "./BackToTop";

const COMPANY = NAV.find((n) => n.children)?.children ?? [];
const INFORMATION = NAV.filter((n) => !n.children);

const ICONS: Record<(typeof SOCIAL)[number]["network"], JSX.Element> = {
  facebook: <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.9c0-.6.4-.9 1-.9z" />,
  x: <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />,
  youtube: <path d="M23 7.5a3 3 0 00-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 001 7.5 31 31 0 00.6 12 31 31 0 001 16.5a3 3 0 002.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 002.1-2.1 31 31 0 00.4-4.5 31 31 0 00-.4-4.5zM9.8 15V9l5.4 3-5.4 3z" />,
  whatsapp: <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z" />,
  instagram: <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.4.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.4.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.4-.1-4s0-3 .1-4C3.9 5.3 5.3 4 8 3.9c1-.1 1.4-.1 4-.1zM12 2c-2.7 0-3.1 0-4.1.1C4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2z" />,
};

export function Footer() {
  const heading = "mb-7 font-display text-[22px] font-bold text-evin-orange";
  const link = "text-[#C9D6EE] transition-colors hover:text-white";
  const social = SOCIAL.filter((s) => s.href);
  return (
    <footer className="bg-evin-navy text-white">
      <div className="mx-auto max-w-site px-6 md:px-10">
        <div className="grid gap-12 pb-16 pt-20 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1.45fr] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1 lg:pr-10">
            <Link href="/" aria-label={`${SITE.name}, home`} className="inline-block rounded-xl bg-white px-4 py-2.5">
              <Image src="/brand/evin-logo.png" alt={SITE.name} width={720} height={370} className="h-12 w-auto" />
            </Link>
            <p className="mt-7 max-w-[44ch] text-[16px] leading-[1.75] text-[#C9D6EE]">
              {SITE.name} is an independent centre for research on organisational development and work-based learning, developing managers and leaders with integrity of heart and skillfulness of hands since {SITE.founded}.
            </p>
          </div>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className={heading}>Company</h2>
            <ul className="space-y-4 text-[16px]">
              {COMPANY.map((l) => <li key={l.href + l.label}><Link href={l.href} className={link}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <nav aria-labelledby="footer-info">
            <h2 id="footer-info" className={heading}>Information</h2>
            <ul className="space-y-4 text-[16px]">
              {INFORMATION.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h2 className={heading}>Contact Us</h2>
            <address className="not-italic">
              <p className="text-[16px] leading-[1.75] text-[#C9D6EE]">{SITE.address}<br />Programmes delivered in {SITE.languages}</p>
              <p className="mt-6 text-[16px] text-[#C9D6EE]"><span className="font-semibold text-white">Phone : </span><a href={SITE.phoneHref} className={link}>{SITE.phone}</a></p>
              <p className="mt-3 text-[16px] text-[#C9D6EE]"><span className="font-semibold text-white">Email : </span><a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a></p>
            </address>
            {social.length > 0 && (
              <ul className="mt-7 flex items-center gap-6" aria-label="Social media">
                {social.map((s) => (
                  <li key={s.network}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="block text-evin-orange transition-colors hover:text-white">
                      <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="currentColor">{ICONS[s.network]}</svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="border-t border-white/15 pb-28 pt-8 text-center text-[15px] text-[#AFC2E2] md:pb-8">
          © Copyright {new Date().getFullYear()} {SITE.name} | Est. {SITE.founded}, Dar es Salaam, Tanzania.
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
