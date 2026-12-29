import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Cpu,
  Megaphone,
  Scale,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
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
    Icon: Megaphone,
    accent: "terracotta" as const,
    highlighted: false,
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
    Icon: Video,
    accent: "teal" as const,
    highlighted: true,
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
    Icon: Users,
    accent: "teal" as const,
    highlighted: false,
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
    Icon: BarChart3,
    accent: "terracotta" as const,
    highlighted: false,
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
    Icon: Scale,
    accent: "terracotta" as const,
    highlighted: false,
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
    Icon: Cpu,
    accent: "teal" as const,
    highlighted: false,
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
      className="relative w-full py-12 lg:py-20 min-h-[calc(100vh-80px)] overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B3E4A]/80 hover:text-[#417D7A] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header Block */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#417D7A] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            Full-Spectrum Capability
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Integrated Service{" "}
            <span className="text-[#C85A32]">Architecture</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80">
            A single execution model connecting growth, controls, finance,
            technology and media.
          </p>
        </div>

        {/* 6 Service Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon = pillar.Icon;
            const isTerracotta = pillar.accent === "terracotta";

            return (
              <article
                key={pillar.id}
                id={pillar.id}
                className={`scroll-mt-28 rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition duration-300 ${
                  pillar.highlighted
                    ? "border-2 border-[#417D7A] shadow-[0_20px_50px_rgba(65,125,122,0.2)]"
                    : "border border-[#2B3E4A]/12 hover:border-[#417D7A] shadow-[0_12px_36px_rgba(43,62,74,0.08)] hover:shadow-[0_20px_48px_rgba(65,125,122,0.16)]"
                }`}
              >
                <div>
                  {/* Top Row: Icon + Category Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                        isTerracotta
                          ? "bg-[#C85A32]/10 border-[#C85A32]/25 text-[#C85A32]"
                          : "bg-[#417D7A]/10 border-[#417D7A]/25 text-[#417D7A]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#2B3E4A]/12 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]/75">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h2 className="mt-6 text-xl sm:text-2xl font-extrabold tracking-tight text-[#2B3E4A] leading-snug">
                    {pillar.title}
                  </h2>

                  <p className="mt-3 text-sm text-[#2B3E4A]/78 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Core Service Offerings */}
                  <div className="mt-7 pt-5 border-t border-[#2B3E4A]/10">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2B3E4A]/55">
                      Core Service Offerings
                    </p>

                    <ul className="mt-3.5 space-y-2">
                      {pillar.offerings.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#2B3E4A]/85"
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                              isTerracotta ? "bg-[#C85A32]" : "bg-[#417D7A]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="mt-8 pt-5 border-t border-[#2B3E4A]/10">
                  <Link
                    href={pillar.href}
                    className="group flex items-center justify-between text-sm font-extrabold text-[#2B3E4A] hover:text-[#417D7A] transition"
                  >
                    <span>Explore Services</span>
                    <span className="w-9 h-9 rounded-xl bg-[#FAF8F5] group-hover:bg-[#417D7A] border border-[#2B3E4A]/12 group-hover:border-[#417D7A] text-[#2B3E4A] group-hover:text-white flex items-center justify-center transition duration-200">
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <OutcomeDifferenceSection/>
   
   
   </>
  );
}