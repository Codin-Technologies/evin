"use client";
import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/app/actions/types";

export interface AField { name: string; label: string; type?: string; required?: boolean; options?: (string | { value: string; label: string })[]; autoComplete?: string; defaultValue?: string; hint?: string; rows?: number; accept?: string }
const input = "w-full rounded-lg border border-[#B7C3DA] bg-white px-3.5 py-3 text-base text-evin-ink focus:outline-none focus:ring-2 focus:ring-evin-blue";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} className="rounded-lg bg-evin-blue px-6 py-3.5 font-semibold text-white disabled:opacity-60">{pending ? "Please wait…" : label}</button>;
}

export function ActionForm({ action, fields, cta, hidden = {}, encType, small = false }: {
  action: (s: FormState, fd: FormData) => Promise<FormState>; fields: AField[]; cta: string; hidden?: Record<string, string>; encType?: string; small?: boolean;
}) {
  const [state, formAction] = useFormState(action, {} as FormState);
  const err = state.errors ?? {};
  return (
    <form action={formAction} encType={encType} className="grid gap-4" noValidate>
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      {fields.map((f) => {
        const id = `f-${f.name}`, t = f.type ?? "text";
        return (
          <div key={f.name}>
            {t === "checkbox" ? null : <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-evin-ink">{f.label}{f.required && " *"}</label>}
            {t === "checkbox" ? <label className="flex items-center gap-2.5 text-[15px] font-medium"><input id={id} name={f.name} type="checkbox" className="h-4 w-4" />{f.label}</label> : t === "textarea" ? <textarea id={id} name={f.name} rows={f.rows ?? 4} required={f.required} defaultValue={f.defaultValue} className={input} aria-invalid={!!err[f.name]} />
              : t === "select" ? (
                <select id={id} name={f.name} required={f.required} defaultValue={f.defaultValue ?? ""} className={input} aria-invalid={!!err[f.name]}>
                  <option value="" disabled>Select an option</option>{f.options?.map((o) => typeof o === "string" ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>)
              : <input id={id} name={f.name} type={t} required={f.required} defaultValue={f.defaultValue} autoComplete={f.autoComplete} className={input} aria-invalid={!!err[f.name]} accept={t === "file" ? f.accept ?? ".pdf,.jpg,.jpeg,.png" : undefined} />}
            {f.hint && !err[f.name] && <p className="mt-1 text-sm text-evin-soft">{f.hint}</p>}
            {err[f.name] && <p className="mt-1 text-sm text-red-700">{err[f.name]}</p>}
          </div>
        );
      })}
      {err.form && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{err.form}</p>}
      {state.ok && state.message && <p role="status" className="rounded-lg bg-evin-tint2 p-3 text-sm text-evin-blue">{state.message}</p>}
      <div className={small ? "" : "pt-1"}><Submit label={cta} /></div>
    </form>
  );
}
