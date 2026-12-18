import Link from "next/link";
import type { ReactNode } from "react";
import { STATUS_LABEL } from "@/lib/services/applications";
import type { AppStatus } from "@/db/schema";

export const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-evin-line border-t-[6px] border-t-evin-orange bg-white p-7 ${className}`}>{children}</div>
);
export function AuthShell({ title, text, children, foot }: { title: string; text?: string; children: ReactNode; foot?: ReactNode }) {
  return (
    <section className="bg-evin-tint">
      <div className="mx-auto max-w-[520px] px-6 py-16">
        <h1 className="mb-2 font-display text-3xl font-extrabold text-evin-blue">{title}</h1>
        {text && <p className="mb-6 text-evin-muted">{text}</p>}
        <Panel>{children}</Panel>
        {foot && <div className="mt-5 text-center text-[15px] text-evin-muted">{foot}</div>}
      </div>
    </section>
  );
}
const tone: Record<AppStatus, string> = { submitted: "bg-evin-tint2 text-evin-blue", in_review: "bg-evin-tint2 text-evin-blue", info_requested: "bg-amber-100 text-amber-900", approved: "bg-green-100 text-green-900", rejected: "bg-red-100 text-red-900", withdrawn: "bg-gray-200 text-gray-700" };
export const StatusBadge = ({ status }: { status: AppStatus }) => <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-semibold ${tone[status]}`}>{STATUS_LABEL[status]}</span>;
export const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Dar_es_Salaam" });
export const fmtTime = (d: Date) => d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Dar_es_Salaam" }) + " EAT";
export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => <Link href={href} className="font-semibold text-evin-blue underline">{children}</Link>;
export function Dl({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[200px_1fr]">{rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-sm font-semibold text-evin-soft">{k}</dt><dd className="text-evin-ink">{v || "—"}</dd></div>)}</dl>;
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${value}% complete`}>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-evin-line"><div className="h-full rounded-full bg-evin-orange" style={{ width: `${value}%` }} /></div>
      <span className="w-10 text-right text-sm font-semibold text-evin-blue">{value}%</span>
    </div>
  );
}
export function SessionItem({ s, instructor }: { s: { id: string; title: string; description: string | null; startsAt: Date; endsAt: Date; provider: "zoom" | "meet" | "teams" | "other"; meetingUrl: string }; instructor?: string | null }) {
  const label = { zoom: "Zoom", meet: "Google Meet", teams: "Microsoft Teams", other: "Online meeting" }[s.provider];
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-evin-tint p-4">
      <div><div className="font-semibold text-evin-ink">{s.title}</div><div className="text-sm text-evin-soft">{fmtTime(s.startsAt)} · {label}{instructor ? ` · ${instructor}` : ""}</div>{s.description && <p className="mt-1 text-sm text-evin-muted">{s.description}</p>}</div>
      <a href={s.meetingUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-evin-blue px-4 py-2 font-semibold text-white">Join</a>
    </li>
  );
}
