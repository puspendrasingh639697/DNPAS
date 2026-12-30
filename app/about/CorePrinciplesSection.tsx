const PRINCIPLES = [
  {
    title: "Relentless Innovation",
    description:
      "We stay ahead of algorithmic shifts and technological frontiers, integrating AI and modern media strategies.",
    icon: "/about/metaverse.png",
  },
  {
    title: "Uncompromising Quality",
    description:
      "Pixel-perfect UI/UX design, studio-grade video production, and robust architecture are non-negotiable.",
    icon: "/about/commitment.png",
  },
  {
    title: "Transparent Partnership",
    description:
      "Radical clarity, straightforward metrics, and collaborative trust built into every phase of client growth.",
    icon: "/icons/cooperation.png",
  },
  {
    title: "High-Velocity Execution",
    description:
      "Accelerating go-to-market speed without ever sacrificing craft, statutory compliance, or performance.",
    icon: "/about/performance.png",
  },
];

export default function CorePrinciplesSection() {
  return (
    <section
      id="core-principles"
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
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0077ff] shadow-sm">
            Core Principles
          </span>

          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            What Drives Everything{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              We Build
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            The fundamental standards behind our creative output and business
            relationships.
          </p>
        </div>

        {/* 4 Principle Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="group relative rounded-xl bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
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
                {/* Custom gradient icon (no bg box) */}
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

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#0b101d] group-hover:text-white transition-colors duration-300 leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3.5 text-sm text-[#0b101d]/75 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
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