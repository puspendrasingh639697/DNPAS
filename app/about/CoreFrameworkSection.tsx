import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const PILLARS = [
  {
    eyebrow: "WHAT WE DO",
    title: "Integrated Execution Model",
    description:
      "We integrate marketing, media, events, compliance, finance, HR, technology, cyber security and IPO-readiness support into one practical execution model.",
    icon: "/about/about.png",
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
    icon: "/about/freelance.png",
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
    icon: "/about/serve.png",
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
      className={`relative w-full py-10 lg:py-12 bg-white overflow-hidden ${poppins.variable} font-[var(--font-poppins)]`}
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
            Core Framework
          </span>

          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            One Unified,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Accountable Model
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            How we unite strategy, cross-disciplinary execution, and specialized
            expertise to drive measurable outcomes.
          </p>
        </div>

        {/* 3 Cards Grid — borderless, with strong shadow + gradient hover */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PILLARS.map((card) => (
            <article
              key={card.title}
              className="group relative rounded-md bg-white p-7 sm:p-9 flex flex-col justify-between shadow-[0_14px_40px_rgba(11,16,29,0.12),0_4px_12px_rgba(11,16,29,0.06)] hover:shadow-[0_26px_60px_rgba(0,119,255,0.28),0_8px_20px_rgba(0,210,255,0.18)] hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  {/* Eyebrow + Gradient Icon */}
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0077ff] group-hover:text-white transition-colors duration-300">
                      {card.eyebrow}
                    </span>

                    <div
                      className="w-12 h-12 shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                        WebkitMaskImage: `url(${card.icon})`,
                        maskImage: `url(${card.icon})`,
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />
                  </div>

                  {/* Title & Copy */}
                  <h3 className="mt-6 text-xl sm:text-2xl font-extrabold tracking-tight text-[#0b101d] group-hover:text-white transition-colors duration-300 leading-snug">
                    {card.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] text-[#0b101d]/75 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Tags / Pills */}
                <div className="mt-8 pt-5 border-t border-[#0b101d]/10 group-hover:border-white/20 transition-colors duration-300 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-xl bg-[#f8f9fb] border border-[#0b101d]/10 px-3 py-1.5 text-xs font-semibold text-[#0b101d] group-hover:bg-white/15 group-hover:border-white/25 group-hover:text-white transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}