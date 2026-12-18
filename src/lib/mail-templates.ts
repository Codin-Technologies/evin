export const DEFAULT_TEMPLATES: Record<string, { label: string; subject: string; body: string }> = {
  application_received: { label: "Application acknowledgement", subject: "We received your application ({{reference}})",
    body: "Hello {{name}},\n\nThank you for applying to {{programme}}. Your reference number is {{reference}}.\n\nOur team will review your application and contact you with the outcome.\nYou can follow its progress here: {{link}}\n\nEvin School of Management" },
  application_in_review: { label: "Application in review", subject: "Your application ({{reference}}) is being reviewed",
    body: "Hello {{name}},\n\nYour application to {{programme}} is now under review.\n{{message}}\nTrack it here: {{link}}\n\nEvin School of Management" },
  application_info_requested: { label: "More information requested", subject: "More information needed for application {{reference}}",
    body: "Hello {{name}},\n\nWe need a little more information to continue with your application to {{programme}}:\n\n{{message}}\n\nPlease reply here: {{link}}\n\nEvin School of Management" },
  application_approved: { label: "Application approved", subject: "Your application ({{reference}}) has been approved",
    body: "Hello {{name}},\n\nCongratulations. Your application to {{programme}} has been approved.\n{{message}}\nPayment and enrolment instructions will follow.\nDetails: {{link}}\n\nEvin School of Management" },
  application_rejected: { label: "Application not successful", subject: "Update on your application ({{reference}})",
    body: "Hello {{name}},\n\nThank you for your interest in {{programme}}. We are unable to offer you a place at this time.\n{{message}}\nDetails: {{link}}\n\nEvin School of Management" },
};
export function render(tpl: string, vars: Record<string, string>) {
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? "");
}
