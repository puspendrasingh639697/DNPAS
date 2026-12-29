import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, TrendingUp } from "lucide-react";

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
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Vision & Philosophy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.2em] uppercase text-[#C85A32] shadow-sm">
              <Compass className="w-3.5 h-3.5 text-[#417D7A]" />
              Our Vision &amp; Philosophy
            </span>

            <h2 className="mt-6 text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
              Bridging Strategy, Creative &amp;{" "}
              <span className="text-[#417D7A]">Technology</span>{" "}
              <span className="text-[#C85A32]">Under One Roof</span>
            </h2>

            <p className="mt-6 text-base sm:text-[17px] text-[#2B3E4A]/80 leading-relaxed">
              Founded on the belief that true business acceleration requires
              complete alignment,{" "}
              <span className="font-bold text-[#2B3E4A]">DNPAS Techno</span>{" "}
              eliminates the chaos of juggling multiple isolated service
              vendors.
            </p>

            <p className="mt-4 text-base sm:text-[17px] text-[#2B3E4A]/80 leading-relaxed">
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
                  className="flex items-center gap-2.5 text-sm font-semibold text-[#2B3E4A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Operating Blueprint Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#2B3E4A]/12 p-7 sm:p-9 shadow-[0_18px_48px_rgba(43,62,74,0.1)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
                    Operating Blueprint
                  </p>
                  <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#2B3E4A]">
                    The DNPAS Techno Ecosystem
                  </h3>
                </div>

                <div className="w-11 h-11 rounded-2xl bg-[#417D7A]/12 border border-[#417D7A]/25 text-[#417D7A] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-7 space-y-4">
                {BLUEPRINT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-[#FAF8F5] border border-[#2B3E4A]/12 hover:border-[#417D7A]/60 p-5 transition duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-sm font-black text-[#C85A32] pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-[#2B3E4A]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#2B3E4A]/75 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="group mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FAF8F5] hover:bg-[#417D7A] border border-[#2B3E4A]/15 hover:border-[#417D7A] px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.12em] text-[#2B3E4A] hover:text-white transition duration-300"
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