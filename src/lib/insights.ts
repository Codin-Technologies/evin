export type InsightType = "Case Study" | "Tool in Practice" | "Report" | "Article";
export interface Insight { slug: string; type: InsightType; title: string; date: string; industry: string; summary: string; approved: boolean; href?: string }
// Published items go here (later: from the database, only when approved by an administrator).
// Client assessments must be published only with the client's consent, or anonymised.
export const INSIGHTS: Insight[] = [
  {
    slug: "crdb-bank-review",
    type: "Report",
    title: "CRDB Bank Plc: Critical Review of Financial and Sustainability Disclosures",
    date: "2026-11-11",
    industry: "Banking and financial services",
    summary: "An independent review of CRDB Bank Plc's 2025 financial and sustainability reporting and Q3 2026 results against Evin's IGG Framework. It finds strong financial performance, with IGG outcomes and attribution still emerging.",
    approved: true,
    href: "/insights/crdb-bank-review",
  },
  {
    slug: "twiga-cement-review",
    type: "Report",
    title: "Twiga Cement: Critical Review of Financial and Sustainability Disclosures",
    date: "2026-11-11",
    industry: "Cement and manufacturing",
    summary: "An independent, desk-based third-party opinion assessing Twiga Cement's 2025 audited disclosures and Q3 2026 interim results against Evin's IGG Framework. It finds strong governance and safety, with decarbonisation, inclusion and community outcomes still emerging.",
    approved: true,
    href: "/insights/twiga-cement-review",
  },
];
export const TYPES: ("All" | InsightType)[] = ["All", "Case Study", "Tool in Practice", "Report", "Article"];
export const published = () => INSIGHTS.filter((i) => i.approved).sort((a, b) => b.date.localeCompare(a.date));
export const formatInsightDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
