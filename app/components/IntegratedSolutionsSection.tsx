import Link from "next/link";
import { ArrowRight } from "lucide-react";

const solutions = [
  {
    title: "Business Governance",
    tagline: "Structure. Compliance. Confidence.",
    description:
      "Support your business with the right structure, regulatory compliance, and ongoing governance solutions to build a strong foundation for sustainable growth.",
    icon: "/icons/loyalty-program.png",
  },
  {
    title: "Digital Marketing",
    tagline: "Growth. Engage. Visibility.",
    description:
      "Build a stronger digital presence with strategic marketing that connects your brand with the right audience and turns attention into meaningful business opportunities.",
    icon: "/icons/channel.png",
  },
  {
    title: "Podcast Production",
    tagline: "Your Expertise. Your Story. Your Influence.",
    description:
      "Turn industry knowledge, leadership experiences, and powerful conversations into high-quality podcast episodes and engaging content that strengthens your personal or business brand.",
    icon: "/icons/podcast.png",
  },
  {
    title: "Brand & Identity",
    tagline: "Clarity. Recall. Authority.",
    description:
      "Craft cohesive brand systems, messaging, and visual identities that differentiate your company in competitive markets and earn immediate trust.",
    icon: "/icons/team.png",
  },
  {
    title: "Technology Solutions",
    tagline: "Scalable. Fast. Connected.",
    description:
      "Architect modern web platforms, APIs, and automation workflows engineered for speed, reliability, and long-term operational scale.",
    icon: "/icons/tech-solutions.png",
  },
  {
    title: "Business Advisory",
    tagline: "Strategy. Execution. Accountability.",
    description:
      "Partner with multidisciplinary advisors to align unit economics, market expansion, and quarterly execution under one clear roadmap.",
    icon: "/icons/consultation.png",
  },
];

export default function IntegratedSolutionsSection() {
  return (
    <section
      id="services"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            Integrated Solutions{" "}
            <span
              className="block mt-1 pb-1 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              From Setup to Scale
            </span>
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            Branding, Technology, Digital Growth, Compliance, and Business
            advisory—delivered through one collaborative team.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-sm bg-white border border-[#0b101d]/10 p-7 sm:p-8 shadow-[0_10px_30px_rgba(11,16,29,0.08)] hover:shadow-[0_18px_45px_rgba(0,119,255,0.28)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Icon — no bg box */}
                <div className="w-14 h-14 flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300"
                  />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#0b101d] group-hover:text-white transition-colors duration-300 tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-[#0077ff] group-hover:text-[#d9ff6b] transition-colors duration-300">
                  {item.tagline}
                </p>

                <p className="mt-4 text-sm sm:text-[15px] text-[#0b101d]/75 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-sm text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_12px_34px_rgba(0,210,255,0.55)] hover:-translate-y-0.5 transition duration-300"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            <span>Explore Complete Service Architecture</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}