import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import OutcomeDifferenceSection from "./OutcomeDifferenceSection";

const SERVICE_PILLARS = [
  {
    id: "brand",
    badge: "GROWTH & PRESENCE",
    title: "Brand, Marketing & PR",
    description:
      "Architecting memorable brand identities, high-impact digital campaigns, and proactive PR to command market authority.",
    offerings: [
      "Brand strategy",
      "Social content",
      "Digital campaigns",
      "Lead generation",
      "Reputation building",
    ],
    href: "/contact?pillar=brand",
    icon: "/servies/brand-image.png",
  },
  {
    id: "podcast",
    badge: "STUDIO & BROADCAST",
    title: "Media, Podcast & Production",
    description:
      "Cinematic corporate films, commercial broadcasts, narrative brand storytelling, and end-to-end studio podcast production.",
    offerings: [
      "Brand films",
      "Podcasts",
      "Commercial production",
      "Corporate films",
      "Movie production support",
    ],
    href: "/contact?pillar=podcast",
    icon: "/servies/live-streaming.png",
  },
  {
    id: "governance",
    badge: "CULTURE & TALENT",
    title: "People, HR & Organisation",
    description:
      "Strategic recruitment pipelines, scalable HR frameworks, executive alignment, and high-performance team culture.",
    offerings: [
      "Recruitment support",
      "HR processes",
      "People strategy",
      "Team engagement",
      "Structure support",
    ],
    href: "/contact?pillar=governance",
    icon: "/servies/select.png",
  },
  {
    id: "advisory",
    badge: "CAPITAL & CONTROLS",
    title: "Finance, Accounting & CFO",
    description:
      "Institutional bookkeeping, executive MIS reporting, predictive budgeting, cash-flow visibility, and Virtual CFO advisory.",
    offerings: [
      "Bookkeeping",
      "MIS",
      "Budgeting",
      "Cash-flow visibility",
      "Virtual CFO support",
    ],
    href: "/contact?pillar=advisory",
    icon: "/servies/accounting.png",
  },
  {
    id: "compliance",
    badge: "RISK & GOVERNANCE",
    title: "Legal, Compliance & IPO Readiness",
    description:
      "Ironclad commercial contracts, statutory compliance, corporate governance, due diligence rooms, and capital-market preparedness.",
    offerings: [
      "Contracts",
      "Governance",
      "Regulatory compliance",
      "Due diligence coordination",
      "Capital-market readiness",
    ],
    href: "/contact?pillar=compliance",
    icon: "/servies/regulatory-compliance.png",
  },
  {
    id: "technology",
    badge: "DIGITAL & INTELLIGENCE",
    title: "Technology, IT, AI & Cyber Security",
    description:
      "Modern web & app platforms, automated business workflows, custom AI integrations, IT infrastructure, and robust cybersecurity.",
    offerings: [
      "Web/app solutions",
      "Automation",
      "AI enablement",
      "IT systems",
      "Cyber protection",
    ],
    href: "/contact?pillar=technology",
    icon: "/servies/technology.png",
  },
];

export const metadata = {
  title: "Services | DNPAS Techno",
  description:
    "Integrated Service Architecture by DNPAS Techno — connecting growth, controls, finance, technology, and media.",
};

export default function ServicesPage() {
  return (
    <>
      <section
        className="relative w-full pt-24 pb-14 bg-white overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back to Home */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b101d]/75 hover:text-[#0077ff] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Header Block */}
          <div className="text-center max-w-5xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#0077ff] shadow-sm">
              <Sparkles className="w-4 h-4 text-[#33ffd1]" />
              Full-Spectrum Capability
            </span>

            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-extrabold tracking-tight leading-[1.12] text-[#0b101d]">
              Integrated Service{" "}
              <span
                className="bg-clip-text text-transparent sm:whitespace-nowrap"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              >
                Architecture
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75">
              A single execution model connecting growth, controls, finance,
              technology and media.
            </p>
          </div>

          {/* 6 Service Pillars Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                id={pillar.id}
                className="group relative scroll-mt-28 rounded-md bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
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
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-12 h-12 shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                        WebkitMaskImage: `url(${pillar.icon})`,
                        maskImage: `url(${pillar.icon})`,
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />

                    <span
                      className="inline-flex items-center justify-center shrink-0 max-w-[75%] px-3 py-3 rounded-md text-[10px] font-semibold uppercase  text-white leading-tight text-right shadow-[0_4px_14px_rgba(0,119,255,0.35)] transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                      }}
                    >
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h2 className="mt-6 text-xl sm:text-2xl font-semibold tracking-tight text-[#0b101d] group-hover:text-white transition-colors duration-300 leading-snug">
                    {pillar.title}
                  </h2>

                  <p className="mt-3 text-sm text-[#0b101d]/75 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Core Service Offerings — tick LEFT */}
                  <div className="mt-7 pt-5 border-t border-[#0b101d]/10 group-hover:border-white/20 transition-colors duration-300">
                    <p className="text-[12px] font-semibold  text-[#0077ff] group-hover:text-[#33ffd1] transition-colors duration-300">
                      Core Service Offerings
                    </p>

                    <ul className="mt-3.5 space-y-2">
                      {pillar.offerings.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#0b101d]/85 group-hover:text-white/90 transition-colors duration-300"
                        >
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0077ff] group-hover:text-[#33ffd1] transition-colors duration-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="relative z-10 mt-0 pt-5  group-hover:border-white/20 transition-colors duration-300">
                  <Link
                    href={pillar.href}
                    className="flex items-center justify-between text-sm font-semibold text-[#0b101d] group-hover:text-white transition-colors duration-300"
                  >
                    <span>Explore Services</span>
                    <span className="w-9 h-9 rounded-md bg-[#0b101d] group-hover:bg-white/20 border border-[#0b101d]/10 group-hover:border-white/30 text-[#0b101d] group-hover:text-white flex items-center justify-center transition duration-200">
                      <ArrowRight className="w-4 h-4 transition-transform text-white  duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OutcomeDifferenceSection />
    </>
  );
}