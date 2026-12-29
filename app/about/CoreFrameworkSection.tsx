import { Building2, Layers, ShieldCheck } from "lucide-react";

const PILLARS = [
  {
    eyebrow: "WHAT WE DO",
    title: "Integrated Execution Model",
    description:
      "We integrate marketing, media, events, compliance, finance, HR, technology, cyber security and IPO-readiness support into one practical execution model.",
    Icon: Layers,
    accent: "teal" as const,
    highlighted: false,
    tags: [
      "Marketing & Media",
      "Events",
      "Compliance & Finance",
      "HR & Technology",
      "Cyber Security",
      "IPO-Readiness",
    ],
  },
  {
    eyebrow: "HOW WE WORK",
    title: "Founder-Led & Specialist-Backed",
    description:
      "Founder-led accountability with specialist-backed delivery through qualified professionals and PAN India associates.",
    Icon: ShieldCheck,
    accent: "terracotta" as const,
    highlighted: true,
    tags: [
      "Founder-Led Accountability",
      "Qualified Professionals",
      "PAN India Associates",
      "Direct Oversight",
    ],
  },
  {
    eyebrow: "WHO WE SERVE",
    title: "Diverse Business Ecosystem",
    description:
      "Corporates, MSMEs, startups, founders, political / public-facing organisations, institutions and growth-stage businesses.",
    Icon: Building2,
    accent: "teal" as const,
    highlighted: false,
    tags: [
      "Corporates & MSMEs",
      "Startups & Founders",
      "Political & Public Entities",
      "Institutions & Growth-Stage",
    ],
  },
];

export default function CoreFrameworkSection() {
  return (
    <section
      id="core-framework"
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#417D7A] shadow-sm">
            Core Framework
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            One Unified,{" "}
            <span className="text-[#C85A32]">Accountable Model</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
            How we unite strategy, cross-disciplinary execution, and specialized
            expertise to drive measurable outcomes.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PILLARS.map((card) => {
            const Icon = card.Icon;
            const isTeracotta = card.accent === "terracotta";

            return (
              <article
                key={card.title}
                className={`rounded-3xl bg-white p-7 sm:p-9 flex flex-col justify-between transition duration-300 ${
                  card.highlighted
                    ? "border-2 border-[#417D7A] shadow-[0_20px_50px_rgba(65,125,122,0.2)] lg:-translate-y-1.5"
                    : "border border-[#2B3E4A]/12 hover:border-[#417D7A]/60 shadow-[0_12px_36px_rgba(43,62,74,0.08)] hover:shadow-[0_18px_44px_rgba(65,125,122,0.14)]"
                }`}
              >
                <div>
                  {/* Eyebrow + Icon Box */}
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`text-[11px] font-extrabold uppercase tracking-[0.2em] ${
                        isTeracotta ? "text-[#C85A32]" : "text-[#417D7A]"
                      }`}
                    >
                      {card.eyebrow}
                    </span>

                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
                        isTeracotta
                          ? "bg-[#C85A32]/10 border-[#C85A32]/25 text-[#C85A32]"
                          : "bg-[#417D7A]/10 border-[#417D7A]/25 text-[#417D7A]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="mt-6 text-xl sm:text-2xl font-extrabold tracking-tight text-[#2B3E4A] leading-snug">
                    {card.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#2B3E4A]/78 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Tags / Pills */}
                <div className="mt-8 pt-5 border-t border-[#2B3E4A]/10 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-xl bg-[#FAF8F5] border border-[#2B3E4A]/12 px-3 py-1.5 text-xs font-semibold text-[#2B3E4A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}