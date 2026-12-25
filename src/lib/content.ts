/**
 * Editorial content for the public website, taken from Evin's own material
 * (the client's programme briefing and the earlier approved site copy).
 * Edit wording here; the pages only lay it out.
 */

export const STATS = [
  { value: "1,000+", label: "Managers and leaders trained" },
  { value: "200+", label: "Private and public organisations" },
  { value: "2006", label: "Developing leaders since" },
  { value: "10", label: "Leaders at most in each cohort" },
];

export const CHALLENGES = [
  {
    n: "01", title: "Growth & expansion",
    text: "Scaling beyond founder capacity: strategy-to-execution gaps, market entry and performance management under volatility.",
    points: ["Strategy and planning maturity", "Decision and support systems", "Operations and execution discipline", "Growth and impact evaluation loops"],
  },
  {
    n: "02", title: "Succession",
    text: "Continuity of leadership: tacit knowledge loss, next-generation readiness and the transmission of values.",
    points: ["A multi-level leadership pipeline", "Knowledge, values and behaviour maturity", "Distributed leadership practices", "Governance and accountability"],
  },
  {
    n: "03", title: "Retention",
    text: "Keeping and growing talent: engagement, culture and systemic effectiveness beyond compensation.",
    points: ["Enabling and empowering cultures", "Trust and tolerance", "From individual to systemic impact", "Sustainable outcomes"],
  },
];

export type PathwayDetail = { k: "Target group" | "Focus" | "Duration" | "Format" | "Duration & format" | "Locations"; v: string };

/**
 * The three pathways, in order of progression.
 * Card details (strap, status, fee, details, dates) follow the client's programme sample
 * and are shown in full on the home page cards.
 */
export const PATHWAYS: {
  slug: string; n: string; level: string; stage: string; short: string; tagline: string;
  strap: string; status: string; fee: string; feeNote?: string; register: string;
  details: PathwayDetail[];
  dates?: { title: string; items: { d: string; place: string }[] };
}[] = [
  {
    slug: "design-your-future", n: "01", level: "Graduate", stage: "Foundation", short: "Design Your Future",
    tagline: "Strategic clarity and personal effectiveness for graduates and junior managers.",
    strap: "Strategic clarity · Personal effectiveness architecture",
    status: "Open", fee: "TZS 1,500,000", register: "Register Pathway 01",
    details: [
      { k: "Target group", v: "Youth and graduate executives" },
      { k: "Focus", v: "Mastering personal and organisational change and effectiveness" },
      { k: "Duration", v: "6 months" },
      { k: "Format", v: "Blended: mentoring, retreats and work-based labs" },
    ],
  },
  {
    slug: "mastering-your-growth-and-effectiveness", n: "02", level: "Middle & senior managers", stage: "Core mastery", short: "Mastering Your Growth",
    tagline: "Performance mastery and execution discipline for managers and functional heads.",
    strap: "Performance mastery · Execution discipline",
    status: "Open · Cohort 28", fee: "$1,500", register: "Register Pathway 02",
    details: [
      { k: "Target group", v: "Middle and senior managers, functional heads" },
      { k: "Focus", v: "Advanced strategic management and leadership decision-making" },
      { k: "Locations", v: "Dar es Salaam, Arusha and virtual: peer retreats and strategy labs" },
      { k: "Duration & format", v: "9 months · Peer retreats and strategy labs · Blended mentoring" },
    ],
  },
  {
    slug: "leading-for-growth-and-effectiveness", n: "03", level: "Executives & boards", stage: "Board level", short: "Leading for Growth",
    tagline: "Governance, distributed leadership and succession for executives and board members.",
    strap: "Governance · Distributed leadership · Succession",
    status: "Open for registration", fee: "$1,700", register: "Register Pathway 03",
    details: [
      { k: "Target group", v: "Executives, board members, senior managers and business owners" },
      { k: "Focus", v: "Advanced strategic management and leadership decision-making: governance, distributed leadership, systemic impact and succession" },
      { k: "Format", v: "Blended virtual: live online and self-paced, with faculty-led sessions, discussion and executive coaching" },
      { k: "Locations", v: "Dar es Salaam, Arusha, Zanzibar and Mombasa" },
    ],
    dates: { title: "Dates 2026", items: [
      { d: "19–20 Mar", place: "Dar es Salaam" }, { d: "18–19 Jun", place: "Arusha" },
      { d: "24–25 Sep", place: "Zanzibar" }, { d: "17–18 Dec", place: "Mombasa" },
    ] },
  },
];

