import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Twiga Cement: Independent Third-Party Review",
  description: "The full independent expert review of Twiga Cement's financial and sustainability disclosures against Evin's Inclusive Green Growth Framework.",
  alternates: { canonical: "/insights/twiga-cement-review" },
};

const scorecard = [
  ["Leadership — Tolerance", "3.4", "Emerging+", "Board and ESG Working Group are documented; dissent and veto are not evidenced."],
  ["Leadership — Engagement", "3.5", "Emerging+", "Stakeholder dialogue and SpeakUp are documented; co-governance is not proven."],
  ["Leadership — Development", "3.4", "Emerging+", "3,190 ESG training hours; outcome tracking is partial."],
  ["Leadership — Enablement", "3.6", "Emerging+", "Low-carbon products, solar and digital initiatives are noted; access gaps remain."],
  ["Leadership — Empowerment", "3.2", "Emerging", "Women are 14% of the workforce against a 25% target; transfer of control is not evidenced."],
  ["Leadership — Trust", "3.8", "Strong", "Audited accounts, IFRS S1/S2, SpeakUp and selected external verification."],
  ["Outcomes I — Individual", "3.4", "Emerging+", "LTIFR 0, training and fair wages; gender and outcome-attribution gaps remain."],
  ["Outcomes II — Organisational", "3.9", "Strong", "Profit TZS 52.6bn and ROE 20.3%; revenue was flat and dividend halved."],
  ["Outcomes III — Community", "3.2", "Emerging", "Water, infrastructure and quarry rehabilitation; CSR was 0.28% of profit."],
  ["Systemic outcomes", "3.1", "Emerging", "Scope 1 and 2 disclosed; intensity barely fell and Scope 3 is absent."],
];

