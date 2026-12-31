// import Link from "next/link";
// import { ArrowRight, CheckCircle2 } from "lucide-react";

// export type PillarSlug =
//   | "brand"
//   | "podcast"
//   | "governance"
//   | "advisory"
//   | "compliance"
//   | "technology";

// export interface ServiceModule {
//   code: string;
//   title: string;
//   description: string;
//   standard: string;
// }

// const MODULES_BY_PILLAR: Record<PillarSlug, ServiceModule[]> = {
//   brand: [
//     {
//       code: "01",
//       title: "Brand Strategy & Positioning",
//       description:
//         "Comprehensive market positioning, brand architecture, value proposition formulation, and visual identity guidelines.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "Social Content & Creative Direction",
//       description:
//         "High-engagement social media management, editorial calendar planning, and multi-format creative asset production.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "Omnichannel Digital Campaigns",
//       description:
//         "Data-driven paid search, social advertising, and performance marketing engineered for predictable customer acquisition.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "High-Intent Lead Generation",
//       description:
//         "Conversion-focused landing systems, ABM funnels, and CRM handoff workflows built for B2B and enterprise pipeline.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "Reputation Building & Strategic PR",
//       description:
//         "Tier-1 media placements, founder thought leadership, and proactive narrative management across key markets.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
//   podcast: [
//     {
//       code: "01",
//       title: "4K Studio Podcast Production",
//       description:
//         "Multi-camera studio recording, broadcast-grade audio engineering, and structured episode formats for executive hosts.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "Corporate & Brand Films",
//       description:
//         "Narrative documentary shoots, product launch films, and facility showcases tailored for investors and buyers.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "Commercial Shoot & Art Direction",
//       description:
//         "On-location production planning, lighting direction, talent coordination, and color-graded master deliverables.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "Short-Form Repurposing Engine",
//       description:
//         "High-retention Reels, Shorts, and LinkedIn clips cut from flagship shoots with captions and hook testing.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "Distribution & Channel Packaging",
//       description:
//         "Thumbnail systems, show notes, metadata SEO, and cross-platform publishing calendars for compounding reach.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
//   governance: [
//     {
//       code: "01",
//       title: "Executive & Technical Hiring Pipelines",
//       description:
//         "Role scorecards, structured assessment loops, and employer branding built to close critical mandates faster.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "HR Architecture & Policy Systems",
//       description:
//         "Employee handbooks, compensation bands, POSH/workplace frameworks, and multi-location onboarding SOPs.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "OKRs, KRAs & Performance Cycles",
//       description:
//         "Aligned quarterly scorecards, appraisal calibration, and leadership review cadences across departments.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "Org Design & Succession Planning",
//       description:
//         "Span-of-control mapping, reporting structures, and internal mobility paths for scaling organizations.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "Culture & Retention Programs",
//       description:
//         "Manager enablement, pulse diagnostics, and internal communication playbooks that protect team velocity.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
//   advisory: [
//     {
//       code: "01",
//       title: "Institutional Bookkeeping & Close",
//       description:
//         "Disciplined ledger accounting, vendor/receivable reconciliations, and predictable monthly financial closes.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "Executive MIS & Unit Economics",
//       description:
//         "Board-ready dashboards covering gross margins, cohort payback, CAC/LTV, and departmental cost centers.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "Rolling Budgets & Cash Forecasting",
//       description:
//         "Scenario modeling, runway tracking, and working-capital controls for multi-quarter operating clarity.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "Virtual CFO Advisory",
//       description:
//         "Strategic pricing reviews, cap-table guidance, and capital allocation support alongside founders.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "Audit & Diligence Data Rooms",
//       description:
//         "Structured schedules, statutory reconciliations, and investor-grade documentation for funding or debt rounds.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
//   compliance: [
//     {
//       code: "01",
//       title: "Commercial Contracts & Playbooks",
//       description:
//         "MSAs, SLAs, NDAs, vendor agreements, and redline standards that protect margins and limit liability.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "Statutory & Secretarial Calendar",
//       description:
//         "End-to-end tracking of filings, board resolutions, registers, and regulatory deadlines across entities.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "IP, Licensing & Data Governance",
//       description:
//         "Trademark coordination, software/content licensing checks, and privacy policy alignment.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "Internal Controls & Risk Audits",
//       description:
//         "Segregation-of-duties checklists, policy compliance reviews, and remediation roadmaps.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "IPO & Capital-Market Readiness",
//       description:
//         "Pre-IPO governance alignment, diligence coordination, and cross-functional readiness trackers.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
//   technology: [
//     {
//       code: "01",
//       title: "Next.js & Full-Stack Platforms",
//       description:
//         "High-conversion web applications, portals, and API backends engineered for SEO, speed, and maintainability.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "02",
//       title: "Workflow & CRM/ERP Automation",
//       description:
//         "Event-driven webhooks, lead routing, billing syncs, and operational automations that cut manual effort.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "03",
//       title: "Applied AI & Knowledge Systems",
//       description:
//         "Retrieval assistants, document pipelines, and analytics copilots grounded in verified company data.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "04",
//       title: "Cloud Infrastructure & DevOps",
//       description:
//         "Environment isolation, CI/CD release gates, observability, and automated backup verification.",
//       standard: "Enterprise Delivery Standard",
//     },
//     {
//       code: "05",
//       title: "Cyber Security & Access Hygiene",
//       description:
//         "Role-based access controls, SSO hardening, vulnerability reviews, and incident response runbooks.",
//       standard: "Enterprise Delivery Standard",
//     },
//   ],
// };

