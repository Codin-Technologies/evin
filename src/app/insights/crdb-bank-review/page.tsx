import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "CRDB Bank Plc: Independent Third-Party Review",
  description: "The independent expert review of CRDB Bank Plc's 2025 financial and sustainability disclosures and Q3 2026 financial statements against Evin's Inclusive Green Growth Framework.",
  alternates: { canonical: "/insights/crdb-bank-review" },
};

const scorecard = [
  ["Leadership — Tolerance", "3.5", "Emerging", "Board oversight, ESG and climate policy, GCF accreditation; dissent and veto rights not evidenced."],
  ["Leadership — Engagement", "3.6", "Emerging", "Stakeholder engagement is structured; co-governance and feedback loops are not proven."],
  ["Leadership — Development", "3.7", "Emerging–Strong", "Staff, farmer and SME capability programmes evidenced; outcome tracking is partial."],
  ["Leadership — Enablement", "3.8", "Emerging–Strong", "Digital, branch and agency enablement at scale; inclusion gaps remain."],
  ["Leadership — Empowerment", "3.3", "Emerging", "Women-led SME finance and TACATDP reach; transfer of decision power not evidenced."],
  ["Leadership — Trust", "3.9", "Strong", "Audited statements, PwC audit, Moody's B1 Stable rating and Pillar III disclosure."],
  ["Outcomes I — Individual", "3.4", "Emerging", "Jobs, income and financial access evidenced as outputs; livelihood attribution is weak."],
  ["Outcomes II — Organisational", "3.8", "Emerging–Strong", "Record profit, strong capital, low NPL and scale; climate risk in ECL is still maturing."],
  ["Outcomes III — Community", "3.5", "Emerging", "TACATDP 616,000+ beneficiaries, CSI and green bond; distribution and additionality are partial."],
  ["Systemic outcomes", "3.2", "Emerging", "GCF, green bond and climate scenarios; financed emissions and transition plan are incomplete."],
];

const recommendations = [
  "Publish TACATDP outcome studies with baseline-to-endline income, food security and resilience for a representative sample, a comparison group and independent verification.",
  "Publish Kijani Green Bond impact attribution: avoided emissions, households and jobs by sector, gender and geography, with independent verification.",
  "Publish a quantified transition plan with sectoral financed-emissions pathways, interim targets to 2030 and 2035, required capital reallocation, and the internal carbon price, its coverage and lending effect.",
  "Obtain formal external assurance for the Climate Report, beyond a readiness assessment, and publish the assurance statement with its scope and limitations.",
  "Publish distributional breakdowns of green and climate finance, SME finance and TACATDP by gender, region, farm size, income and climate-hazard exposure, with a plan to close gaps.",
  "Publish power metrics: women's control over loan use and assets, beneficiary grievance and redress outcomes, and product redesigns driven by beneficiary feedback.",
  "Publish customer outcomes by segment: over-indebtedness, default and post-default outcomes, complaints and redress, and digital fraud losses.",
  "Publish employee outcome metrics and trends, including gender pay gap, women in senior management, promotion, retention and safety.",
  "Publish country-by-country IGG risk appetite for Burundi and DRC, including loss tolerance, exit criteria and community impact.",
  "Integrate climate risk into ECL and pricing transparently, showing how flooding, drought and transition risk change expected credit losses, provisions and loan pricing.",
];

function ReportSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-evin-line py-10 md:py-12">
      <h2 className="mb-6 font-display text-2xl font-bold leading-tight text-evin-blue md:text-[28px]">{title}</h2>
      <div className="space-y-5 text-[16px] leading-[1.8] text-evin-muted">{children}</div>
    </section>
  );
}

