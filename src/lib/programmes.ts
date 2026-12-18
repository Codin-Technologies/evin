import type { Field } from "./forms";

export interface Programme {
  slug: string; title: string; category: string; intro: string; status: string;
  audience: string[]; whoHeadline: string; whoText: string; focus?: string;
  formats?: string[]; fee?: string; feeNote?: string;
  glance: { k: string; v: string }[];
  sessions?: { title: string; items: { label: string; sub: string }[] };
  places?: { text: string; items: string[] };
  journey?: { title: string; steps: { t: string; d: string }[] };
  develop?: string[];
  pending: string[];
  apply: { kind: "application" | "interest"; title: string; note?: string; cta: string; fields: Field[] };
}

const org: Field[] = [
  { name: "organisation", label: "Current organisation", type: "text" },
  { name: "jobTitle", label: "Current job title", type: "text" },
];

export const PROGRAMMES: Programme[] = [
  {
    slug: "leading-for-growth-and-effectiveness",
    title: "Leading for Growth and Effectiveness",
    category: "Executive development",
    intro: "An advanced strategic management and leadership programme for senior managers, executives and boards of directors.",
    status: "Open for registration",
    audience: ["Senior Managers", "Executives", "Board of Directors"],
    whoHeadline: "Built for senior leaders who shape organisational direction",
    whoText: "This programme is for senior managers, executives and board members who guide strategic decisions and organisational direction.",
    focus: "Explore the Wheel of Leadership Effectiveness, a governance and decision-making framework for delivering measurable sustainable outcomes. It draws on Inclusive Green Growth principles: inclusiveness, resilience, low carbon, resource efficiency, biodiversity and ecosystems, and innovation and green jobs.",
    formats: ["Virtual learning", "Live online sessions", "Self-paced learning", "Faculty-led sessions", "Discussions", "Executive coaching"],
    fee: "TZS 3,500,000", feeNote: "Current programme fee.",
    glance: [{ k: "Fee", v: "TZS 3,500,000" }, { k: "Format", v: "Blended learning" }, { k: "Locations", v: "Dar es Salaam, Arusha, Zanzibar, Mombasa and virtual" }, { k: "Next session", v: "Dar es Salaam, Jan 21–22, 2027" }],
    sessions: { title: "Face-to-face sessions 2027", items: [
      { label: "January 21–22, 2027", sub: "Dar es Salaam" }, { label: "April 15–16, 2027", sub: "Arusha" },
      { label: "July 15–16, 2027", sub: "Zanzibar" }, { label: "October 21–22, 2027", sub: "Mombasa" } ] },
    pending: ["Learning objectives", "Expected learning outcomes", "Curriculum", "Faculty and facilitators"],
    apply: { kind: "application", title: "Apply for this programme", cta: "Submit application", fields: [...org,
      { name: "location", label: "Preferred face-to-face session location", type: "select", required: true,
        options: ["Dar es Salaam – January 21–22, 2027", "Arusha – April 15–16, 2027", "Zanzibar – July 15–16, 2027", "Mombasa – October 21–22, 2027", "Virtual only"] }] },
  },
  {
    slug: "design-your-future",
    title: "Design Your Future",
    category: "Junior and middle management",
    intro: "A one-year accelerator and incubation programme for young adults, fresh graduates and junior managers looking to develop as owner-managers and turn ideas into income.",
    status: "2027 intakes",
    audience: ["Young adults and fresh graduates", "Aspiring owner-managers", "Practicing junior managers"],
    whoHeadline: "For young adults, graduates and junior managers ready to take charge",
    whoText: "Suitable for people in a gap year, fresh graduates aspiring to become owner-managers, and practicing junior managers. Structured projects, work, volunteering or missions, mentoring and coaching help build confidence and a take-charge mindset.",
    formats: ["Virtual learning", "Self-paced learning", "Faculty-led sessions", "Discussion groups", "Executive coaching sessions", "Practical assignments", "Work-based projects"],
    fee: "TZS 1,500,000", feeNote: "The programme fee covers tuition, books and case materials.",
    glance: [{ k: "Duration", v: "One year" }, { k: "Approach", v: "Work-based learning" }, { k: "Fee", v: "TZS 1,500,000" }, { k: "Where", v: "Virtual and regions across Tanzania" }],
    sessions: { title: "Start dates for 2027", items: ["January 5", "April 6", "July 6", "October 5"].map((d) => ({ label: d, sub: "2027 intake" })) },
    places: { text: "Learn virtually or in different locations and regions in Tanzania.", items: ["Zones", "Landscapes", "Seascapes", "Development corridors"] },
    pending: ["Learning objectives", "Programme structure", "Practical project work", "Faculty and mentors", "Programme calendar"],
    apply: { kind: "application", title: "Apply for this programme", cta: "Submit application", fields: [
      { name: "education", label: "Educational background", type: "text", required: true },
      { name: "intake", label: "Preferred intake", type: "select", required: true, options: ["January 5, 2027", "April 6, 2027", "July 6, 2027", "October 5, 2027"] },
      { name: "motivation", label: "Motivation for joining", type: "textarea" }] },
  },
  {
    slug: "mastering-your-growth-and-effectiveness",
    title: "Mastering Your Growth and Effectiveness",
    category: "Middle and senior management",
    intro: "A development programme for middle and senior managers in public and private sectors, focused on the Four Practices of Distributed Leadership.",
    status: "Available for enrolment",
    audience: ["Middle Managers", "Senior Managers", "Aspiring Middle and Senior Managers"],
    whoHeadline: "For managers ready to lead with greater effect",
    whoText: "For people practising or aspiring to middle and senior management roles who want to strengthen their leadership, strategic thinking and management effectiveness.",
    focus: "Explore the Four Practices of Distributed Leadership: engaging, developing, enabling and empowering people. The programme applies these practices to multi-level, multi-stakeholder decision-making.",
    fee: "TZS 2,500,000", feeNote: "Current programme fee.",
    glance: [{ k: "Fee", v: "TZS 2,500,000" }, { k: "Duration", v: "To be confirmed" }, { k: "Format", v: "To be confirmed" }, { k: "Dates", v: "To be confirmed" }],
    develop: ["Strategic management capabilities", "Leadership effectiveness", "Management decision-making", "Strategic thinking", "Professional growth", "Organisational contribution", "Leadership development"],
    pending: ["Duration", "Delivery format", "Dates and schedule", "Locations", "Curriculum", "Learning outcomes", "Faculty"],
    apply: { kind: "interest", title: "Express your interest", cta: "Express your interest",
      note: "Leave your details and Evin will contact you about the programme.", fields: [...org] },
  },
];
export const bySlug = (s: string) => PROGRAMMES.find((p) => p.slug === s);
