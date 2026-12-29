import { Handshake, Lightbulb, Target, Zap } from "lucide-react";

const PRINCIPLES = [
  {
    title: "Relentless Innovation",
    description:
      "We stay ahead of algorithmic shifts and technological frontiers, integrating AI and modern media strategies.",
    Icon: Lightbulb,
    accent: "teal" as const,
    highlighted: false,
  },
  {
    title: "Uncompromising Quality",
    description:
      "Pixel-perfect UI/UX design, studio-grade video production, and robust architecture are non-negotiable.",
    Icon: Target,
    accent: "terracotta" as const,
    highlighted: true,
  },
  {
    title: "Transparent Partnership",
    description:
      "Radical clarity, straightforward metrics, and collaborative trust built into every phase of client growth.",
    Icon: Handshake,
    accent: "teal" as const,
    highlighted: false,
  },
  {
    title: "High-Velocity Execution",
    description:
      "Accelerating go-to-market speed without ever sacrificing craft, statutory compliance, or performance.",
    Icon: Zap,
    accent: "terracotta" as const,
    highlighted: false,
  },
];

export default function CorePrinciplesSection() {
  return (
    <section
      id="core-principles"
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
            Core Principles
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            What Drives Everything{" "}
            <span className="text-[#C85A32]">We Build</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
            The fundamental standards behind our creative output and business
            relationships.
          </p>
        </div>

        {/* 4 Principle Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((item) => {
            const Icon = item.Icon;
            const isTerracotta = item.accent === "terracotta";

            return (
              <article
                key={item.title}
                className={`rounded-3xl bg-white p-7 sm:p-8 flex flex-col justify-between transition duration-300 ${
                  item.highlighted
                    ? "border-2 border-[#417D7A] shadow-[0_18px_46px_rgba(65,125,122,0.2)] lg:-translate-y-1"
                    : "border border-[#2B3E4A]/12 hover:border-[#417D7A]/60 shadow-[0_12px_36px_rgba(43,62,74,0.08)] hover:shadow-[0_18px_44px_rgba(65,125,122,0.16)]"
                }`}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${
                      isTerracotta
                        ? "bg-[#C85A32]/10 border-[#C85A32]/25 text-[#C85A32]"
                        : "bg-[#417D7A]/10 border-[#417D7A]/25 text-[#417D7A]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold tracking-tight text-[#2B3E4A] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-sm text-[#2B3E4A]/78 leading-relaxed">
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