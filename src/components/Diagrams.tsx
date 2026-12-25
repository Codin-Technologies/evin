/**
 * Evin's frameworks, redrawn from Dr Ndilanha's original diagrams in the site's palette.
 * Server-rendered SVG/HTML: crisp at any size, no images to load.
 */

const NAVY = "#0C1F3D", BLUE = "#0B4F9C", MID = "#4A79B8", ORANGE = "#E2962F";

/* ---------------- I. Pyramid of Growth and Effectiveness ---------------- */
const TIERS: { title: string; sub: string[]; fill: string; ink: string }[] = [
  { title: "GROWTH", sub: ["& Reward"], fill: ORANGE, ink: NAVY },
  { title: "POSITION", sub: ["& Recognition"], fill: MID, ink: "#fff" },
  { title: "CORE SHARED VALUES", sub: ["& service, production and solution", "design, development and offering"], fill: BLUE, ink: "#fff" },
  { title: "MORAL VALUES / CULTURAL COMPETENCE", sub: ["& knowledge, skills and ideas"], fill: NAVY, ink: "#fff" },
];

export function PyramidDiagram({ className = "" }: { className?: string }) {
  const top = 24, base = 384, half = 250, cx = 330, gap = 7;
  const h = (base - top) / TIERS.length;
  const hw = (y: number) => (half * (y - top)) / (base - top);
  return (
    <svg viewBox="0 0 660 450" role="img" aria-labelledby="pyr-t pyr-d" className={className}>
      <title id="pyr-t">The Pyramid of Growth and Effectiveness</title>
      <desc id="pyr-d">Four tiers from base to apex: moral values and cultural competence with knowledge, skills and ideas; core shared values with service, production and solution design; position and recognition; growth and reward. The vertical axis is the hierarchy of growth; the horizontal axis is the level of impact, influence and performance.</desc>
      {TIERS.map((t, i) => {
        const y1 = top + i * h + (i ? gap / 2 : 0), y2 = top + (i + 1) * h - gap / 2;
        const pts = i === 0
          ? `${cx},${top} ${cx + hw(y2)},${y2} ${cx - hw(y2)},${y2}`
          : `${cx - hw(y1)},${y1} ${cx + hw(y1)},${y1} ${cx + hw(y2)},${y2} ${cx - hw(y2)},${y2}`;
        const lines = [t.title, ...t.sub];
        const mid = i === 0 ? y2 - 22 - (lines.length - 1) * 8 : (y1 + y2) / 2 - (lines.length - 1) * 8;
        return (
          <g key={t.title}>
            <polygon points={pts} fill={t.fill} />
            {lines.map((l, j) => (
              <text key={l} x={cx} y={mid + j * 18 + 4} textAnchor="middle" fill={t.ink}
                style={{ font: j === 0 ? "600 13.5px var(--font-body)" : "400 14px var(--font-body)", letterSpacing: j === 0 ? ".1em" : 0 }}>{l}</text>
            ))}
          </g>
        );
      })}
      <defs>
        <marker id="pyr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={NAVY} /></marker>
      </defs>
      <line x1="40" y1="384" x2="300" y2="30" stroke={NAVY} strokeWidth="1.3" markerEnd="url(#pyr-a)" />
      <text transform="translate(150 200) rotate(-53.7)" textAnchor="middle" fill={NAVY} style={{ font: "500 14px var(--font-heading)" }}>Hierarchy of growth</text>
      <line x1="84" y1="410" x2="576" y2="410" stroke={NAVY} strokeWidth="1.3" markerStart="url(#pyr-a)" markerEnd="url(#pyr-a)" />
      <text x={cx} y="438" textAnchor="middle" fill={NAVY} style={{ font: "500 14px var(--font-heading)" }}>Level of impact, influence and performance</text>
    </svg>
  );
}

/* ---------------- II. Normative decision-making: maturity ---------------- */
const LEVELS = [
  { practice: "Engaging", level: "Weak", fill: "#C9D6EA" },
  { practice: "Developing", level: "Moderate", fill: "#8FAAD3" },
  { practice: "Enabling", level: "High", fill: MID },
  { practice: "Empowering", level: "Strong", fill: BLUE },
];