const recommendations = [
  "Publish a decarbonisation pathway with annual 2026–2030 kg CO₂ per tonne milestones, capital allocation, alternative-fuel and clinker-substitution milestones, and accountability for each year.",
  "Publish Scope 3 emissions, with methodology, baseline and a reduction pathway for downstream transport and construction.",
  "Publish a gender closing plan with targets by function, hiring, promotion and retention rates, a pay-equity audit, and the structural barriers and responses needed to reach 25% women.",
  "Publish community outcome metrics and baselines: households with reliable clean water, health outcomes for Wazo Hill neighbours, hectares restored to ecological value, and a biodiversity monitoring index.",
  "Publish a distributional breakdown of community benefits and environmental burdens by village, gender, income and distance from the plant, with a plan to close gaps.",
  "Publish SpeakUp outcomes, including number of reports, categories and resolution, while protecting reporters' identities and against retaliation.",
  "Publish contractor safety and health data separately from employee data, including LTIFR, fatalities and dust exposure in quarrying, logistics and maintenance.",
  "Report CSR as outcomes rather than spend: beneficiaries, income, health and education changes, and the share of CSR co-designed with communities.",
  "Update the website's 2017–2018 CSR page, 2002–2006 emissions page and dated environment strategy so public disclosures are current and consistent with the Annual Report.",
  "Obtain independent assurance for sustainability disclosures and publish the assurance statement, including its scope, limitations and the assurer's name.",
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

export default function TwigaCementReview() {
  return (
    <>
      <PageHero
        eyebrow="Independent third-party expert opinion · 11 November 2026"
        title="Twiga Cement: strong on governance, emerging on decarbonisation"
        text="A critical review of Tanzania Portland Cement Public Limited Company (TPCPLC), assessing its 2025 Annual Report and audited financial statements, Q3 2026 results, and published sustainability disclosures against Evin's Inclusive Green Growth (IGG) Framework — The Wheel of Leader's Effectiveness®."
      >
        <p className="text-sm leading-relaxed text-[#DCE6F7]">
          Prepared by Dr. Edward Gerald Ndilanha, PhD, CPA · Evin School of Management · Dar es Salaam, Tanzania
        </p>
      </PageHero>

      <Section bg="tint">
        <div className="w-full">
          <div className="border-l-4 border-evin-orange bg-white px-6 py-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">Important context</div>
            <p className="leading-relaxed text-evin-muted">
              This independent, desk-based opinion is evidence-based and critical. It is not for marketing use without full context. Read the report, including its methodology and limitations, as a whole. It is not investment or legal advice, and it does not verify any individual company claim.
            </p>
          </div>
          <nav aria-label="Report contents" className="mt-8 border-y border-evin-line py-5">
            <h2 className="mb-3 font-display text-lg font-bold text-evin-blue">In this report</h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-evin-blue">
              <a className="underline underline-offset-4" href="#opinion">Opinion</a>
              <a className="underline underline-offset-4" href="#scorecard">Scorecard</a>
              <a className="underline underline-offset-4" href="#leadership">Leadership</a>
              <a className="underline underline-offset-4" href="#individual">Individual outcomes</a>
              <a className="underline underline-offset-4" href="#organisation-systemic">Organisational &amp; systemic outcomes</a>
              <a className="underline underline-offset-4" href="#community">Community impact</a>
              <a className="underline underline-offset-4" href="#critiques">Systemic critiques</a>
              <a className="underline underline-offset-4" href="#safe">Path to SAFE</a>
              <a className="underline underline-offset-4" href="#context">Twiga in context</a>
              <a className="underline underline-offset-4" href="#reliance">Opinion &amp; reliance</a>
            </div>
          </nav>
          <div id="opinion" className="scroll-mt-24 py-10">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[.12em] text-evin-amber">Independent opinion — in one sentence</div>
            <h2 className="mb-4 font-display text-2xl font-extrabold leading-tight text-evin-blue md:text-3xl">
              Strong on governance, emerging on decarbonisation.
            </h2>
            <p className="text-[17px] leading-[1.8] text-evin-muted">
              Twiga Cement is profitable, audited and governed through a Heidelberg Materials framework, with IFRS S1/S2 sustainability disclosures, Scope 1 and 2 emissions reporting, a zero LTIFR and a 15 MWp solar plant. However, its CO₂ intensity barely moved (508 to 506 kg/t against a 476 kg/t 2030 target), women are 14% of the workforce against a 25% target, Scope 3 is undisclosed, and CSR spending is 0.28% of profit. On the evidence provided, Twiga is conditionally reliable for IGG purposes: credible on governance and safety, not yet proven on decarbonisation or inclusion.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Critical scorecard — at a glance">
        <div id="scorecard" className="scroll-mt-24">
          <div className="w-full">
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
                    <td className="whitespace-nowrap py-3 pr-4">3.43</td>
                    <td className="py-3 pr-4">Conditionally reliable</td>
                    <td className="py-3">Strong governance; decarbonisation and inclusion are not yet proven.</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="mt-6 text-[15px] leading-relaxed text-evin-muted">
              <strong className="text-evin-blue">Reading the score.</strong> The weighted overall score is 3.43 / 5.0, using individual outcomes (50%), organisational outcomes (20%), community outcomes (20%) and systemic outcomes (10%). It is not an average of the leadership sub-scores. Leadership is the mechanism; outcomes are the test. Organisational and trust scores lift the total, while community, empowerment and systemic scores pull it down. A profitable, well-governed cement company whose product is barely decarbonising cannot be scored SAFE on IGG on governance alone.
            </p>
          </div>
        </div>
      </Section>

      <Section bg="tint">
        <div className="w-full">
          <ReportSection id="leadership" title="Leadership: tolerance, decision-making and trust">
            <Finding title="TOL — Tolerance: 3.4 / 5">
              <p>
                The Board holds overall responsibility for sustainability oversight. Executive Management translates that responsibility into programmes, while a 10-member ESG Working Group from key technical and operational departments meets quarterly to review progress, assess environmental and safety performance, evaluate risks and recommend actions. ESG Focal Points integrate sustainability into day-to-day activities. The Environmental Department provides weekly management updates, monthly environmental reports and annual reports to senior management and the Board. This is a credible multi-tiered governance structure.
              </p>
              <p>
                What is not evidenced is tolerance in the harder sense: dissent, challenge, and willingness to decline or reprice a profitable decision on climate or social grounds. The documents do not record a Board decision to reject, exit or materially reprice an exposure on IGG grounds, or the number or value of deals screened out by ESG criteria. Climate risks are integrated into Enterprise Risk Management and sustainability considerations into investment evaluations; the test is whether a project was stopped or reshaped because of them. Tolerance is evidenced as governance structure, not mission judgement.
              </p>
            </Finding>
            <Finding title="ENG — Engagement: 3.5 / 5">
              <p>
                Twiga reports stakeholder dialogue, community engagement on clean water and infrastructure, environmental awareness campaigns, and collaboration with conservation organisations, policymakers and local communities on biodiversity around Wazo Hill. The SpeakUp whistleblowing system, operated for Heidelberg Materials by a service provider, offers anonymity on request and a 24/7 freephone channel (0800 11 1020).
              </p>
              <p>
                The limit is power and proof. Engagement in the documents is largely delivery-oriented: communities receive water, infrastructure and awareness; they are not shown co-designing quarry rehabilitation, setting CSR priorities or vetoing a project. No document evidences a community veto, a project redesign driven by community feedback, or published SpeakUp outcomes such as report numbers, categories and resolution. The engagement infrastructure is real; co-governance is not proven.
              </p>
            </Finding>
            <Finding title="DEV — Development: 3.4 / 5">
              <p>
                Employees participated in 3,190 hours of ESG-related training in 2025. Management and sustainability coordinators completed training on IFRS S1 and IFRS S2, in line with NBAA Technical Pronouncement No. 01 of 2024 requiring full sustainability reporting by 2030; Board-level sustainability and ESG training was scheduled for Q1 2026. Research and development focuses on advanced automation, composite cement with lower clinker content, and CO₂-reduction technology including biomass fuels.
              </p>
              <p>
                The gap is outcome tracking: how many employees gained a certified skill, were promoted, changed their work after training, or whether R&amp;D produced a commercial low-carbon product. The documents report hours and focus areas, but not capability outcomes or commercialisation. Development is evidenced as provision, not sustained capability.
              </p>
            </Finding>
            <Finding title="ENAB — Enablement: 3.6 / 5">
              <p>
                Twiga's product range — Twiga Ordinary (CEM I 42.5 N), Twiga Plus+ (CEM II B-M 42.5 N), Twiga Extra (CEM II B-L 32.5 R), Twiga Super (CEM II B-L 32.5 N), Twiga Jenga (MC 22.5 X), and Twiga Mega (CEM III/B-SR 42.5N, low-heat) — enables uses from dams and bridges to block-making and soil binding. Low-clinker composite cement enables lower-carbon construction. The 15 MWp (12 MWac) solar system can deliver up to 12 MW at peak and is expected to generate approximately 26,500 MWh annually. Digitalisation across mining, logistics and customer interaction may also enable efficiency.
              </p>
              <p>
                The limit is equity and access. The documents do not show whether low-carbon products are affordable for low-income builders, whether solar benefits reach the community, or whether digital tools exclude small distributors. The products and energy are real; the equity evidence is not.
              </p>
            </Finding>
            <Finding title="EMPO — Empowerment: 3.2 / 5">
              <p>
                Women are 14% of the total workforce, against a company target of 25% — an 11 percentage-point gap and a 44% shortfall against the target. The company reports gender-inclusive hiring and promotion, equal pay for equal work, and maternity and paternity leave, but the outcome remains 14%. In a cement plant and quarry, gender gaps may have structural causes such as shift work, physical work, location and social norms. The documents do not provide a quantified closing plan with targets by function, hiring, promotion and retention milestones.
              </p>
              <p>
                The same gap applies to community empowerment: communities receive water and infrastructure, but the documents do not evidence community control over quarry rehabilitation, land restoration or CSR priorities. Policies are present; transfer of power is not proven.
              </p>
            </Finding>
            <Finding title="TRUS — Trust: 3.8 / 5">
              <p>
                The 2025 financial statements are audited with an unqualified opinion by PricewaterhouseCoopers, signed by Brian Kangetta. Sustainability disclosures are made under IFRS S1/S2, with Scope 1 and 2 emissions; selected metrics are subject to external verification through SGS and PwC. The SpeakUp system provides an anonymous whistleblowing channel. The Board's report, Head of Finance declaration and auditor's report are published.
              </p>
              <p>
                Remaining trust gaps are Scope 3 (not disclosed under transitional relief), no published assurance statement for sustainability disclosures in the evidence provided, and no published SpeakUp outcomes. Financial assurance is complete; sustainability assurance is partial. Trust is strong, not perfect.
              </p>
            </Finding>
          </ReportSection>
        </div>
      </Section>

      <Section>
        <div className="w-full">
          <ReportSection id="individual" title="Outcomes I — individual: personal, professional and career goals">
            <p>
              IGG asks what changes for a person: income, security, skills, health, agency and the ability to plan a career. Twiga's individual evidence is strongest on safety and weakest on inclusion. The company achieved a lost-time injury frequency rate (LTIFR) of zero in 2025, with a zero fatality rate. Its 269 employees at year-end (2024: 263) had no reported lost-time injury. The company reports fair wages, benefits, equal opportunities, enforcement of ethical labour standards, and zero tolerance for forced or child labour. Employees received 3,190 hours of ESG-related training.
            </p>
            <p>
              These are credible individual outcomes — safety, wages and training — but they are reported as inputs and rates, not person-level change. The documents provide no pay-equity audit, promotion rates by gender, retention or wellbeing data, or contractor safety data. Contractors in quarrying and logistics may be among the most exposed.
            </p>
            <p>
              The gender gap is the individual test Twiga fails on its own terms. Women are 14% of the workforce against a 25% target, a 44% shortfall against that target. The documents report policies but not a closing plan with milestones by function, hiring, promotion and retention. Until they do, individual outcomes for women remain emerging.
            </p>
            <p>
              Customer and community outcomes are reported as products and infrastructure, not person-level change. A bag of Twiga Extra may enable a house; a bag of Twiga Super may enable a road. But the documents do not publish customer outcome measures: how many low-income builders used low-carbon cement, at what price, with what durability, and with what change in income. The IGG question is whether customers became more resilient, productive or secure, and at what cost. That outcome is not yet reported.
            </p>
            <p>
              Dust and air quality for workers and neighbours deserve attention. Twiga reports dust emissions of 22.9% in its SDG 13 table against a &lt;100 mg/Nm³ target, NOx of 947.2 mg/Nm³ against &lt;3,000, SOx of 98.6 mg/Nm³ against &lt;1,000, and bag filters guaranteed below 20 mg/Nm³ for cement mills. The SDG table's presentation is confusing: percentages, units and baselines are not consistently labelled. The company does not publish community health outcomes such as respiratory illness, dust complaints or health monitoring for Wazo Hill neighbours. The relevant IGG test is not only whether emissions are below a limit, but whether neighbours are healthier; that evidence is absent.
            </p>
            <p><strong className="text-evin-blue">Assessment: 3.4 / 5 — Emerging+.</strong> Safety is evidenced; inclusion and customer transformation are not yet proven.</p>
          </ReportSection>

          <ReportSection id="organisation-systemic" title="Outcomes II — organisational and systemic">
            <Finding title="Organisational outcomes: viable, but growth is not proven">
              <p>
                Profit after tax of TZS 52,615 million, ROE of 20.3%, operating margin of 16.7%, and equity of TZS 259,379 million describe a viable, well-capitalised company. The dividend was halved (TZS 300 vs. TZS 600) while tangible asset investment rose 69.4% to TZS 37,579 million — a capital allocation choice favouring future capacity and sustainability over current payout.
              </p>
              <p>
                Governance is strong: Board oversight, an ESG Working Group, Sustainability Office, ERM integration, IFRS S1/S2, audited statements and SpeakUp. The organisational score is strong, not perfect: revenue was nearly flat (−0.2%), profit fell 7.2%, sales volume fell 4.1%, and the market is over-capacity. Viability is proven; growth is not.
              </p>
            </Finding>
            <Finding title="Systemic outcomes: disclosure is strong; decarbonisation pace is not">
              <p>
                Scope 1 GHG emissions were 923,000 tCO₂e in 2025, at an intensity of 506 kg CO₂ per tonne of cement (506.29 kg/t in the SDG table). Scope 2 emissions were 58,537 tCO₂e, at 32.11 kg CO₂ per tonne. The company targets 476 kg/t by 2030, requiring a 30 kg/t reduction in five years. In 2025 intensity fell by only 1.7 kg/t (508 to 506.29). At that pace, the 2030 target would take about 18 years, not five.
              </p>
              <p>
                The company reports alternative-fuel thermal substitution of 22.9% and projects more than 20% alternative fuels in the fuel mix by 2026. Substitution alone, at the current pace, is not closing the gap. The intensity figure is the systemic test. The documents report a target and strategy, but not an annual pathway with milestones that closes the gap.
              </p>
              <p>
                The solar project illustrates the gap between output and outcome. The 15 MWp (12 MWac) system is expected to generate approximately 26,500 MWh annually and offset approximately 684 tonnes of CO₂ per year. That estimate is 0.07% of Twiga's 923,000 tonnes of Scope 1 emissions. The Annual Report says the precise annual emissions reduction from solar will be disclosed once stable operational performance and sufficient post-installation data are available. The 684-tonne claim should therefore be read as an estimate, not a measured outcome. The core strategy must be clinker substitution, alternative fuels and process efficiency, measured in kg CO₂ per tonne, not MWp.
              </p>
              <p>
                Scope 3 is the systemic gap that matters most for a cement company. Value-chain emissions, including downstream transport, construction and use of cement, are not disclosed under IFRS S2 transitional relief. The company says Scope 3 assessment is ongoing and will be progressively incorporated. Until it is, the company is measuring emissions it controls, not emissions it enables; systemic outcomes cannot be considered SAFE.
              </p>
            </Finding>
            <p><strong className="text-evin-blue">Assessments:</strong> organisational 3.9 / 5 — Strong; systemic 3.1 / 5 — Emerging.</p>
          </ReportSection>
        </div>
      </Section>

      <Section bg="tint">
        <div className="w-full">
          <ReportSection id="community" title="Outcomes III — community social impact">
            <p>
              Community impact is where Twiga's evidence is richest in narrative and thinnest in measurement. The company supports surrounding communities with clean water and infrastructure, runs environmental awareness campaigns, and collaborates on biodiversity around Wazo Hill. Quarry rehabilitation, tree planting and biodiversity restoration are reported, alongside a nature-positive vision: nature in a better state by 2030 than in 2020, biodiversity gain rather than loss, and at least 15% space for nature at the quarry.
            </p>
            <p>
              A quarry-site restoration provision of TZS 5,666 million non-current plus TZS 586 million current appears on the balance sheet — a financial commitment to restoration, not just a promise. But impact is still largely output-reported: water provided, infrastructure built, trees planted, hectares rehabilitated — not outcomes such as households gaining reliable clean water, improved child health, ecological value restored or species returning.
            </p>
            <p>
              Donations and CSR in other administrative expenses were TZS 148,534 thousand (TZS 148.5 million) in 2025, up from TZS 79,130 thousand in 2024. That is 0.28% of profit after tax of TZS 52,615 million. CSR is supplementary: the core business — cement, quarry and employment — is where Twiga's community impact is decided. But a CSR budget of 0.28% of profit, combined with a website CSR page describing a 2017–2018 strategy and Sustainability Ambition 2020, suggests community investment disclosure has not been updated at the pace of the sustainability narrative. This is a disclosure failure, not necessarily a community failure, but it is material.
            </p>
            <p>
              Distribution is the community test Twiga must still pass. The documents do not publish a full breakdown of benefits by gender, village, income, distance from the plant, or vulnerability to dust, noise and quarry traffic. Wazo Hill neighbours bear dust, noise and traffic; the evidence does not show whether they receive water, infrastructure and jobs in proportion to that burden. Without that breakdown, it is not possible to assess whether benefits reach those bearing the costs or those most vulnerable.
            </p>
            <p>
              Biodiversity has a quantified target but not a quantified outcome in the evidence provided. The company aims for biodiversity gain by 2030, with at least 15% space for nature, and reports quarry-level rehabilitation. It does not publish hectares restored, a biodiversity monitoring index or native species reintroduced. A nature-positive vision without a baseline, monitoring index and hectares-restored figure is a vision, not a measurement.
            </p>
            <p><strong className="text-evin-blue">Assessment: 3.2 / 5 — Emerging.</strong> The community narrative is substantial; outcome measurement and distributional evidence remain limited.</p>
          </ReportSection>
        </div>
      </Section>

      <Section>
        <div className="w-full">
          <ReportSection id="critiques" title="Three systemic critiques">
            <Finding title="1. Decarbonisation at a pace that misses its own target">
              <p>
                Twiga's CO₂ intensity fell from 508 kg/t in 2024 to 506.29 kg/t in 2025 — a 0.3% improvement. Its 2030 target is 476 kg/t, a further 6.0% reduction from 2025. At the 2025 pace, it would take about 18 years to reach 476 kg/t, not five. That is a strategy-execution gap, not a rounding error.
              </p>
              <p>
                The company reports alternative fuels, biomass, solar and low-clinker cement, but the intensity number is barely moving. The IGG question is whether there is a decarbonisation pathway with annual milestones, capital allocation and accountability. The documents report a target and strategy, not a year-by-year pathway that closes the gap. Until then, the climate claim remains a target, not a trajectory.
              </p>
            </Finding>
            <Finding title="2. Inclusion without a closing plan: the 14% problem">
              <p>
                Women are 14% of Twiga's workforce against a 25% target: a 44% shortfall against its own published target. The documents report gender-inclusive hiring, equal pay and family-friendly policies, but not a closing plan with targets by function, hiring and promotion rates, retention, pay-equity audit, or how structural barriers will be overcome. A target without milestones is a wish. The company has a policy; it does not yet evidence the plan. The same applies to community empowerment: communities receive water and infrastructure, but are not shown co-designing or controlling programmes that affect them.
              </p>
            </Finding>
            <Finding title="3. Stale disclosure: a 2025 report with 2017 and 2006 web pages">
              <p>
                Twiga's 2025 Annual Report is a modern IFRS S1/S2 sustainability disclosure; its website is not. The CSR page still describes a 2017–2018 strategy and Sustainability Ambition 2020. The Emissions page describes 2002–2006 investments in dust filters and bag filters. The Environment Strategy page describes waste management in terms that predate the current plant. A community member, small distributor or job applicant relying on the website can get a picture eight to twenty years out of date.
              </p>
              <p>
                A company able to produce a 2025 IFRS S1/S2 disclosure can update its website. The mismatch suggests sustainability disclosure is treated as an annual-report exercise, not living public accountability. The IGG test for trust is whether disclosure is current, consistent and accessible; on the website, the evidence fails that test.
              </p>
            </Finding>
          </ReportSection>
        </div>
      </Section>

      <Section bg="tint">
        <div className="w-full">
          <ReportSection id="safe" title="What would move Twiga from conditionally reliable to SAFE">
            <p>The report identifies the following evidence and disclosures as priorities:</p>
            <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-evin-amber">
              {recommendations.map((recommendation) => <li key={recommendation} className="pl-2">{recommendation}</li>)}
            </ol>
          </ReportSection>
        </div>
      </Section>

      <Section>
        <div className="w-full">
          <ReportSection id="context" title="Twiga in context — peer, market and ownership position">
            <p>
              Twiga is not reviewed in a vacuum. Tanzania's cement market in 2025 operated with installed capacity exceeding demand, multiple producers and intense pricing pressure. Twiga's revenue was flat (−0.2%), sales volume fell 4.1%, and profit fell 7.2% — credible performance in an over-capacity market, but not a growth story. Its 16.7% operating margin and 20.3% ROE are strong for a Tanzanian manufacturer. The dividend halved (TZS 300 vs. TZS 600) while investment rose 69.4%, a capital allocation choice favouring the future over the present that merits shareholder scrutiny, and IGG credit if the investment is genuinely decarbonising.
            </p>
            <p>
              Twiga is a subsidiary, not an independent company. Heidelberg Materials AG indirectly owns 69.25% through Scancem International DA; 30.7% is held by the public and traded on the Dar es Salaam Stock Exchange. Its sustainability strategy is adapted from Heidelberg Materials' group strategy — Sustainability Commitments 2030 and four pillars: Climate Action, Circular &amp; Resilient, Safe &amp; Inclusive, and Nature Positive — as well as its Responsible Procurement programme. This provides access to global R&amp;D, capital and standards, but also means Twiga's IGG decisions are ultimately group decisions, shaped by group priorities. The group strategy was not among the documents provided; this report scores local disclosure, not parent-company promises.
            </p>
            <p>
              On climate, Twiga is both advantaged and exposed: it has a parent with a global decarbonisation programme, a 15 MWp solar plant and a quantified intensity target. But cement is intrinsically carbon-intensive, intensity is barely falling, and the market does not yet demonstrate a premium for low-carbon cement. The documents do not show that Twiga can decarbonise faster than its market or sell low-carbon cement at prices low-income builders can afford. Systemic impact remains potential, not proven.
            </p>
            <p>
              The unaudited Q3 2026 results show a profitable company still under pressure: revenue rose 15% quarter-on-quarter, but operating profit fell 23% and quarterly profit fell 37% (TZS 10,650 million vs. TZS 16,793 million in Q2), on higher cost of sales. That margin squeeze is the context in which decarbonisation must be funded. Audited 2026 statements with full sustainability disclosures will be the next test.
            </p>
          </ReportSection>
        </div>
      </Section>

      <Section bg="tint2">
        <div className="w-full">
          <ReportSection id="reliance" title="Overall opinion and reliance">
            <Finding title="Opinion">
              <p>
                On the evidence provided, Twiga Cement (TPCPLC) is <strong className="text-evin-blue">strong on governance, emerging on decarbonisation</strong>, with an overall critical score of <strong className="text-evin-blue">3.43 / 5.0 (6.9 / 10)</strong>. The company is safe to rely on for financial viability and governance: audited, profitable, well-capitalised and governed through a Heidelberg Materials framework with IFRS S1/S2 disclosure. For IGG purposes it is conditionally reliable: governance, safety (LTIFR 0) and disclosure are materially evidenced, but decarbonisation pace (508 to 506 kg/t against a 476 kg/t 2030 target), gender outcome (14% vs. 25% target), the Scope 3 gap and community outcome measurement are not yet proven. Reliance on IGG claims should therefore be as emerging, not proven; request the decarbonisation pathway, gender closing plan and community outcome data before treating them as SAFE.
              </p>
            </Finding>
            <Finding title="Reliance limitations">
              <p>
                This opinion may be relied on as a critical, desk-based review of the documents described in this report as at 11 November 2026. It is not investment advice or a legal opinion. It does not verify any individual claim, including Scope 1 emissions, LTIFR, the solar offset or profit figures. It does not replace company disclosures, the auditor's opinion or regulatory oversight. Anyone needing assurance on a specific claim should seek the underlying audit opinion, Board report or audited statements for that claim.
              </p>
            </Finding>
            <Finding title="What would change this opinion">
              <p>
                A decarbonisation pathway with annual milestones that closes the gap to 476 kg/t by 2030, Scope 3 disclosure, a gender closing plan that reaches 25%, and community outcome data with baselines could move Twiga from conditionally reliable to SAFE. A widening decarbonisation gap, a further gender gap, a safety incident, or evidence that quarry or dust impacts are harming Wazo Hill neighbours could move the assessment in the opposite direction.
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
