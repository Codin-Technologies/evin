import { PROGRAMMES } from "./programmes";

export type FieldType = "text" | "email" | "tel" | "number" | "select" | "textarea";
export interface Field { name: string; label: string; type: FieldType; required?: boolean; options?: string[] }
export type Kind = "contact" | "application" | "interest" | "corporate" | "newsletter";
export const KINDS: Kind[] = ["contact", "application", "interest", "corporate", "newsletter"];

const person: Field[] = [
  { name: "fullName", label: "Full name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Telephone", type: "tel" },
];

export function formFor(kind: Kind, programme?: string): Field[] | null {
  switch (kind) {
    case "newsletter": return [{ name: "email", label: "Email", type: "email", required: true }];
    case "contact": return [...person, { name: "subject", label: "Subject", type: "select", required: true,
      options: ["Programme enquiry", "Corporate training", "Managers Roundtable", "General enquiry"] },
      { name: "message", label: "Message", type: "textarea", required: true }];
    case "corporate": return [
      { name: "organisation", label: "Organisation name", type: "text", required: true },
      { name: "fullName", label: "Contact person", type: "text", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Telephone", type: "tel" },
      { name: "employees", label: "Number of employees to train", type: "number" },
      { name: "request", label: "What would you like?", type: "select", required: true, options: ["Customised training", "Quotation", "Consultation"] },
      { name: "requirements", label: "Training requirements", type: "textarea", required: true }];
    case "application":
    case "interest": {
      const p = PROGRAMMES.find((x) => x.slug === programme);
      if (!p || p.apply.kind !== kind) return null;
      return [...person, ...p.apply.fields];
    }
  }
}

export type Result = { ok: true; clean: Record<string, string> } | { ok: false; errors: Record<string, string> };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(fields: Field[], data: unknown): Result {
  const src = (typeof data === "object" && data !== null ? data : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {}; const clean: Record<string, string> = {};
  for (const f of fields) {
    const raw = src[f.name];
    const v = (typeof raw === "string" || typeof raw === "number" ? String(raw) : "").trim();
    if (!v) { if (f.required) errors[f.name] = `${f.label} is required`; continue; }
    if (v.length > (f.type === "textarea" ? 3000 : 200)) errors[f.name] = `${f.label} is too long`;
    else if (f.type === "email" && !EMAIL.test(v)) errors[f.name] = "Enter a valid email address";
    else if (f.type === "tel" && !/^[+\d][\d\s()-]{6,19}$/.test(v)) errors[f.name] = "Enter a valid telephone number";
    else if (f.type === "number" && !(Number.isInteger(+v) && +v > 0 && +v < 100000)) errors[f.name] = "Enter a whole number";
    else if (f.type === "select" && !f.options?.includes(v)) errors[f.name] = `Choose a valid ${f.label.toLowerCase()}`;
    else clean[f.name] = v;
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, clean };
}