export function MaturityDiagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="mat-t mat-d" className={className}>
      <title id="mat-t">Delegation maturity</title>
      <desc id="mat-d">Four contexts rising from weak to strong: engaging, developing, enabling and empowering. As maturity rises, the level of control falls and the level of delegation rises.</desc>
      <defs><marker id="mat-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill={NAVY} /></marker></defs>
      {LEVELS.map((l, i) => {
        const x = 40 + i * 145, hgt = 70 + i * 55, y = 280 - hgt;
        return (
          <g key={l.practice}>
            <rect x={x} y={y} width="120" height={hgt} rx="3" fill={l.fill} />
            <text x={x + 60} y={y + 28} textAnchor="middle" fill={i > 1 ? "#fff" : NAVY} style={{ font: "500 20px var(--font-heading)" }}>{l.level}</text>
            <text x={x + 60} y="306" textAnchor="middle" fill={NAVY} style={{ font: "600 14px var(--font-body)" }}>{l.practice}</text>
          </g>
        );
      })}
      <line x1="30" y1="214" x2="612" y2="42" stroke={ORANGE} strokeWidth="2.5" strokeDasharray="1 0" markerEnd="url(#mat-a)" />
      <text x="612" y="30" textAnchor="end" fill={NAVY} style={{ font: "500 15px var(--font-heading)" }}>Level of delegation ↑</text>
      <text x="40" y="40" fill={NAVY} style={{ font: "500 15px var(--font-heading)" }}>Level of control ↓</text>
      <line x1="30" y1="282" x2="612" y2="282" stroke={NAVY} strokeWidth="1" />
      <text x="320" y="342" textAnchor="middle" fill="#5D6679" style={{ font: "500 12px var(--font-body)", letterSpacing: ".14em" }}>KNOWLEDGE · VALUES · BEHAVIOUR MATURITY</text>
    </svg>
  );
}

/* ---------------- III. Four Practices of Distributed Leadership ---------------- */
export const PRACTICES = [
  { n: 4, name: "Empowering", value: "Growth", sub: "Reward", text: "Encouraging distributed leadership, and reviewing growth and effectiveness performance measures and criteria through teams and peers." },
  { n: 3, name: "Enabling", value: "Position", sub: "Recognition", text: "Encouraging self-leadership, altruistic behaviour, inward job crafting and commitment to citizenship, by building trust and tolerance of the ambiguity that diversity brings." },
  { n: 1, name: "Engaging", value: "Moral & competence values", sub: "Knowledge, skills and ideas", text: "Engaging multiple stakeholders' knowledge, values and culture, and planning to achieve growth and effectiveness across three dimensions of growth." },
  { n: 2, name: "Developing", value: "Core shared values", sub: "Service, product and solution design", text: "Defining maturity levels of knowledge, values and culture, using shared leadership to drive growth." },
];

