import Link from "next/link";
import type { Programme } from "@/lib/programmes";

export function ProgrammeCard({ p }: { p: Programme }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-xl border border-evin-line border-t-[5px] border-t-evin-orange bg-white p-7">
      <div className="text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">{p.category}</div>
      <h3 className="font-display text-2xl font-bold leading-snug text-evin-blue">{p.title}</h3>
      <p className="text-[15px] leading-relaxed text-evin-muted">{p.intro}</p>
      <ul className="flex-1 space-y-1.5 text-[15px] text-evin-ink">{p.glance.map((g) => <li key={g.k}><strong>{g.k}:</strong> {g.v}</li>)}</ul>
      <div className="text-[13px] font-semibold">{p.status}</div>
      <Link href={`/programmes/${p.slug}`} className="rounded-lg bg-evin-blue px-5 py-3 text-center font-semibold text-white hover:opacity-90">{p.apply.kind === "interest" ? "View programme" : "View and apply"}</Link>
    </div>
  );
}
