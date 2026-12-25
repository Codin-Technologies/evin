import Link from "next/link";
import { Btn, PageHero } from "@/components/ui";
import { NAV } from "@/lib/site";

export default function NotFound() {
  const links = [...(NAV.find((n) => n.children)?.children ?? []), ...NAV.filter((n) => !n.children)];
  return (
    <PageHero eyebrow="Error 404" title="We couldn't find that page." text="The page may have moved, or the address may be mistyped. These pages may help.">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Btn href="/">Back to home</Btn>
        {links.slice(0, 6).map((l) => <Link key={l.href + l.label} href={l.href} className="text-[15px] font-semibold text-evin-blue underline-offset-4 hover:underline">{l.label}</Link>)}
      </div>
    </PageHero>
  );
}
