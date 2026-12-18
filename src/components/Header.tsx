import Link from "next/link";
import { EvinLogo } from "./Logos";
import { NAV } from "@/lib/site";

export function Header() {
  return (
    <header className="bg-evin-blue">
      <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-4 px-6 py-3 md:px-[50px]">
        <Link href="/" aria-label="Evin School of Management home" className="rounded-lg bg-white px-2.5 py-1"><EvinLogo className="block h-14 w-auto" /></Link>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-white">
          {NAV.filter((n) => n.href !== "/").map((n) => <Link key={n.href} href={n.href} className="hover:opacity-80">{n.label}</Link>)}
          <Link href="/login" className="hover:opacity-80">Student Login</Link>
          <Link href="/programmes" className="rounded-lg bg-evin-orange px-4 py-2.5 font-semibold text-evin-navy">Apply Now</Link>
        </nav>
      </div>
    </header>
  );
}
