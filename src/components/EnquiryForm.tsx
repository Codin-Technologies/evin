"use client";
import { useState, type FormEvent } from "react";
import type { Field, Kind } from "@/lib/forms";

const input = "w-full rounded-lg border border-[#B7C3DA] bg-white px-3.5 py-3 text-base text-evin-ink focus:outline-none focus:ring-2 focus:ring-evin-blue";

export function EnquiryForm({ kind, programme, fields, cta, compact = false }: { kind: Kind; programme?: string; fields: Field[]; cta: string; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    setState("sending"); setErrors({}); setMessage("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, programme, data }) });
      const json = await res.json();
      if (res.ok) { setRef(json.reference); setState("done"); form.reset(); return; }
      setErrors(json.errors ?? {}); setMessage(json.error ?? "Please check the highlighted fields."); setState("error");
    } catch { setMessage("Could not send. Check your connection and try again."); setState("error"); }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-xl bg-evin-tint2 p-6">
        <div className="font-display text-xl font-bold text-evin-blue">Thank you. We have received your message.</div>
        <p className="mt-2 text-evin-muted">Your reference number is <strong>{ref}</strong>. Please keep it for any follow-up.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} noValidate className={compact ? "flex flex-wrap gap-2.5" : "grid gap-4"}>
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      {fields.map((f) => (
        <div key={f.name} className={compact ? "" : undefined}>
          <label htmlFor={`${kind}-${f.name}`} className={compact ? "sr-only" : "mb-1.5 block text-sm font-semibold text-evin-ink"}>{f.label}{f.required && " *"}</label>
          {f.type === "textarea" ? (
            <textarea id={`${kind}-${f.name}`} name={f.name} rows={4} required={f.required} className={input} aria-invalid={!!errors[f.name]} />
          ) : f.type === "select" ? (
            <select id={`${kind}-${f.name}`} name={f.name} required={f.required} defaultValue="" className={input} aria-invalid={!!errors[f.name]}>
              <option value="" disabled>Select an option</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input id={`${kind}-${f.name}`} name={f.name} type={f.type} required={f.required} placeholder={compact ? f.label : undefined} className={input} aria-invalid={!!errors[f.name]} />
          )}
          {errors[f.name] && <p className="mt-1 text-sm text-red-700">{errors[f.name]}</p>}
        </div>
      ))}
      <div>
        <button type="submit" disabled={state === "sending"} className="rounded-lg bg-evin-blue px-6 py-3.5 font-semibold text-white disabled:opacity-60">{state === "sending" ? "Sending…" : cta}</button>
        {state === "error" && message && <p role="alert" className="mt-2 text-sm text-red-700">{message}</p>}
      </div>
    </form>
  );
}
