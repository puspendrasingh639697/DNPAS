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
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
        

          <h2 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Integrated Solutions{" "}
            <span
              className="block mt-1 pb-1 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #C85A32, #C85A32, #C85A32)",
              }}
            >
              From Setup to Scale
            </span>
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
            Branding, Technology, Digital Growth, Compliance, and Business
            advisory—delivered through one collaborative team.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item) => (
            <div
              key={item.title}
              className="group rounded-xl bg-white hover:bg-[#417D7A] border border-[#2B3E4A]/12 hover:border-[#417D7A] p-7 sm:p-8 shadow-[0_12px_35px_rgba(43,62,74,0.12)] hover:shadow-[0_22px_50px_rgba(65,125,122,0.32)] hover:-translate-y-1.5 transition duration-300 flex flex-col"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-transparent group-hover:bg-white/15 p-1 transition duration-300">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition duration-300"
                />
              </div>

              <h3 className="mt-6 text-xl font-extrabold text-[#2B3E4A] group-hover:text-white transition-colors duration-300 tracking-tight">
                {item.title}
              </h3>

              <p className="mt-1.5 text-sm font-semibold text-[#C85A32] group-hover:text-[#EBE6DC] transition-colors duration-300">
                {item.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] text-[#2B3E4A] group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-md bg-[#C85A32] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(200,90,50,0.28)] hover:shadow-[0_12px_30px_rgba(65,125,122,0.3)] transition duration-300"
          >
            <span>Explore Complete Service Architecture</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}