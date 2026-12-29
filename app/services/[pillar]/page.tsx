// import { Suspense } from "react";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
// import ServicesOfferedSection, { type PillarSlug } from "./ServicesOfferedSection";
// import StrategicBenefitsSection from "./StrategicBenefitsSection";
// import PillarFaqSection from "./PillarFaqSection";
// import PillarCtaBanner from "./PillarCtaBanner";
// import GovernanceHeroSection from "./GovernanceHeroSection";
// import GovernanceModulesSection from "./GovernanceModulesSection";
// import ComplianceDeskHero from "./ComplianceDeskHero";
// import ComplianceServicesSection from "./ComplianceServicesSection";

// interface PillarConfig {
//   badge: string;
//   title: string;
//   description: string;
//   metrics: readonly { readonly value: string; readonly label: string }[];
// }

// const PILLARS: Record<PillarSlug, PillarConfig> = {
//   brand: {
//     badge: "GROWTH & PRESENCE",
//     title: "Brand, Marketing & PR",
//     description:
//       "We build brand equity that converts. From brand positioning and creative identity systems to multi-channel performance marketing and tier-1 media relations, our integrated strategy ensures your voice cuts through market noise and attracts high-intent audiences.",
//     metrics: [
//       { value: "3.4x", label: "Average Inbound Pipeline Growth" },
//       { value: "45%", label: "Lower Cost Per Acquisition" },
//       { value: "100%", label: "Cohesive Multi-Channel Identity" },
//     ],
//   },
//   podcast: {
//     badge: "STUDIO & BROADCAST",
//     title: "Media, Podcast & Production",
//     description:
//       "Cinematic corporate films, commercial broadcasts, narrative brand storytelling, and end-to-end 4K studio podcast production designed to turn executive authority into repeatable demand.",
//     metrics: [
//       { value: "4K", label: "Studio Mastering & Broadcast" },
//       { value: "3x", label: "Long-Form & Short Output" },
//       { value: "100%", label: "End-to-End Production Control" },
//     ],
//   },
//   governance: {
//     badge: "CULTURE & TALENT",
//     title: "People, HR & Organisation",
//     description:
//       "Strategic recruitment pipelines, scalable HR frameworks, executive alignment, and high-performance team culture engineered for multi-city growth without operational friction.",
//     metrics: [
//       { value: "40%", label: "Faster Key Role Hiring" },
//       { value: "92%", label: "First-90-Day Retention Fit" },
//       { value: "100%", label: "Standardized HR & SOP Coverage" },
//     ],
//   },
//   advisory: {
//     badge: "CAPITAL & CONTROLS",
//     title: "Finance, Accounting & CFO",
//     description:
//       "Institutional bookkeeping, executive MIS reporting, predictive budgeting, cash-flow visibility, and Virtual CFO advisory so founders scale with capital discipline.",
//     metrics: [
//       { value: "5 Days", label: "Monthly Books & MIS Close" },
//       { value: "100%", label: "Rolling Cash-Flow Visibility" },
//       { value: "Audit-Ready", label: "Investor & Bank Data Rooms" },
//     ],
//   },
//   compliance: {
//     badge: "RISK & GOVERNANCE",
//     title: "Legal, Compliance & IPO Readiness",
//     description:
//       "Sustainable enterprise value demands robust corporate governance and statutory resilience. We provide meticulous contract drafting, ongoing compliance management, rigorous due diligence preparation, and structured roadmaps for public market listing.",
//     metrics: [
//       { value: "Zero", label: "Missed Statutory Filings" },
//       { value: "100%", label: "Contract & IP Hygiene" },
//       { value: "Complete", label: "Board & Diligence Readiness" },
//     ],
//   },
//   technology: {
//     badge: "DIGITAL & INTELLIGENCE",
//     title: "Technology, IT, AI & Cyber Security",
//     description:
//       "Modern Next.js & web platforms, automated business workflows, custom AI integrations, IT infrastructure, and resilient cybersecurity built for enterprise uptime.",
//     metrics: [
//       { value: "99.9%", label: "Cloud & Edge Uptime Target" },
//       { value: "60%", label: "Manual Ops Automation" },
//       { value: "Zero-Trust", label: "Access & Backup Hygiene" },
//     ],
//   },
// };