function Finding({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h3 className="font-display text-xl font-bold text-evin-blue">{title}</h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export default function CrdbBankReview() {
  return (
    <>
      <PageHero
        eyebrow="Independent third-party expert opinion · 11 November 2026"
        title="CRDB Bank Plc: strong financially, emerging on IGG"
        text="A critical review of CRDB Bank Plc's 2025 Integrated, Sustainability and Climate Reports and Q3 2026 financial statements against the IGG Framework — The Wheel of Leader's Effectiveness®."
      >
        <p className="text-sm leading-relaxed text-[#DCE6F7]">Dr. Edward Gerald Ndilanha, PhD, CPA · Evin School of Management · Dar es Salaam, Tanzania</p>
      </PageHero>

      <Section bg="tint">
        <div className="w-full">
          <div className="border-l-4 border-evin-orange bg-white px-6 py-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">Important context</div>
            <p className="leading-relaxed text-evin-muted">
              Independent, evidence-based and critical. Not for marketing use without full context. Read the report, including its limitations and methodology, as a whole. It is not investment or legal advice, and it does not verify any individual claim.
            </p>
          </div>
          <div className="mt-8 grid gap-8 border-y border-evin-line py-7 md:grid-cols-2">
            <div>
              <h2 className="mb-3 font-display text-lg font-bold text-evin-blue">Subject documents</h2>
              <p className="text-[15px] leading-relaxed text-evin-muted">
                CRDB Group Annual Integrated Report 2025 (8 May 2026); audited financial statements for the year ended 31 December 2025; CRDB Bank Group Sustainability Report 2025; CRDB Climate Report 2025 (IFRS S2 / TCFD); unaudited Q3 2026 Financial Statements; TACATDP Implementation Progress Report 2025 (GCF FP179); CSI Impact Report 2024; Pillar III Market Discipline and Disclosure; Moody's Published Credit Opinion (3 February 2026); and Product Booklet.
              </p>
            </div>
            <div>
              <h2 className="mb-3 font-display text-lg font-bold text-evin-blue">Review scope and independence</h2>
              <p className="text-[15px] leading-relaxed text-evin-muted">
                Independent, critical, desk-based review of published documents as provided. No management interviews, site visits or access to underlying data rooms. The Climate Report has not received formal external assurance; PwC performed a Climate Reporting Assurance Readiness Assessment. The 2025 consolidated statements were independently audited by PwC. Q3 2026 statements are unaudited interim evidence. Where a claim could not be verified, the report says so: absence of evidence is scored as absence of evidence, not proof of failure.
              </p>
            </div>
          </div>
          <nav aria-label="Report contents" className="border-b border-evin-line py-6">
            <h2 className="mb-3 font-display text-lg font-bold text-evin-blue">In this report</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-evin-blue">
              <a className="underline underline-offset-4" href="#mandate">Mandate and method</a>
              <a className="underline underline-offset-4" href="#scorecard">Scorecard</a>
              <a className="underline underline-offset-4" href="#leadership">Leadership</a>
              <a className="underline underline-offset-4" href="#individual">Individual outcomes</a>
              <a className="underline underline-offset-4" href="#organisational">Organisational and systemic</a>
              <a className="underline underline-offset-4" href="#community">Community impact</a>
              <a className="underline underline-offset-4" href="#critiques">Systemic critiques</a>
              <a className="underline underline-offset-4" href="#safe">Path to SAFE</a>
              <a className="underline underline-offset-4" href="#reliance">Opinion and reliance</a>
            </div>
          </nav>
          <div className="py-9">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">Independent opinion — in one sentence</div>
            <h2 className="mb-4 font-display text-2xl font-extrabold leading-tight text-evin-blue md:text-3xl">
              Strong financially, emerging on IGG.
            </h2>
            <p className="text-[17px] leading-[1.8] text-evin-muted">
              CRDB Bank Plc evidences audited profitability, balance-sheet scale, a Moody's B1 (Stable) rating, IFRS S2 / TCFD climate disclosure and GCF-accredited climate finance — a materially stronger evidence base than many peers. But IGG outcomes (who benefits, who bears risk, what changes in livelihoods, emissions and power) remain largely input- and output-reported, not independently attributed. On the evidence provided, CRDB is safe to rely on for financial performance, and emerging — conditionally reliable — for IGG purposes.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[["Overall critical score", "3.48 / 5.0 · 7.0 / 10"], ["Classification", "EMERGING — conditionally reliable for IGG"], ["Review date", "11 November 2026"]].map(([label, value]) => (
                <div key={label} className="border-t-2 border-evin-orange pt-3">
                  <div className="text-xs font-semibold uppercase tracking-[.1em] text-evin-amber">{label}</div>
                  <div className="mt-1 font-display font-bold text-evin-blue">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="1. Mandate, method and the IGG test">
        <div id="mandate" className="w-full scroll-mt-24">
          <div className="grid gap-8 border-t border-evin-line pt-7 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-display text-lg font-bold text-evin-blue">Mandate</h3>
              <p className="leading-relaxed text-evin-muted">
                Review CRDB's 2025 Integrated, Sustainability and Climate Reports, audited 2025 statements, Q3 2026 interim statements and supporting TACATDP, CSI, Pillar III, Moody's and Product Booklet documents against the IGG Framework. The objective is critical analysis, not reproducing announcements or accepting claims at face value.
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-display text-lg font-bold text-evin-blue">Four critical lenses</h3>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-evin-muted">
                <li><strong className="text-evin-blue">Decoupling / institutional theory:</strong> Do structures change decisions, pricing and capital allocation, or mainly provide legitimacy?</li>
                <li><strong className="text-evin-blue">Power / stakeholder theory:</strong> Who decides, can veto, benefits and bears risk? Is engagement consultation or co-governance?</li>
                <li><strong className="text-evin-blue">Measurement / attribution theory:</strong> Are claims outputs or outcomes, and can the bank's contribution be isolated?</li>
                <li><strong className="text-evin-blue">Distribution / justice theory:</strong> Who gains by gender, geography, income and sector, and who is left out or exposed?</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-evin-line pt-7">
            <h3 className="mb-2 font-display text-lg font-bold text-evin-blue">The IGG test</h3>
            <p className="leading-relaxed text-evin-muted">
              The Wheel of Leader's Effectiveness® asks whether leadership produces three kinds of outcomes: Individual (personal, professional and career goals of people the organisation touches), Organisational (a viable, well-governed, profitable institution), and Community Social Impact (tangible improvement in communities and ecosystems). Leadership is tested on six behaviours: Tolerance (TOL), Engagement (ENG), Development (DEV), Enablement (ENAB), Empowerment (EMPO) and Trust (TRUS). A claim passes only when it is evidenced, attributed, distributed fairly and open to falsification. A framework, large number or prestigious partner is not, by itself, an IGG outcome.
            </p>
            <p className="mt-4 leading-relaxed text-evin-muted">
              CRDB brings audited consolidated statements, a sustainability report, an IFRS S2 / TCFD climate report, Pillar III disclosure, an external credit rating and a GCF programme with annual performance reporting. This evidence base permits scrutiny of verifiable numbers and named frameworks; where an outcome is claimed, the report asks for counterfactuals, baselines, distribution and assurance.
            </p>
            <p className="mt-4 leading-relaxed text-evin-muted">
              <strong className="text-evin-blue">A note on scores.</strong> The template illustration accompanying the IGG Framework shows 5.0 / 10 on every dimension. This opinion does not adopt that illustration: a uniform score across tolerance, trust, biodiversity and profitability cannot be falsified. Scores here are differentiated and evidence-based. The weighted score uses Individual 50%, Organisation 20%, Community 20% and Systemic 10%; it is not an average of leadership sub-scores.
            </p>
          </div>
        </div>
      </Section>

      <Section bg="tint" title="2. Critical scorecard — at a glance">
        <div id="scorecard" className="w-full scroll-mt-24">
          <div className="overflow-x-auto border-y border-evin-line">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="text-evin-blue">
                <tr className="border-b-2 border-evin-blue">
                  <th scope="col" className="py-3 pr-4">IGG dimension</th>
                  <th scope="col" className="py-3 pr-4">Score / 5</th>
                  <th scope="col" className="py-3 pr-4">Verdict</th>
                  <th scope="col" className="py-3">One-line reason</th>
                </tr>
              </thead>
              <tbody>
                {scorecard.map(([dimension, score, verdict, reason]) => (
                  <tr key={dimension} className="border-b border-evin-line align-top last:border-b-0">
                    <th scope="row" className="py-3 pr-4 font-semibold text-evin-blue">{dimension}</th>
                    <td className="whitespace-nowrap py-3 pr-4">{score}</td>
                    <td className="py-3 pr-4">{verdict}</td>
                    <td className="min-w-[320px] py-3 leading-relaxed">{reason}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-evin-blue font-semibold text-evin-blue">
                  <th scope="row" className="py-3 pr-4">Overall (weighted)</th>
                  <td className="py-3 pr-4">3.48</td>
                  <td className="py-3 pr-4">EMERGING</td>
                  <td className="py-3">Strong financially; conditionally reliable for IGG.</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-6 leading-relaxed text-evin-muted">
            The weighted overall score is 3.48 / 5.0. Leadership is the mechanism; outcomes are the test. A bank can score well on governance and still score modestly on IGG if outcomes are not attributed. CRDB's leadership and organisational scores lift the total; individual, community and systemic scores hold it at EMERGING.
          </p>
        </div>
      </Section>

      <Section title="3. Leadership: tolerance, decision-making and trust">
        <div id="leadership" className="w-full scroll-mt-24 space-y-9">
          <Finding title="TOL — Tolerance: 3.5 / 5">
            <p>
              The Board oversees climate-related risks and opportunities through existing risk governance structures, approves the Environmental, Social and Climate Risk Management Policy and oversees compliance. The Climate Report describes periodic Board updates on emerging environmental and climate risks. This is a credible architecture: climate is inside the risk framework, not a side committee.
            </p>
            <p>
              What is not evidenced is tolerance in the harder sense: dissent, challenge and willingness to decline or reprice a profitable deal on climate or social grounds. No document records a Board decision to reject, exit or materially reprice an exposure on IGG grounds, or the number or value of deals screened out by ESG or climate criteria. Tolerance is evidenced as structure, not exercised judgement.
            </p>
            <p>
              Geographic and sectoral concentration are also relevant. CRDB operates in Tanzania, Burundi and the Democratic Republic of Congo. Its DRC subsidiary remained loss-making: a Group loss of TZS 8.6 billion in 2025, widening from TZS 6.6 billion in 2024, even as net loans and deposits grew sharply. Expansion into fragile, climate-exposed markets can be inclusion or risk export. The documents describe expansion but not country-by-country IGG risk appetite, loss tolerance or exit criteria.
            </p>
          </Finding>
          <Finding title="ENG — Engagement: 3.6 / 5">
            <p>
              CRDB's engagement architecture includes stakeholder engagement in the Integrated and Sustainability Reports, farmer and agribusiness engagement through TACATDP, insurance collaboration with TIRA and NIC, and GCF engagement through the TACATDP Annual Performance Report. TACATDP — over 1,000 loans, over 616,000 beneficiaries and 58% women — involves cooperatives, extension services, insurers and local government. This is operational engagement, not merely a survey.
            </p>
            <p>
              The limit is power. Engagement is largely consultative and delivery-oriented: farmers receive loans, training and insurance, but are not shown co-designing products, setting prices or vetoing programme design. No document evidences a farmer or community veto, a product redesign driven by beneficiary feedback, or a formal grievance mechanism with published outcomes. Engagement is broad and operational, but not yet co-governance.
            </p>
          </Finding>
          <Finding title="DEV — Development: 3.7 / 5">
            <p>
              Development is one of CRDB's stronger leadership behaviours. The Group reports staff development and digital capability, as well as farmer and SME capability through TACATDP (climate adaptation technologies, parametric insurance and agronomic support) and its Product Booklet (retail, SME, corporate, Islamic, bancassurance and digital products). The TACATDP Annual Performance Report records training and technology deployment alongside lending.
            </p>
            <p>
              The gap is outcome tracking: how many farmers adopted a technology and sustained it after the loan, how many SMEs graduated to larger facilities, how many staff were promoted or retained, and what income change followed. Documents report reach and disbursement; they report adoption and income change only in part. Development is evidenced as provision, not yet as sustained capability.
            </p>
          </Finding>
          <Finding title="ENAB — Enablement: 3.8 / 5">
            <p>
              At 30 September 2026, the Group had 268 branches and 4,811 employees. Its digital and agency network supports deposits of TZS 17.4 trillion and loans of TZS 18.4 trillion. The Product Booklet includes personal, SME, corporate, agricultural, Islamic and digital products. The Kijani Green Bond, USD 200 million TACATDP facility and USD 300 million multi-currency Medium Term Note for sustainable projects enable climate finance at scale.
            </p>
            <p>
              The limit is the last mile: rural, female and informal customers still face price, collateral, literacy and connectivity barriers. The documents acknowledge inclusion as a goal but do not publish a disaggregated enablement gap by gender, district, income or disability with a closing plan. Infrastructure is strong; equity is still emerging.
            </p>
          </Finding>
          <Finding title="EMPO — Empowerment: 3.3 / 5">
            <p>
              TACATDP's 58% women participation and the AfDB / AGF USD 110 million agreement to boost finance access for women's SMEs are material empowerment signals. The DFC / Citi facility for over 4,500 small businesses and FinDev Canada's USD 60 million for climate finance, women and local enterprises point in the same direction.
            </p>
            <p>
              But empowerment in the IGG sense is not participation; it is transfer of decision power: who controls the loan, owns the asset, decides the price and can exit. No document evidences women's control over loan use, land or asset ownership after the loan, or the share of TACATDP benefits retained by women versus intermediaries. Reach is real; power transfer is not yet proven.
            </p>
          </Finding>
          <Finding title="TRUS — Trust: 3.9 / 5">
            <p>
              The 2025 Consolidated Financial Statements were independently audited by PwC. CRDB publishes Pillar III Market Discipline and Disclosure. Moody's affirmed CRDB's B1 long-term deposit ratings with a stable outlook in its 3 February 2026 Published Credit Opinion. The Climate Report, although not formally externally assured, was subject to a PwC Climate Reporting Assurance Readiness Assessment, and management reviewed underlying climate information. This is a layered trust architecture: audit, rating, Pillar III and readiness assessment.
            </p>
            <p>
              The remaining gap is climate assurance itself. Until the Climate Report is formally externally assured, its GHG and scenario claims remain management assertions, albeit readiness-assessed. Trust is strong, but not complete.
            </p>
          </Finding>
        </div>
      </Section>

      <Section bg="tint">
        <div className="w-full">
          <ReportSection id="individual" title="4. Outcomes I — individual: personal, professional and career goals">
            <p>
              IGG asks what changes for a person: income, security, skills, health, agency, and the ability to plan a career or business. CRDB's documents evidence individual outcomes more as outputs than outcomes. The clearest evidence is financial access: customers, SME and agricultural lending, digital and branch access, and TACATDP loans to farmers and agribusinesses.
            </p>
            <p>
              By December 2025, TACATDP had channelled over TZS 107 billion through over 1,000 loans to over 616,000 beneficiaries. It is the strongest individual-level dataset in the suite because it counts people, not only shillings. But it counts beneficiaries, not outcomes: the documents do not provide baseline-to-endline income change, food security or resilience for a representative sample, with a control or comparison group. Without that, the IGG test cannot distinguish a loan that changed a life from one that added debt.
            </p>
            <p>
              Employee outcomes are similarly output-reported. Headcount (4,811), branch network (268) and training provision are evidenced. The documents provided do not include a disaggregated employee outcome dataset for pay equity by gender and grade, promotion rates, retention, safety and wellbeing, with targets and trends. The IGG test requires falsifiable measures such as the gender pay gap and share of women in senior management, tracked year-on-year. Those figures are not in the evidence reviewed; that absence is scored, not assumed.
            </p>
            <p>
              Customer outcomes in the Product Booklet are framed as features — accounts, loans, cards, digital channels, bancassurance and Islamic finance — not outcomes. A product is not an outcome. The documents do not publish loan-induced income change, over-indebtedness rates, complaints and redress outcomes, or digital fraud losses by customer segment. Pillar III provides risk and capital data, not customer outcome data. Access is evidenced; transformation is not yet proven.
            </p>
            <p>
              Credit growth and over-indebtedness deserve attention. Net loans grew 43.7% year-on-year to September 2026, while impairment losses on loans rose to TZS 160.4 billion in the nine months from TZS 106.9 billion a year earlier, and NPLs were TZS 427.5 billion. This alone does not prove harm; it may reflect portfolio growth and prudent provisioning. But IGG requires evidence that growth did not come at the cost of vulnerable borrowers: who defaulted, why, and what happened after default. The documents do not yet provide that borrower-level account.
            </p>
            <p><strong className="text-evin-blue">Assessment: 3.4 / 5 — Emerging.</strong> Access is evidenced; livelihood transformation and attribution are not yet proven.</p>
          </ReportSection>
        </div>
      </Section>

      <Section>
        <div className="w-full">
          <ReportSection id="organisational" title="5. Outcomes II — organisational and systemic">
            <Finding title="Organisational outcomes">
              <p>
                CRDB is strong organisationally. Profit after tax was TZS 728.6 billion in 2025 and TZS 672.1 billion in nine months of 2026. Total assets rose from TZS 22.2 trillion to TZS 27.5 trillion, while shareholders' funds were TZS 3.3 trillion at September 2026 (11.9% of assets). A Moody's B1 (Stable) rating, cost-to-income ratio of 41.4% and return on equity of 29.3% indicate a viable, well-capitalised and profitable institution. A bank that is not viable cannot deliver IGG outcomes over time; CRDB passes the viability test.
              </p>
              <p>
                Governance is also strong on paper and in practice: Board oversight of climate, an Environmental, Social and Climate Risk Management Policy, GCF accreditation as a Direct Access Entity since 2019, and a Sustainability Report aligned to recognised frameworks. The Climate Report aligns to IFRS S2, TCFD, PCAF and Bank of Tanzania guidance and uses NGFS and IPCC scenarios. The critique is not that governance is false, but that it is not yet fully wired into capital allocation and pricing.
              </p>
            </Finding>
            <Finding title="Systemic outcomes">
              <p>
                CRDB's climate finance architecture is distinctive in Tanzania: the Kijani Green Bond (TZS 171.8 billion in proceeds fully allocated and utilised to eligible green sectors, originally USD 68.3 million, 429% oversubscribed, and listed on the Dar es Salaam and Luxembourg exchanges); the USD 200 million TACATDP facility; the USD 300 million MTN for sustainable projects; and GCF accreditation enabling access to up to USD 100 million in concessional finance. These instruments are capital, not only narrative.
              </p>
              <p>
                The systemic test is whether capital changes the system: whether green lending displaces brown lending, climate finance reaches the most vulnerable, and the bank's financed emissions fall. The Climate Report reports total GHG emissions of 2,171,093 tCO₂e: Scope 1 was 5,019 tCO₂e, Scope 2 was 9,743 tCO₂e and Scope 3 was 2,156,331 tCO₂e, dominated by Category 15 Investment at 2,153,421 tCO₂e. That candour is a strength and shows the scale of the challenge: the bank's portfolio, not its own operations, is its climate footprint.
              </p>
              <p>
                The systemic gap is the transition plan. The Climate Report describes a Net Zero 2050 ambition, scenario analysis (SSP1-2.6, SSP2-4.5, SSP3-7.0 and SSP5-8.5), and committed climate CapEx of TZS 5.8 billion for 2026, but not a fully quantified, time-bound plan with sectoral decarbonisation pathways, interim financed-emissions targets and required capital reallocation. Internal carbon pricing is described, but its price, coverage and effect on lending decisions are not fully evidenced. Architecture and candour are present; the quantified pathway is incomplete.
              </p>
            </Finding>
            <p><strong className="text-evin-blue">Assessments:</strong> organisational 3.8 / 5 — Emerging–Strong; systemic 3.2 / 5 — Emerging.</p>
          </ReportSection>
        </div>
      </Section>

      <Section bg="tint">
        <div className="w-full">
          <ReportSection id="community" title="6. Outcomes III — community social impact">
            <p>
              Community impact is where CRDB's evidence is richest and most in need of attribution. TACATDP is the centrepiece: by December 2025, over TZS 107 billion through over 1,000 loans, over 616,000 beneficiaries, and 58% women. It is a named GCF-funded programme (FP179) with an annual performance report. It also includes parametric (weather-index) insurance with TIRA and NIC, which, if it pays promptly after a weather shock, can directly improve a farming household's resilience.
            </p>
            <p>
              The IGG test is whether beneficiaries became more resilient than they would have been without the programme. The Annual Performance Report provides progress and reach, but not a counterfactual resilience study in the evidence reviewed. The score therefore reflects real reach with partial attribution.
            </p>
            <p>
              CSI is reported in the CSI Impact Report 2024 and Sustainability Report, covering education, health, environment and livelihoods. The reports frame CSI as a complement to, not a substitute for, core lending. That is right for IGG: CSI is not an IGG outcome if the core business harms the same community. CRDB's core lending to agriculture, trade, manufacturing and households is where community impact is decided. TACATDP and green lending are therefore weighted more heavily than CSI; CSI is supplementary evidence, not proof of IGG.
            </p>
            <p>
              Kijani Green Bond community impact is evidenced as allocation: TZS 171.8 billion fully allocated to eligible green sectors. Allocation is not impact. The IGG test asks how many households gained clean energy, clean water or resilient housing; how much emissions were avoided; and who received benefits by gender and geography. The Climate Report provides sector allocation but not full impact attribution for avoided emissions, households reached and jobs created with independent verification. The bond's GSS Framework and Sustainalytics second-party opinion provide a basis for developing that evidence over time.
            </p>
            <p>
              Distribution remains the community test CRDB must pass. The documents do not publish a complete breakdown of green and climate finance by region, gender, farm size, income, or vulnerability to flooding and drought — hazards identified as most relevant in the Climate Report. Without this, it is not possible to tell whether finance reaches the most exposed farmers or the most bankable ones. The next step is to overlay the lending map on the hazard map and publish the results.
            </p>
            <p><strong className="text-evin-blue">Assessment: 3.5 / 5 — Emerging.</strong> Reach is substantial; additionality, distribution and impact attribution are partial.</p>
          </ReportSection>
        </div>
      </Section>

      <Section title="7. Three systemic critiques">
        <div id="critiques" className="w-full scroll-mt-24 space-y-9">
          <Finding title="1. Output, not outcome: the attribution gap">
            <p>
              CRDB's reporting suite is strong on outputs: shillings disbursed, loans made, beneficiaries reached, bonds issued and facilities secured. It is weaker on income change, resilience change, emissions avoided, and the bank's causal contribution. TACATDP's 616,000 beneficiaries, Kijani Bond's TZS 171.8 billion allocation, and the Group's 4,811 employees and 268 branches are outputs. IGG requires outcomes with baselines, counterfactuals and independent verification. A readiness assessment is a step toward verification, not verification. Until CRDB publishes assured outcome studies for TACATDP, green lending and SME finance, its IGG claims remain output claims. This is the largest gap between its financial strength and IGG score.
            </p>
          </Finding>
          <Finding title="2. Finance-led, not power-led: the empowerment gap">
            <p>
              CRDB's model is finance-led: provide capital, technology and insurance, and livelihoods will follow. That can work, and TACATDP demonstrates scale. But finance without power transfer can entrench inequalities: the most connected farmers get loans, the most bankable SMEs get facilities, and women participate without controlling. The documents evidence participation (58% women in TACATDP), not control over loan use, assets or prices. A finance-led model that does not publish asset ownership, decision rights, grievance outcomes and exit options will score lower on IGG than its disbursements suggest. The next step is not only more finance, but evidence of who controls it.
            </p>
          </Finding>
          <Finding title="3. Portfolio, not operations: the financed-emissions gap">
            <p>
              CRDB reports that Scope 3 Category 15 Investment emissions (2,153,421 tCO₂e) dwarf its own Scope 1 and 2 emissions (14,762 tCO₂e combined). That candour is to its credit, but it is not a transition plan. The Climate Report describes scenarios, a Net Zero 2050 ambition and committed CapEx, but not sectoral financed-emissions pathways, interim targets or required lending reallocation. Without those, the bank cannot show that 43.7% loan growth in nine months is compatible with its climate ambition.
            </p>
            <p>
              The test is not whether headquarters is green — CRDB's headquarters is IFC EDGE-certified, with a 21% reduction in energy and water consumption — but whether its portfolio is becoming greener. CRDB has data (PCAF, NGFS, IPCC) and instruments (green bond, TACATDP, MTN), but not yet a published pathway.
            </p>
          </Finding>
        </div>
      </Section>

      <Section bg="tint">
        <div id="safe" className="w-full scroll-mt-24">
          <ReportSection id="safe-list" title="8. What would move CRDB from EMERGING to SAFE">
            <p>The report identifies the following priorities:</p>
            <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-evin-amber">
              {recommendations.map((recommendation) => <li key={recommendation} className="pl-2">{recommendation}</li>)}
            </ol>
          </ReportSection>
        </div>
      </Section>

      <Section bg="tint2">
        <div id="reliance" className="w-full scroll-mt-24">
          <ReportSection id="reliance-details" title="9. Overall opinion and reliance">
            <Finding title="Opinion">
              <p>
                On the evidence provided, CRDB Bank Plc is <strong className="text-evin-blue">strong financially, emerging on IGG</strong>, with an overall critical score of <strong className="text-evin-blue">3.48 / 5.0 (7.0 / 10)</strong>. The bank is safe to rely on for financial performance: audited profit, scale, capital, a Moody's B1 (Stable) rating and Pillar III disclosure provide a verifiable financial anchor. For IGG purposes it is conditionally reliable: governance, climate finance architecture and TACATDP reach are materially evidenced, but IGG outcomes — who benefits, who controls, and what changes in livelihoods and emissions — are only partially attributed and not yet independently assured. Rely on these claims as emerging, not proven.
              </p>
            </Finding>
            <Finding title="Reliance">
              <p>
                This opinion may be relied on as a critical, desk-based review of documents listed in the report as at 11 November 2026. It is not investment advice, a legal opinion or verification of any single claim, including the TACATDP beneficiary count, Kijani Bond allocation or GHG inventory. It does not replace the bank's disclosures, auditor's opinion, Moody's rating or GCF programme oversight. Anyone needing assurance on a specific claim should seek the underlying assurance statement, GCF Annual Performance Report or audited statements for that claim.
              </p>
            </Finding>
            <Finding title="What would change this opinion">
              <p>
                Formal external assurance of the Climate Report, independently verified TACATDP and Kijani outcome studies, and a quantified transition plan with interim financed-emissions targets could move CRDB from EMERGING to SAFE. A material restatement, downgrade, undisclosed climate-related loss event, or evidence that green finance is not reaching the most vulnerable could move the assessment in the opposite direction.
              </p>
            </Finding>
            <div className="border-t-2 border-evin-orange pt-6">
              <p className="font-display text-xl font-bold text-evin-blue">— Dr. Edward Gerald Ndilanha, PhD, CPA</p>
              <p className="mt-1 text-[15px] text-evin-muted">Independent Third-Party Expert · Evin School of Management · Dar es Salaam, Tanzania</p>
            </div>
          </ReportSection>
          <p className="border-t border-evin-line pt-5 text-sm text-evin-soft">
            Evin School of Management · An Independent Research Centre for Organisational Development &amp; Work-Based Learning · Dar es Salaam, Tanzania · info@evin.ac.tz · www.evin.ac.tz
          </p>
        </div>
      </Section>
    </>
  );
}
