import { CheckCircle2 } from "lucide-react";
import type { PillarSlug } from "./ServicesOfferedSection";

const BENEFITS_BY_PILLAR: Record<PillarSlug, string[]> = {
  brand: [
    "Distinctive market positioning that sets your brand apart from generic competitors",
    "Consistent, measurable pipeline of qualified inbound leads and reduced CAC",
    "Unified brand guidelines ensuring visual consistency across all touchpoints",
    "Elevated trust, investor interest, and stakeholder credibility through strategic PR",
  ],
  podcast: [
    "Compelling executive narratives that turn leadership interviews into repeatable demand",
    "Multi-channel media assets ready for flagship launches, decks, and social feeds",
    "Predictable studio production velocity without managing separate vendors",
    "Higher audience retention through broadcast-grade audio and visual craft",
  ],
  governance: [
    "Faster closure on critical leadership and technical mandates with clear scorecards",
    "Aligned OKRs, KRAs, and appraisal cycles that keep teams accountable",
    "Scalable HR policies and onboarding SOPs across multi-city offices",
    "Lower early attrition and stronger organizational clarity during expansion",
  ],
  advisory: [
    "Timely monthly books and MIS dashboards for confident capital decisions",
    "Clearer visibility into unit economics, gross margins, and runway scenarios",
    "Tighter vendor and receivable controls that protect working capital",
    "Investor- and audit-ready data rooms without last-minute scrambles",
  ],
  compliance: [
    "Stronger commercial contracts and IP clauses that reduce legal exposure",
    "Disciplined statutory tracking that prevents missed filings and penalties",
    "Board-ready governance structures built for institutional diligence",
    "Smoother fundraising, partnership, and IPO-readiness milestones",
  ],
  technology: [
    "Faster, SEO-ready web platforms and portals engineered for conversion",
    "Automated CRM, webhook, and ERP workflows that cut manual bottlenecks",
    "Practical AI assistants and analytics grounded in verified company data",
    "Hardened access controls, backups, and release hygiene for uptime",
  ],
};

export default function StrategicBenefitsSection({
  pillar,
  pillarTitle,
}: {
  pillar: PillarSlug;
  pillarTitle: string;
}) {
  const outcomes = BENEFITS_BY_PILLAR[pillar];

  return (
    <section
      aria-labelledby="strategic-benefits-heading"
      className="mt-12 pt-12 border-t border-[#2B3E4A]/15"
    >
      <div className="rounded-2xl bg-white border border-[#2B3E4A]/15 p-7 sm:p-10 lg:p-12">
        <div className="max-w-3xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C85A32]">
            Why It Matters
          </p>

          <h2
            id="strategic-benefits-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]"
          >
            Strategic Benefits &amp; Business Outcomes
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#2B3E4A]/75 leading-relaxed">
            How partnering with DNPAS Techno for {pillarTitle} translates
            directly into competitive advantage and measurable ROI.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {outcomes.map((outcome) => (
            <div
              key={outcome}
              className="flex items-start gap-3.5 rounded-xl bg-[#FAF8F5] border border-[#2B3E4A]/12 p-5"
            >
              <span className="mt-0.5 w-7 h-7 rounded-full bg-[#C85A32]/12 border border-[#C85A32]/25 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#C85A32]" />
              </span>
              <p className="text-sm font-semibold text-[#2B3E4A] leading-relaxed">
                {outcome}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}