// const ALIASES: Record<string, PillarSlug> = {
//   brand: "brand",
//   "brand-marketing-pr": "brand",
//   podcast: "podcast",
//   "media-podcast-production": "podcast",
//   governance: "governance",
//   "people-hr-organisation": "governance",
//   advisory: "advisory",
//   "finance-accounting-cfo": "advisory",
//   compliance: "compliance",
//   "legal-compliance-ipo-readiness": "compliance",
//   technology: "technology",
//   "technology-it-ai-cyber-security": "technology",
// };

// export function generateStaticParams() {
//   return Object.keys(ALIASES).map((pillar) => ({ pillar }));
// }

// async function PillarContent({
//   params,
// }: {
//   params: Promise<{ pillar: string }>;
// }) {
//   const { pillar } = await params;
//   const key = ALIASES[pillar];
//   if (!key) notFound();

//   const item = PILLARS[key];
//   const isGovernance = key === "governance";
//   const isCompliance = key === "compliance";

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       {isGovernance ? (
//         <>
//           <GovernanceHeroSection
//             badge={item.badge}
//             title={item.title}
//             description={item.description}
//             pillarKey={key}
//             metrics={item.metrics}
//           />
//           <GovernanceModulesSection />
//         </>
//       ) : isCompliance ? (
//         <>
//           <ComplianceDeskHero
//             badge={item.badge}
//             title={item.title}
//             description={item.description}
//             pillarKey={key}
//           />
//           <ComplianceServicesSection />
//         </>
//       ) : (
//         <>
//           <nav
//             aria-label="Breadcrumb"
//             className="flex items-center gap-1.5 text-xs font-medium text-[#2B3E4A]/70 mb-8"
//           >
//             <Link href="/" className="hover:text-[#417D7A] transition">
//               Home
//             </Link>
//             <ChevronRight className="w-3.5 h-3.5" />
//             <Link href="/services" className="hover:text-[#417D7A] transition">
//               Services
//             </Link>
//             <ChevronRight className="w-3.5 h-3.5" />
//             <span className="font-semibold text-[#2B3E4A]">{item.title}</span>
//           </nav>

//           <div className="max-w-4xl">
//             <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#2B3E4A]/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
//               <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
//               {item.badge}
//             </span>

//             <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.08]">
//               {item.title}
//             </h1>

//             <p className="mt-5 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed max-w-3xl">
//               {item.description}
//             </p>

//             <div className="mt-8 flex flex-wrap items-center gap-3.5">
//               <Link
//                 href={`/contact?pillar=${key}`}
//                 className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white transition hover:opacity-95"
//                 style={{
//                   backgroundImage:
//                     "linear-gradient(90deg, #C85A32 0%, #417D7A 100%)",
//                 }}
//               >
//                 <span>Discuss Your Requirements</span>
//                 <ArrowRight className="w-4 h-4" />
//               </Link>

//               <Link
//                 href="/services"
//                 className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2B3E4A] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold transition"
//               >
//                 View All 6 Services
//               </Link>
//             </div>
//           </div>

//           <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
//             {item.metrics.map((metric) => (
//               <div
//                 key={metric.label}
//                 className="rounded-2xl bg-white border border-[#2B3E4A]/15 px-7 py-6"
//               >
//                 <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#417D7A]">
//                   {metric.value}
//                 </p>
//                 <p className="mt-2 text-sm font-medium text-[#2B3E4A]/75">
//                   {metric.label}
//                 </p>
//               </div>
//             ))}
//           </div>

//           <ServicesOfferedSection pillar={key} pillarTitle={item.title} />
//         </>
//       )}

//       <StrategicBenefitsSection pillar={key} pillarTitle={item.title} />
//       <PillarFaqSection pillar={key} pillarTitle={item.title} />
//       <PillarCtaBanner pillar={key} pillarTitle={item.title} />
//     </div>
//   );
// }

// export default function PillarPage({
//   params,
// }: {
//   params: Promise<{ pillar: string }>;
// }) {
//   return (
//     <section
//       className="w-full py-12 lg:py-16 min-h-[calc(100vh-80px)]"
//       style={{
//         backgroundColor: "#EBE6DC",
//         backgroundImage:
//           "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
//         backgroundSize: "48px 48px",
//       }}
//     >
//       <Suspense
//         fallback={
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="h-96 rounded-2xl bg-white/70 border border-[#2B3E4A]/15 animate-pulse" />
//           </div>
//         }
//       >
//         <PillarContent params={params} />
//       </Suspense>
//     </section>
//   );
// }


import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import ServicesOfferedSection, { type PillarSlug } from "./ServicesOfferedSection";
import StrategicBenefitsSection from "./StrategicBenefitsSection";
import PillarFaqSection from "./PillarFaqSection";
import PillarCtaBanner from "./PillarCtaBanner";
import GovernanceHeroSection from "./GovernanceHeroSection";
import GovernanceModulesSection from "./GovernanceModulesSection";
import ComplianceDeskHero from "./ComplianceDeskHero";
import ComplianceServicesSection from "./ComplianceServicesSection";
import PodcastDeskHero from "./PodcastDeskHero";
import PodcastProductionLedger from "./PodcastProductionLedger";

interface PillarConfig {
  badge: string;
  title: string;
  description: string;
  metrics: readonly { readonly value: string; readonly label: string }[];
}

const PILLARS: Record<PillarSlug, PillarConfig> = {
  brand: {
    badge: "GROWTH & PRESENCE",
    title: "Brand, Marketing & PR",
    description:
      "We build brand equity that converts. From brand positioning and creative identity systems to multi-channel performance marketing and tier-1 media relations, our integrated strategy ensures your voice cuts through market noise and attracts high-intent audiences.",
    metrics: [
      { value: "3.4x", label: "Average Inbound Pipeline Growth" },
      { value: "45%", label: "Lower Cost Per Acquisition" },
      { value: "100%", label: "Cohesive Multi-Channel Identity" },
    ],
  },
  podcast: {
    badge: "STUDIO & BROADCAST",
    title: "Media, Podcast & Production",
    description:
      "Cinematic corporate films, commercial broadcasts, narrative brand storytelling, and end-to-end 4K studio podcast production designed to turn executive authority into repeatable demand.",
    metrics: [
      { value: "4K", label: "Studio Mastering & Broadcast" },
      { value: "3x", label: "Long-Form & Short Output" },
      { value: "100%", label: "End-to-End Production Control" },
    ],
  },
  governance: {
    badge: "CULTURE & TALENT",
    title: "People, HR & Organisation",
    description:
      "Strategic recruitment pipelines, scalable HR frameworks, executive alignment, and high-performance team culture engineered for multi-city growth without operational friction.",
    metrics: [
      { value: "40%", label: "Faster Key Role Hiring" },
      { value: "92%", label: "First-90-Day Retention Fit" },
      { value: "100%", label: "Standardized HR & SOP Coverage" },
    ],
  },
  advisory: {
    badge: "CAPITAL & CONTROLS",
    title: "Finance, Accounting & CFO",
    description:
      "Institutional bookkeeping, executive MIS reporting, predictive budgeting, cash-flow visibility, and Virtual CFO advisory so founders scale with capital discipline.",
    metrics: [
      { value: "5 Days", label: "Monthly Books & MIS Close" },
      { value: "100%", label: "Rolling Cash-Flow Visibility" },
      { value: "Audit-Ready", label: "Investor & Bank Data Rooms" },
    ],
  },
  compliance: {
    badge: "RISK & GOVERNANCE",
    title: "Legal, Compliance & IPO Readiness",
    description:
      "Sustainable enterprise value demands robust corporate governance and statutory resilience. We provide meticulous contract drafting, ongoing compliance management, rigorous due diligence preparation, and structured roadmaps for public market listing.",
    metrics: [
      { value: "Zero", label: "Missed Statutory Filings" },
      { value: "100%", label: "Contract & IP Hygiene" },
      { value: "Complete", label: "Board & Diligence Readiness" },
    ],
  },
  technology: {
    badge: "DIGITAL & INTELLIGENCE",
    title: "Technology, IT, AI & Cyber Security",
    description:
      "Modern Next.js & web platforms, automated business workflows, custom AI integrations, IT infrastructure, and resilient cybersecurity built for enterprise uptime.",
    metrics: [
      { value: "99.9%", label: "Cloud & Edge Uptime Target" },
      { value: "60%", label: "Manual Ops Automation" },
      { value: "Zero-Trust", label: "Access & Backup Hygiene" },
    ],
  },
};

const ALIASES: Record<string, PillarSlug> = {
  brand: "brand",
  "brand-marketing-pr": "brand",
  podcast: "podcast",
  "media-podcast-production": "podcast",
  governance: "governance",
  "people-hr-organisation": "governance",
  advisory: "advisory",
  "finance-accounting-cfo": "advisory",
  compliance: "compliance",
  "legal-compliance-ipo-readiness": "compliance",
  technology: "technology",
  "technology-it-ai-cyber-security": "technology",
};

export function generateStaticParams() {
  return Object.keys(ALIASES).map((pillar) => ({ pillar }));
}

async function PillarContent({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  const { pillar } = await params;
  const key = ALIASES[pillar];
  if (!key) notFound();

  const item = PILLARS[key];
  const isGovernance = key === "governance";
  const isCompliance = key === "compliance";
  const isPodcast = key === "podcast";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {isGovernance ? (
        <>
          <GovernanceHeroSection
            badge={item.badge}
            title={item.title}
            description={item.description}
            pillarKey={key}
            metrics={item.metrics}
          />
          <GovernanceModulesSection />
        </>
      ) : isCompliance ? (
        <>
          <ComplianceDeskHero
            badge={item.badge}
            title={item.title}
            description={item.description}
            pillarKey={key}
          />
          <ComplianceServicesSection />
        </>
      ) : isPodcast ? (
        <>
          <PodcastDeskHero />
          <PodcastProductionLedger />
        </>
      ) : (
        <>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#2B3E4A]/70 mb-8"
          >
            <Link href="/" className="hover:text-[#417D7A] transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/services" className="hover:text-[#417D7A] transition">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-[#2B3E4A]">{item.title}</span>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#2B3E4A]/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
              <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
              {item.badge}
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.08]">
              {item.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed max-w-3xl">
              {item.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/contact?pillar=${key}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white transition hover:opacity-95"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #C85A32 0%, #417D7A 100%)",
                }}
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2B3E4A] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold transition"
              >
                View All 6 Services
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {item.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-white border border-[#2B3E4A]/15 px-7 py-6"
              >
                <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#417D7A]">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[#2B3E4A]/75">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <ServicesOfferedSection pillar={key} pillarTitle={item.title} />
        </>
      )}

      <StrategicBenefitsSection pillar={key} pillarTitle={item.title} />
      <PillarFaqSection pillar={key} pillarTitle={item.title} />
      <PillarCtaBanner pillar={key} pillarTitle={item.title} />
    </div>
  );
}

export default function PillarPage({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  return (
    <section
      className="w-full py-12 lg:py-16 min-h-[calc(100vh-80px)]"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-96 rounded-2xl bg-white/70 border border-[#2B3E4A]/15 animate-pulse" />
          </div>
        }
      >
        <PillarContent params={params} />
      </Suspense>
    </section>
  );
}