export const EXPERIENCES = [
  {
    n: "i", title: "Mentoring",
    meta: ["1–3 hours a day", "Face-to-face or virtual", "One-to-one with a coach and a peer"],
    text: "Flexible, tailored executive mentoring: a live one-to-one experience with a coach and a peer, focused on clarity in decision-making and personal effectiveness.",
  },
  {
    n: "ii", title: "Private and peer retreats",
    meta: ["Monthly", "Full day", "Up to 10 managers and leaders"],
    text: "Small teams from different backgrounds regain vision and direction. They celebrate wins, focus on self-improvement and develop a leadership strategic plan. Leaders learn better with others who know where they are going.",
  },
  {
    n: "iii", title: "Strategy and visioning",
    meta: ["Quarterly", "1–5 days off-site", "Executive excursions"],
    text: "Off-site immersion for crucial strategic matters. Special, memorable moments in leadership settings designed to inspire: strategic positioning, succession design and growth.",
  },
  {
    n: "iv", title: "Reflection",
    meta: ["Flexible", "Guided review", "Integrated questions and activities"],
    text: "Guided reviews that help executives, managers and leaders gain clarity on business processes and personal improvement, leading to breakthroughs.",
  },
  {
    n: "v", title: "Team experiences",
    meta: ["On-site", "Lab format", "Whole-team alignment"],
    text: "A strategic management and leadership decision lab brought to your organisation, so managers and leaders share key concepts and insights and the organisation improves as a system.",
  },
];

export const FOUNDER = {
  name: "Dr Edward Gerald Ndilanha",
  credentials: "PhD, CPA, MBA",
  role: "Founder and Lead Specialist",
  specialism: "Organisational Development and Development Financing Specialist",
  photo: "/people/edward-ndilanha.jpg",
  summary: "Dr Ndilanha founded Evin School of Management to develop managers and leaders with integrity of heart and skillfulness of hands, able to address growth and expansion, succession and retention.",
  expertise: "A strong background in policy, strategic management and the leadership of internationally financed development projects. He facilitates the design, development, implementation and evaluation of policies, strategies, projects and programmes in ESG, Inclusive Green Growth (IGG), Market Systems Development (MSD), Making Markets Work for the Poor (M4P) and inclusive systems approaches.",
  experience: "More than 20 years in senior management, advisory, consulting and research for the private sector and international NGOs, working closely with government ministries and agencies, and facilitating multi-stakeholder decision-making on policy, strategy, projects and programmes.",
  outcomes: "His work addresses interconnected development outcomes: ecosystem degradation, climate change, poverty, livelihoods, pandemics, financial inclusion and agribusiness value chains, with a systemic perspective across sectors and levels.",
  research: "His research treats knowledge, skills and ideas as adaptive capabilities for driving growth and achieving effectiveness at individual, organisational and community level. It has produced Evin's theories, models and frameworks.",
  fields: ["ESG", "Inclusive Green Growth", "MSD / M4P", "Inclusive systems", "Adaptive capabilities"],
};

/** Evin's four frameworks. Card copy (tagline, body, points, note) follows the client's programme sample. */
export const FRAMEWORKS: {
  id: "pyramid" | "maturity" | "practices" | "wheel"; numeral: string; title: string; kicker: string; summary: string;
  tagline: string; body: string; points: { t: string; d: string }[]; note?: string;
}[] = [
  {
    id: "pyramid", numeral: "I", title: "The Pyramid of Growth and Effectiveness", kicker: "Growth normative framework · © 2010",
    summary: "Four hierarchies of growth, mapped against level of impact, influence and performance.",
    tagline: "Four hierarchies, one performance axis.",
    body: "A growth normative decision-making framework with four hierarchies of growth. It maps level of impact, influence and performance against organisational maturity.",
    points: [
      { t: "Strategy & planning", d: "Normative direction, visioning and resource orchestration." },
      { t: "Decision & support", d: "Data, insight and multi-stakeholder sense-making." },
      { t: "Operations & execution", d: "Systems, accountability and disciplined execution." },
      { t: "Growth & impact evaluation", d: "Learning loops, systemic impact, profitability and control." },
    ],
    note: "Executive use: assess where growth is constrained, then target interventions precisely.",
  },
  {
    id: "maturity", numeral: "II", title: "Normative Decision-Making", kicker: "Maturity framework",
    summary: "Knowledge, values and behaviour maturity across four contexts, from engaging to empowering.",
    tagline: "Four contexts of maturity: engaging to empowering.",
    body: "A normative framework for analysing knowledge, values and behaviour maturity across four specified contexts and spaces, from weak to strong control.",
    points: [
      { t: "Engaging · weak control", d: "Entry, orientation and shared understanding." },
      { t: "Developing · moderate control", d: "Capability building and guided practice." },
      { t: "Enabling · high control", d: "Autonomy within clear accountability." },
      { t: "Empowering · strong control", d: "Self-directed leadership for systemic impact." },
    ],
  },
  {
    id: "practices", numeral: "III", title: "The Four Practices of Distributed Leadership", kicker: "Leadership framework",
    summary: "Multi-stakeholder, multi-level and multi-dimensional decision-making.",
    tagline: "Multi-stakeholder, multi-level, multi-dimensional.",
    body: "Coupled with normative decision-making, the four practices of distributed leadership put managers' and leaders' contribution to growth and effectiveness at the centre.",
    points: [
      { t: "1 · Engaging", d: "Engaging stakeholders' knowledge, values and culture to plan for growth." },
      { t: "2 · Developing", d: "Defining maturity levels and using shared leadership to drive growth." },
      { t: "3 · Enabling", d: "Building self-leadership, trust and tolerance of ambiguity." },
      { t: "4 · Empowering", d: "Distributing leadership and reviewing performance through teams and peers." },
    ],
  },
  {
    id: "wheel", numeral: "IV", title: "The Wheel of Leadership Effectiveness", kicker: "Governance & accountability · IGG",
    summary: "A governance and accountability compass, from tolerance to community impact.",
    tagline: "A governance compass from tolerance to community impact.",
    body: "Inclusive Green Growth (IGG) sits at the centre. Leadership and decision-making connect individual outcomes to profitability, systemic change and community social impact.",
    points: [
      { t: "Tolerance", d: "Diverse actors' knowledge, skills and ideas in inclusive spaces." },
      { t: "Engaging", d: "Stakeholder engagement for common goals and a shared vision." },
      { t: "Developing", d: "Adopting the six IGG principles for multidisciplinary cooperation." },
      { t: "Enabling", d: "Mobilising resources through private-sector, donor and bank partnerships." },
      { t: "Empowering", d: "IGG policies that support sustainable development outcomes." },
      { t: "Trust", d: "Interconnected outcomes across individual, organisational and systemic levels." },
    ],
  },
];

