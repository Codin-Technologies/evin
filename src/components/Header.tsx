"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, SITE, type NavItem } from "@/lib/site";

const LOGIN = "/student-portal";

const isActive = (path: string, item: NavItem) =>
  item.children ? item.children.some((c) => path === c.href || path.startsWith(`${c.href}/`)) : path === item.href || path.startsWith(`${item.href}/`);

export function Header() {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false); // mobile panel
  const [about, setAbout] = useState(false); // desktop dropdown
  const dropRef = useRef<HTMLLIElement>(null);
  const hoverAt = useRef(0); // a click right after hover-open must not close the menu

  useEffect(() => { setOpen(false); setAbout(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setAbout(false); setOpen(false); } };
    const onClick = (e: MouseEvent) => { if (dropRef.current && !dropRef.current.contains(e.target as Node)) setAbout(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-evin-navy text-[13px] text-[#C9D6EE] md:block">
        <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-10 py-2">
          <span className="truncate">{SITE.tagline}</span>
          <span className="flex shrink-0 items-center gap-5">
            <a href={SITE.phoneHref} className="hover:text-white">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
          </span>
        </div>
      </div>

      <div className="border-b border-evin-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-6 py-3 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="Evin School of Management, home" className="shrink-0 justify-self-start">
            <Image src="/brand/evin-logo.png" alt="Evin School of Management" width={720} height={370} priority className="h-12 w-auto md:h-14" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-medium text-evin-ink">
              {NAV.filter((item) => item.href !== LOGIN).map((item) => {
                const active = isActive(path, item);
                if (item.children) {
                  return (
                    <li key={item.label} ref={dropRef} className="relative" onPointerEnter={(e) => { if (e.pointerType === "mouse") { hoverAt.current = Date.now(); setAbout(true); } }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setAbout(false); }}>
                      <button type="button" aria-expanded={about} aria-controls="about-menu" onClick={() => setAbout((v) => (Date.now() - hoverAt.current < 800 ? true : !v))}
                        className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 transition-colors hover:text-evin-blue ${active ? "text-evin-blue" : ""}`}>
                        {item.label}
                        <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className={`transition-transform ${about ? "rotate-180" : ""}`}><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                      </button>
                      <div id="about-menu" hidden={!about} className="absolute left-0 top-full w-[560px] pt-3">
                        <div className="overflow-hidden rounded-2xl border border-evin-line bg-white shadow-[0_24px_60px_-20px_rgba(12,31,61,.35)]">
                          <ul className="grid grid-cols-2 gap-1 p-3">
                            {item.children.map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} className={`block rounded-xl px-4 py-3.5 transition-colors hover:bg-evin-paper ${path === c.href ? "bg-evin-paper" : ""}`}>
                                  <span className="block font-display text-[19px] font-bold text-evin-navy">{c.label}</span>
                                  <span className="mt-1 block text-[13px] leading-snug text-evin-soft">{c.description}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined}
                      className={`rounded-full px-4 py-2.5 transition-colors hover:text-evin-blue ${active ? "text-evin-blue" : ""}`}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href={LOGIN} aria-current={path === LOGIN ? "page" : undefined}
            className={`hidden items-center gap-2 justify-self-end whitespace-nowrap rounded-full px-6 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(11,79,156,0.55)] transition-[background-color,box-shadow,transform] hover:-translate-y-px hover:bg-evin-deep hover:shadow-[0_10px_22px_-8px_rgba(10,58,117,0.6)] lg:inline-flex ${path === LOGIN ? "bg-evin-deep" : "bg-evin-blue"}`}>
            <LockIcon />Student Login
          </Link>

          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-evin-line lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-[73px] overflow-y-auto bg-white lg:hidden">
        <nav aria-label="Mobile" className="px-6 pb-12 pt-4">
          {NAV.map((item) => item.children ? (
            <div key={item.label} className="border-b border-evin-line py-4">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-[.16em] text-evin-amber">{item.label}</div>
              <ul>
                {item.children.map((c) => (
                  <li key={c.href + c.label}><Link href={c.href} className="block py-2.5 font-display text-[24px] text-evin-navy">{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ) : item.href === LOGIN ? (
            <Link key={item.href} href={item.href} className="mt-6 flex items-center justify-center gap-2 rounded-full bg-evin-blue px-6 py-4 text-[17px] font-semibold text-white transition-colors hover:bg-evin-deep">
              <LockIcon />{item.label}
            </Link>
          ) : (
            <Link key={item.href} href={item.href} className="flex items-center gap-2 border-b border-evin-line py-4 font-display text-[24px] text-evin-navy">
              {item.label}
            </Link>
          ))}
          <div className="mt-8 space-y-2 text-[15px] text-evin-muted">
            <a href={SITE.phoneHref} className="block">{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="block">{SITE.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
    </svg>
  );
}
