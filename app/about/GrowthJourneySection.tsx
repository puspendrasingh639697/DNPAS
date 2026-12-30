const MILESTONES = [
  {
    yearPrefix: "201",
    yearHighlight: "9",
    title: "Agency Inception",
    description:
      "Founded with a vision to redefine digital branding and help startups create powerful online identities.",
    icon: "/about/corporate-governance.png",
  },
  {
    yearPrefix: "202",
    yearHighlight: "1",
    title: "4K Studio & Podcast Expansion",
    description:
      "Launched our state-of-the-art podcast and video production hub, partnering with top tech founders.",
    icon: "/about/marketing.png",
  },
  {
    yearPrefix: "202",
    yearHighlight: "3",
    title: "AI Data & Viral Campaigns",
    description:
      "Integrated AI-driven audience analytics to deliver 350%+ higher ROI on digital marketing campaigns.",
    icon: "/about/search.png",
  },
  {
    yearPrefix: "2025",
    yearHighlight: "+",
    title: "Global Enterprise Scale",
    description:
      "Servicing 500+ global brands across 18 countries with full-service creative & digital execution.",
    icon: "/about/serve.png",
  },
];

export default function GrowthJourneySection() {
  return (
    <section
      id="growth-journey"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            Our Growth{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Journey
            </span>
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#0b101d]/75">
            Key milestones in the evolution of DNPAS Techno.
          </p>
        </div>

        {/* 4 Milestone Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MILESTONES.map((item) => (
            <article
              key={item.title}
              className="group relative rounded-md bg-white p-7 sm:p-8 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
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
                {/* Year + Gradient Icon (no emoji/lucide) */}
                <div className="flex items-center justify-between gap-3">
                  <p
                    className="text-3xl sm:text-4xl font-black tracking-tight bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                    }}
                  >
                    {item.yearPrefix}
                    <span>{item.yearHighlight}</span>
                  </p>

                  {/* Icon with gradient fill via CSS mask */}
                  <div
                    className="w-12 h-12 shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                      WebkitMaskImage: `url(${item.icon})`,
                      maskImage: `url(${item.icon})`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                </div>

                {/* Title + Description */}
                <h3 className="mt-6 text-lg sm:text-xl font-semibold text-[#0b101d] group-hover:text-white transition-colors duration-300 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-[#0b101d]/75 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}