export function PracticesDiagram({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="mb-6 flex justify-center">
        <p className="rounded-full bg-evin-navy px-6 py-3 text-center font-display text-[16px] text-white md:text-[18px]">
          At the centre: managers&apos; and leaders&apos; contribution to growth and effectiveness
        </p>
      </div>
      <ol className="grid gap-px overflow-hidden rounded-2xl bg-evin-line sm:grid-cols-2">
        {PRACTICES.map((p) => (
          <li key={p.name} className={`flex flex-col bg-white p-7 md:p-9 ${p.n === 1 ? "sm:order-3" : p.n === 2 ? "sm:order-4" : p.n === 3 ? "sm:order-2" : "sm:order-1"}`}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-[56px] font-light leading-none text-evin-orange">{p.n}</span>
              <span className="text-right text-[11px] font-semibold uppercase tracking-[.16em] text-evin-soft">{p.value}<br /><span className="font-normal normal-case tracking-normal">{p.sub}</span></span>
            </div>
            <h4 className="mt-5 font-display text-[26px] font-bold text-evin-navy">{p.name}</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-evin-muted">{p.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-[13px] text-evin-soft">Numbered as in Dr Ndilanha&apos;s original framework, with the value each practice relates to.</p>
    </div>
  );
}

/* ---------------- IV. Wheel of Leadership Effectiveness (IGG) ---------------- */
export const WHEEL_GROUPS = [
  { key: "lead", name: "Leadership", colors: ["#E2962F", "#EDB466"], items: [["TOL", "Tolerance"], ["ENG", "Engaging"], ["DEV", "Developing"], ["ENAB", "Enabling"], ["EMPO", "Empowering"], ["TRUS", "Trust"]] },
  { key: "ind", name: "Individual outcomes", colors: [BLUE, MID], items: [["PER", "Personal goals"], ["CAR", "Career goals"], ["PRO", "Professional goals"], ["ORG", "Organisational goals"], ["COM", "Community goals"]] },
  { key: "prof", name: "Profitability", colors: ["#C8323A"], items: [["PROF", "Products, services and financial stability"]] },
  { key: "sys", name: "Systemic", colors: ["#6B5CA5"], items: [["SYS", "Adaptability, sustainability and innovation"]] },
  { key: "com", name: "Community social impact", colors: ["#2E7D5E", "#4E9E7E"], items: [["INN", "Innovation and green jobs"], ["RES", "Resilience"], ["RSU", "Resource use"], ["VAL", "Low carbon emissions"], ["INC", "Inclusiveness"], ["BIO", "Protect biodiversity"]] },
] as const;

/** Clockwise from the top, as in the original wheel. */
const ORDER = ["PER", "CAR", "PRO", "ORG", "COM", "PROF", "SYS", "INN", "RES", "RSU", "VAL", "INC", "BIO", "TOL", "ENG", "DEV", "ENAB", "EMPO", "TRUS"];

export function WheelDiagram({ className = "" }: { className?: string }) {
  const segs = ORDER.map((code) => {
    const g = WHEEL_GROUPS.find((gr) => gr.items.some(([c]) => c === code))!;
    const idx = g.items.findIndex(([c]) => c === code);
    return { code, fill: g.colors[idx % g.colors.length] };
  });
  const n = segs.length, r0 = 92, r1 = 228, rl = 252;
  const pt = (r: number, a: number) => [r * Math.cos(a), r * Math.sin(a)].map((v) => +v.toFixed(2));
  return (
    <svg viewBox="-300 -300 600 600" role="img" aria-labelledby="whl-t whl-d" className={className}>
      <title id="whl-t">The Wheel of Leadership Effectiveness</title>
      <desc id="whl-d">A wheel with Inclusive Green Growth at its centre. Six leadership and decision-making segments (tolerance, engaging, developing, enabling, empowering, trust) surround it, with outcome segments for the individual, profitability, systemic effectiveness and community social impact.</desc>
      {segs.map((s, i) => {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n + 0.004, a1 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n - 0.004;
        const [x0, y0] = pt(r1, a0), [x1, y1] = pt(r1, a1), [x2, y2] = pt(r0, a1), [x3, y3] = pt(r0, a0);
        const am = (a0 + a1) / 2;
        const [lx, ly] = pt(rl, am);
        const cos = Math.cos(am);
        return (
          <g key={s.code}>
            <path d={`M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`} fill={s.fill} stroke="#fff" strokeWidth="2" />
            <text x={lx} y={ly + 4} textAnchor={Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end"} fill={NAVY} style={{ font: "600 12.5px var(--font-body)", letterSpacing: ".06em" }}>{s.code}</text>
          </g>
        );
      })}
      <circle r={r0 - 6} fill={NAVY} />
      <text y="2" textAnchor="middle" fill="#fff" style={{ font: "500 34px var(--font-heading)" }}>IGG</text>
      <text y="26" textAnchor="middle" fill="#C9D6EE" style={{ font: "500 10px var(--font-body)", letterSpacing: ".12em" }}>INCLUSIVE GREEN GROWTH</text>
    </svg>
  );
}

export function WheelLegend() {
  return (
    <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
      {WHEEL_GROUPS.map((g) => (
        <div key={g.key}>
          <dt className="mb-2.5 flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.12em] text-evin-navy">
            <span className="h-3 w-3 rounded-sm" style={{ background: g.colors[0] }} />{g.name}
          </dt>
          <dd>
            <ul className="space-y-1 text-[15px] text-evin-muted">
              {g.items.map(([c, label]) => <li key={c} className="grid grid-cols-[56px_1fr] gap-2"><span className="font-semibold text-evin-ink">{c}</span><span>{label}</span></li>)}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
