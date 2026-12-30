import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";

const HIGHLIGHTS = [
  "Unified Strategic Accountability",
  "High-Yield Performance Marketing",
  "Full-Scale 4K Podcast Hub",
  "Enterprise Tech & Custom Software",
  "Corporate Governance & Advisory",
  "Continuous Conversion Optimization",
];

const BLUEPRINT_STEPS = [
  {
    step: "01",
    title: "Strategic Foundation & Advisory",
    description:
      "Corporate structuring, compliance filings, and market viability roadmaps.",
  },
  {
    step: "02",
    title: "Creative Media & Viral Engine",
    description:
      "Podcast studio production, founder branding, and high-impact social narratives.",
  },
  {
    step: "03",
    title: "Scalable Digital Architecture",
    description:
      "Bespoke web applications, modern UI/UX design, and conversion-optimized funnels.",
  },
];

export default function VisionPhilosophySection() {
  return (
    <section
      id="vision-philosophy"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Vision & Philosophy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.2em] uppercase text-[#0077ff] shadow-sm">
              <Compass className="w-3.5 h-3.5 text-[#33ffd1]" />
              Our Vision &amp; Philosophy
            </span>

            <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
              Bridging Strategy, Creative &amp;{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              >
                Technology Under One Roof
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-[17px] text-[#0b101d]/75 leading-relaxed">
              Founded on the belief that true business acceleration requires
              complete alignment,{" "}
              <span className="font-bold text-[#0b101d]">DNPAS Techno</span>{" "}
              eliminates the chaos of juggling multiple isolated service
              vendors.
            </p>

            <p className="mt-4 text-base sm:text-[17px] text-[#0b101d]/75 leading-relaxed">
              From statutory incorporation and corporate compliance to
              high-production 4K podcasting and viral digital campaigns, we act
              as a unified, accountable growth partner committed to driving
              measurable enterprise value.
            </p>

            {/* 6 Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#0b101d]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0077ff] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Operating Blueprint Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#0b101d]/10 p-7 sm:p-9 shadow-[0_18px_48px_rgba(11,16,29,0.10)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0077ff]">
                    Operating Blueprint
                  </p>
                  <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0b101d]">
                    The DNPAS Techno Ecosystem
                  </h3>
                </div>

                {/* Custom icon with gradient fill (no bg box) */}
                <div
                  className="w-12 h-12 shrink-0 transition-transform duration-300 hover:scale-110"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                    WebkitMaskImage: "url(/icons/promotion.png)",
                    maskImage: "url(/icons/promotion.png)",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
              </div>

              <div className="mt-7 space-y-4">
                {BLUEPRINT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#f8f9fb] border border-[#0b101d]/10 hover:border-[#0077ff]/60 p-5 transition duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="text-sm font-black pt-0.5 shrink-0 bg-clip-text text-transparent"
                        style={{
                          backgroundImage:
                            "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                        }}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-[#0b101d]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#0b101d]/75 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="group mt-6 w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_32px_rgba(0,210,255,0.55)] transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Talk to Us &amp; Explore Service Architecture</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}