// export default function ServicesOfferedSection({
//   pillar,
//   pillarTitle,
// }: {
//   pillar: PillarSlug;
//   pillarTitle: string;
// }) {
//   const modules = MODULES_BY_PILLAR[pillar];

//   return (
//     <section
//       aria-labelledby="services-offered-heading"
//       className="mt-12 pt-12"
//     >
//       <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
//         <div>
//           <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
//             Detailed Scope
//           </p>
//           <h2
//             id="services-offered-heading"
//             className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]"
//           >
//             Services Offered
//           </h2>
//           <p className="mt-2.5 text-sm sm:text-base text-[#2B3E4A]/75 max-w-2xl leading-relaxed">
//             Turnkey execution modules under {pillarTitle}, customized to your
//             market phase, scale, and operational goals.
//           </p>
//         </div>

//         <Link
//           href={`/contact?pillar=${pillar}`}
//           className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C85A32] hover:text-[#417D7A] transition shrink-0"
//         >
//           <span>Request Module Scope</span>
//           <ArrowRight className="w-4 h-4" />
//         </Link>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//         {modules.map((mod, idx) => {
//           const isHighlighted = idx === 1;

//           return (
//             <article
//               key={mod.code}
//               className={`rounded-2xl bg-white p-7 flex flex-col justify-between border transition-colors ${
//                 isHighlighted
//                   ? "border-[#417D7A]"
//                   : "border-[#2B3E4A]/15 hover:border-[#417D7A]/60"
//               }`}
//             >
//               <div>
//                 <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#417D7A]/10 text-[#417D7A] text-xs font-extrabold tracking-wider">
//                   {mod.code}
//                 </span>

//                 <h3
//                   className={`mt-5 text-lg font-extrabold leading-snug ${
//                     isHighlighted ? "text-[#417D7A]" : "text-[#2B3E4A]"
//                   }`}
//                 >
//                   {mod.title}
//                 </h3>

//                 <p className="mt-3 text-sm text-[#2B3E4A]/75 leading-relaxed">
//                   {mod.description}
//                 </p>
//               </div>

//               <div className="mt-7 pt-4 border-t border-[#2B3E4A]/10 flex items-center gap-2 text-xs font-semibold text-[#417D7A]">
//                 <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
//                 <span>{mod.standard}</span>
//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export type PillarSlug =
  | "brand"
  | "podcast"
  | "governance"
  | "advisory"
  | "compliance"
  | "technology";

export interface ServiceModule {
  code: string;
  title: string;
  description: string;
  standard: string;
}

