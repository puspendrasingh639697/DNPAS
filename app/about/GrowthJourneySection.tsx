import { Award, Rocket, Sparkles, Users } from "lucide-react";

const MILESTONES = [
  {
    yearPrefix: "201",
    yearHighlight: "9",
    title: "Agency Inception",
    description:
      "Founded with a vision to redefine digital branding and help startups create powerful online identities.",
    Icon: Rocket,
    accent: "terracotta" as const,
  },
  {
    yearPrefix: "202",
    yearHighlight: "1",
    title: "4K Studio & Podcast Expansion",
    description:
      "Launched our state-of-the-art podcast and video production hub, partnering with top tech founders.",
    Icon: Award,
    accent: "teal" as const,
  },
  {
    yearPrefix: "202",
    yearHighlight: "3",
    title: "AI Data & Viral Campaigns",
    description:
      "Integrated AI-driven audience analytics to deliver 350%+ higher ROI on digital marketing campaigns.",
    Icon: Sparkles,
    accent: "terracotta" as const,
  },
  {
    yearPrefix: "2025",
    yearHighlight: "+",
    title: "Global Enterprise Scale",
    description:
      "Servicing 500+ global brands across 18 countries with full-service creative & digital execution.",
    Icon: Users,
    accent: "teal" as const,
  },
];

export default function GrowthJourneySection() {
  return (
    <section
      id="growth-journey"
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
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Our Growth <span className="text-[#C85A32]">Journey</span>
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#2B3E4A]/75">
            Key milestones in the evolution of DNPAS Techno.
          </p>
        </div>

        {/* 4 Milestone Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((item) => {
            const Icon = item.Icon;
            const isTerracotta = item.accent === "terracotta";

            return (
              <article
                key={item.title}
                className="rounded-3xl bg-white border border-[#2B3E4A]/12 hover:border-[#417D7A] p-7 sm:p-8 shadow-[0_12px_36px_rgba(43,62,74,0.08)] hover:shadow-[0_20px_48px_rgba(65,125,122,0.18)] transition duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Year + Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-3xl sm:text-4xl font-black tracking-tight text-[#417D7A]">
                      {item.yearPrefix}
                      <span className="text-[#C85A32]">
                        {item.yearHighlight}
                      </span>
                    </p>

                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        isTerracotta
                          ? "bg-[#C85A32]/10 border-[#C85A32]/25 text-[#C85A32]"
                          : "bg-[#417D7A]/10 border-[#417D7A]/25 text-[#417D7A]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title + Description */}
                  <h3 className="mt-7 text-lg sm:text-xl font-extrabold text-[#2B3E4A] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#2B3E4A]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}