export const BOOKS = [
  { title: "The Wheel of Leaders Effectiveness", price: "TZS 30,000", format: "Digital" },
  { title: "The Four Practices of Distributed Leadership", price: "TZS 30,000", format: "Digital" },
  { title: "The Pyramid of Growth and Effectiveness", price: "TZS 20,000", format: "Digital" },
];

/** Dated programme sessions for News & Events and the home page. Keep in step with programmes.ts. */
export const EVENTS = [
  { date: "2027-01-05", title: "Design Your Future: January intake", place: "Virtual and regions across Tanzania", slug: "design-your-future" },
  { date: "2027-01-21", end: "2027-01-22", title: "Leading for Growth and Effectiveness: face-to-face session", place: "Dar es Salaam", slug: "leading-for-growth-and-effectiveness" },
  { date: "2027-04-06", title: "Design Your Future: April intake", place: "Virtual and regions across Tanzania", slug: "design-your-future" },
  { date: "2027-04-15", end: "2027-04-16", title: "Leading for Growth and Effectiveness: face-to-face session", place: "Arusha", slug: "leading-for-growth-and-effectiveness" },
  { date: "2027-07-06", title: "Design Your Future: July intake", place: "Virtual and regions across Tanzania", slug: "design-your-future" },
  { date: "2027-07-15", end: "2027-07-16", title: "Leading for Growth and Effectiveness: face-to-face session", place: "Zanzibar", slug: "leading-for-growth-and-effectiveness" },
  { date: "2027-10-05", title: "Design Your Future: October intake", place: "Virtual and regions across Tanzania", slug: "design-your-future" },
  { date: "2027-10-21", end: "2027-10-22", title: "Leading for Growth and Effectiveness: face-to-face session", place: "Mombasa", slug: "leading-for-growth-and-effectiveness" },
];

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts });
export function eventParts(e: { date: string; end?: string }) {
  const day = e.end ? `${fmt(e.date, { day: "numeric" })}–${fmt(e.end, { day: "numeric" })}` : fmt(e.date, { day: "numeric" });
  return { day, month: fmt(e.date, { month: "short" }), year: fmt(e.date, { year: "numeric" }), long: `${day} ${fmt(e.date, { month: "long", year: "numeric" })}` };
}

/**
 * "What Students Say" on the home page. Add real quotes from Evin participants, with their consent.
 * Entries marked `sample: true` show only during development and are never published in a production build.
 * `photo` is optional (a square image in /public/people/); initials are shown without one.
 */
export type Testimonial = { quote: string; name: string; role: string; photo?: string; sample?: boolean };
export const TESTIMONIALS: Testimonial[] = [
  { sample: true, name: "Participant name", role: "Role, organisation", quote: "Sample testimonial. Replace with a participant's own words about the programme and what changed in their work afterwards." },
  { sample: true, name: "Participant name", role: "Role, organisation", quote: "Sample testimonial. Replace with a short quote, two or three sentences long, approved by the participant for publication." },
  { sample: true, name: "Participant name", role: "Role, organisation", quote: "Sample testimonial. Quotes from each pathway — graduates, managers and executives — help visitors see themselves here." },
  { sample: true, name: "Participant name", role: "Role, organisation", quote: "Sample testimonial. Include the programme name and year in the role line if the participant agrees." },
];
export const publishedTestimonials = () =>
  TESTIMONIALS.filter((t) => !t.sample || process.env.NODE_ENV !== "production");
