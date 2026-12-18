insert into public.programmes (slug, title, category, accepts_applications, published) values
  ('leading-for-growth-and-effectiveness', 'Leading for Growth and Effectiveness', 'Executive development', true, true),
  ('design-your-future', 'Design Your Future', 'Junior and middle management', true, true),
  ('mastering-your-growth-and-effectiveness', 'Mastering Your Growth and Effectiveness', 'Middle and senior management', false, true)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  accepts_applications = excluded.accepts_applications,
  published = excluded.published;

insert into public.email_templates (key, subject, body) values
  ('application_received', 'We received your application ({{reference}})', 'Hello {{name}},\n\nThank you for applying to {{programme}}. Your reference number is {{reference}}.\n\nOur team will review your application and contact you with the outcome.\nYou can follow its progress here: {{link}}\n\nEvin School of Management'),
  ('application_in_review', 'Your application ({{reference}}) is being reviewed', 'Hello {{name}},\n\nYour application to {{programme}} is now under review.\n{{message}}\nTrack it here: {{link}}\n\nEvin School of Management'),
  ('application_info_requested', 'More information needed for application {{reference}}', 'Hello {{name}},\n\nWe need a little more information to continue with your application to {{programme}}:\n\n{{message}}\n\nPlease reply here: {{link}}\n\nEvin School of Management'),
  ('application_approved', 'Your application ({{reference}}) has been approved', 'Hello {{name}},\n\nCongratulations. Your application to {{programme}} has been approved.\n{{message}}\nPayment and enrolment instructions will follow.\nDetails: {{link}}\n\nEvin School of Management'),
  ('application_rejected', 'Update on your application ({{reference}})', 'Hello {{name}},\n\nThank you for your interest in {{programme}}. We are unable to offer you a place at this time.\n{{message}}\nDetails: {{link}}\n\nEvin School of Management')
on conflict (key) do nothing;
