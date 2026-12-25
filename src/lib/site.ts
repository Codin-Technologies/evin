export const SITE = {
  name: "Evin School of Management",
  short: "Evin",
  tagline: "An Independent Centre for Research on Organisational Development & Work-Based Learning",
  motto: "Integrity of heart and skillfulness of hands.",
  founded: 2006,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://evin.ac.tz",
  // Confirm with Evin: the client's brochure sample uses +255 782 39 29 19.
  phone: "+255 766 13 2919",
  phoneHref: "tel:+255766132919",
  email: "info@evin.ac.tz",
  whatsapp: "https://wa.me/255766132919",
  address: "Dar es Salaam, Tanzania",
  languages: "English and Swahili",
};

/** Social accounts shown in the footer. Only entries with a URL are displayed; add Evin's real links when confirmed. */
export const SOCIAL: { network: "facebook" | "x" | "youtube" | "whatsapp" | "linkedin" | "instagram"; label: string; href?: string }[] = [
  { network: "facebook", label: "Facebook" },
  { network: "x", label: "X (Twitter)" },
  { network: "youtube", label: "YouTube" },
  { network: "whatsapp", label: "WhatsApp", href: SITE.whatsapp },
  { network: "linkedin", label: "LinkedIn" },
];

export type NavLink = { href: string; label: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** Main navigation, as agreed with the client. */
export const NAV: NavItem[] = [
  {
    href: "/about", label: "About Evin",
    children: [
      { href: "/about", label: "Our Story & Founder", description: "Who we are, our purpose and Dr Edward Gerald Ndilanha" },
      { href: "/#delivery", label: "Our Approach", description: "Five experiences of work-based learning" },
      { href: "/#frameworks", label: "Frameworks", description: "Four models developed through Evin's research" },
      { href: "/#roundtable", label: "Managers Roundtable", description: "Evin's community of practice for managers" },
    ],
  },
  { href: "/#pathways", label: "Programmes" }, // the home page's "signature executive journey" section
  { href: "/insights", label: "Research & Insights" },
  { href: "/news-events", label: "News & Events" },
  { href: "/contact", label: "Contact Us" },
  { href: "/student-portal", label: "Student Login" },
];

export const TBC = "[To be confirmed by Evin]";
