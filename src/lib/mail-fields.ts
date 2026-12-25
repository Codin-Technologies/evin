/** Field definitions for the website's email-based enquiry forms (shared by server pages and the client form). */
export type MailField = {
  name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean; options?: string[]; autoComplete?: string; half?: boolean;
};

export const PERSON_FIELDS: MailField[] = [
  { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
  { name: "organisation", label: "Organisation", autoComplete: "organization", half: true },
];
