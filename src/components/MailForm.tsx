"use client";
import { useId, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import type { MailField } from "@/lib/mail-fields";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const control = "w-full rounded-lg border border-evin-line bg-white px-4 py-3 text-[16px] text-evin-ink transition-colors placeholder:text-evin-soft/70 hover:border-evin-soft/60 focus:border-evin-blue focus:outline-none focus:ring-2 focus:ring-evin-blue/20 aria-[invalid=true]:border-evin-red";

/**
 * Website-only enquiry form: validates in the browser, then opens the visitor's email app
 * with a pre-filled message to Evin. No data is stored or sent by the website itself.
 */
export function MailForm({ subject, fields, cta = "Send enquiry", intro }: { subject: string; fields: MailField[]; cta?: string; intro?: string }) {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = String(fd.get(f.name) ?? "").trim();
      if (f.required && !v) next[f.name] = `Please enter your ${f.label.toLowerCase()}.`;
      else if (f.type === "email" && v && !EMAIL.test(v)) next[f.name] = "Please enter a valid email address.";
      else if (v.length > 2000) next[f.name] = "Please shorten this answer.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`${id}-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const topic = String(fd.get("subject") ?? "").trim();
    const lines = fields.filter((f) => f.name !== "message").map((f) => `${f.label}: ${String(fd.get(f.name) ?? "").trim() || "-"}`);
    const message = String(fd.get("message") ?? "").trim();
    const body = [...lines, "", message].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(topic ? `${subject}: ${topic}` : subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {intro && <p className="text-[15px] leading-relaxed text-evin-muted sm:col-span-2">{intro}</p>}
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const err = errors[f.name];
        const common = { id: fid, name: f.name, required: f.required, "aria-invalid": !!err, "aria-describedby": err ? `${fid}-err` : undefined, className: control };
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={fid} className="mb-2 block text-[14px] font-semibold text-evin-ink">
              {f.label}{f.required ? <span className="text-evin-red" aria-hidden> *</span> : <span className="font-normal text-evin-soft"> (optional)</span>}
            </label>
            {f.type === "textarea" ? <textarea {...common} rows={5} />
              : f.type === "select" ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>Select an option</option>
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} />}
            {err && <p id={`${fid}-err`} className="mt-1.5 text-[14px] text-evin-red">{err}</p>}
          </div>
        );
      })}
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-3 rounded-full bg-evin-blue px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-evin-deep">{cta}</button>
        <span className="text-[13px] text-evin-soft">Opens your email app with your message ready to send.</span>
      </div>
      {sent && (
        <p role="status" className="rounded-lg bg-evin-paper p-4 text-[15px] text-evin-muted sm:col-span-2">
          If your email app did not open, write to <a className="font-semibold text-evin-blue underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a className="font-semibold text-evin-blue underline" href={SITE.phoneHref}>{SITE.phone}</a>.
        </p>
      )}
    </form>
  );
}