const MODULES_BY_PILLAR: Record<PillarSlug, ServiceModule[]> = {
  brand: [
    {
      code: "01",
      title: "Brand Strategy & Positioning",
      description:
        "Comprehensive market positioning, brand architecture, value proposition formulation, and visual identity guidelines.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "Social Content & Creative Direction",
      description:
        "High-engagement social media management, editorial calendar planning, and multi-format creative asset production.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "Omnichannel Digital Campaigns",
      description:
        "Data-driven paid search, social advertising, and performance marketing engineered for predictable customer acquisition.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "High-Intent Lead Generation",
      description:
        "Conversion-focused landing systems, ABM funnels, and CRM handoff workflows built for B2B and enterprise pipeline.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "Reputation Building & Strategic PR",
      description:
        "Tier-1 media placements, founder thought leadership, and proactive narrative management across key markets.",
      standard: "Enterprise Delivery Standard",
    },
  ],
  podcast: [
    {
      code: "01",
      title: "4K Studio Podcast Production",
      description:
        "Multi-camera studio recording, broadcast-grade audio engineering, and structured episode formats for executive hosts.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "Corporate & Brand Films",
      description:
        "Narrative documentary shoots, product launch films, and facility showcases tailored for investors and buyers.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "Commercial Shoot & Art Direction",
      description:
        "On-location production planning, lighting direction, talent coordination, and color-graded master deliverables.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "Short-Form Repurposing Engine",
      description:
        "High-retention Reels, Shorts, and LinkedIn clips cut from flagship shoots with captions and hook testing.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "Distribution & Channel Packaging",
      description:
        "Thumbnail systems, show notes, metadata SEO, and cross-platform publishing calendars for compounding reach.",
      standard: "Enterprise Delivery Standard",
    },
  ],
  governance: [
    {
      code: "01",
      title: "Executive & Technical Hiring Pipelines",
      description:
        "Role scorecards, structured assessment loops, and employer branding built to close critical mandates faster.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "HR Architecture & Policy Systems",
      description:
        "Employee handbooks, compensation bands, POSH/workplace frameworks, and multi-location onboarding SOPs.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "OKRs, KRAs & Performance Cycles",
      description:
        "Aligned quarterly scorecards, appraisal calibration, and leadership review cadences across departments.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "Org Design & Succession Planning",
      description:
        "Span-of-control mapping, reporting structures, and internal mobility paths for scaling organizations.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "Culture & Retention Programs",
      description:
        "Manager enablement, pulse diagnostics, and internal communication playbooks that protect team velocity.",
      standard: "Enterprise Delivery Standard",
    },
  ],
  advisory: [
    {
      code: "01",
      title: "Institutional Bookkeeping & Close",
      description:
        "Disciplined ledger accounting, vendor/receivable reconciliations, and predictable monthly financial closes.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "Executive MIS & Unit Economics",
      description:
        "Board-ready dashboards covering gross margins, cohort payback, CAC/LTV, and departmental cost centers.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "Rolling Budgets & Cash Forecasting",
      description:
        "Scenario modeling, runway tracking, and working-capital controls for multi-quarter operating clarity.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "Virtual CFO Advisory",
      description:
        "Strategic pricing reviews, cap-table guidance, and capital allocation support alongside founders.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "Audit & Diligence Data Rooms",
      description:
        "Structured schedules, statutory reconciliations, and investor-grade documentation for funding or debt rounds.",
      standard: "Enterprise Delivery Standard",
    },
  ],
  compliance: [
    {
      code: "01",
      title: "Commercial Contracts & Playbooks",
      description:
        "MSAs, SLAs, NDAs, vendor agreements, and redline standards that protect margins and limit liability.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "Statutory & Secretarial Calendar",
      description:
        "End-to-end tracking of filings, board resolutions, registers, and regulatory deadlines across entities.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "IP, Licensing & Data Governance",
      description:
        "Trademark coordination, software/content licensing checks, and privacy policy alignment.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "Internal Controls & Risk Audits",
      description:
        "Segregation-of-duties checklists, policy compliance reviews, and remediation roadmaps.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "IPO & Capital-Market Readiness",
      description:
        "Pre-IPO governance alignment, diligence coordination, and cross-functional readiness trackers.",
      standard: "Enterprise Delivery Standard",
    },
  ],
  technology: [
    {
      code: "01",
      title: "Next.js & Full-Stack Platforms",
      description:
        "High-conversion web applications, portals, and API backends engineered for SEO, speed, and maintainability.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "02",
      title: "Workflow & CRM/ERP Automation",
      description:
        "Event-driven webhooks, lead routing, billing syncs, and operational automations that cut manual effort.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "03",
      title: "Applied AI & Knowledge Systems",
      description:
        "Retrieval assistants, document pipelines, and analytics copilots grounded in verified company data.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "04",
      title: "Cloud Infrastructure & DevOps",
      description:
        "Environment isolation, CI/CD release gates, observability, and automated backup verification.",
      standard: "Enterprise Delivery Standard",
    },
    {
      code: "05",
      title: "Cyber Security & Access Hygiene",
      description:
        "Role-based access controls, SSO hardening, vulnerability reviews, and incident response runbooks.",
      standard: "Enterprise Delivery Standard",
    },
  ],
};

export default function ServicesOfferedSection({
  pillar,
  pillarTitle,
}: {
  pillar: PillarSlug;
  pillarTitle: string;
}) {
  const modules = MODULES_BY_PILLAR[pillar];

  return (
    <section
      aria-labelledby="services-offered-heading"
      className="mt-12 pt-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0077ff]">
            Detailed Scope
          </p>

          {/* Gradient heading — single line */}
          <h2
            id="services-offered-heading"
            className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] bg-clip-text text-transparent sm:whitespace-nowrap"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Services Offered
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-[#0b101d]/75 max-w-2xl leading-relaxed">
            Turnkey execution modules under {pillarTitle}, customized to your
            market phase, scale, and operational goals.
          </p>
        </div>

        <Link
          href={`/contact?pillar=${pillar}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0077ff] hover:text-[#00d2ff] transition shrink-0"
        >
          <span>Request Module Scope</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((mod) => (
          <article
            key={mod.code}
            className="group relative rounded-xl bg-white p-7 flex flex-col justify-between shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
          >
            {/* Hover gradient overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            />

            <div className="relative z-10">
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#0077ff]/10 text-[#0077ff] text-xs font-extrabold tracking-wider group-hover:bg-white/20 group-hover:text-white transition-colors duration-300">
                {mod.code}
              </span>

              <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0b101d] group-hover:text-white transition-colors duration-300">
                {mod.title}
              </h3>

              <p className="mt-3 text-sm text-[#0b101d]/75 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                {mod.description}
              </p>
            </div>

            <div className="relative z-10 mt-7 pt-4 border-t border-[#0b101d]/10 group-hover:border-white/20 transition-colors duration-300 flex items-center gap-2 text-xs font-semibold text-[#0077ff] group-hover:text-[#33ffd1] transition-colors duration-300">
              <CheckCircle2 className="w-4 h-4 text-[#00d2ff] group-hover:text-white shrink-0 transition-colors duration-300" />
              <span>{mod.standard}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}