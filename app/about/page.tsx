import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import CoreFrameworkSection from "./CoreFrameworkSection";
import GrowthJourneySection from "./GrowthJourneySection";
import VisionPhilosophySection from "./VisionPhilosophySection";
import CorePrinciplesSection from "./CorePrinciplesSection";
import EnterpriseCtaSection from "./EnterpriseCtaSection";

const STATS = [
  {
    value: "500+",
    label: "Global Brands",
    subtext: "Trust our execution",
    icon: "/about/average-selling-price.png",
  },
  {
    value: "18+",
    label: "Countries",
    subtext: "Worldwide client base",
    icon: "/about/country.png",
  },
  {
    value: "350%+",
    label: "Average ROI",
    subtext: "On digital campaigns",
    icon: "/about/expansion.png",
  },
  {
    value: "99%",
    label: "Retention Rate",
    subtext: "Long-term partnerships",
    icon: "/about/review.png",
  },
];

export const metadata = {
  title: "About Us | DNPAS Techno",
  description:
    "DNPAS Techno is an integrated business advisory, brand storytelling, and technology agency helping startups and enterprises scale.",
};

export default function AboutPage() {
  return (
    <>
      <section
        className="relative w-full pt-28 pb-14 bg-white"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back to Home */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b101d]/75 hover:text-[#0077ff] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Hero Heading */}
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.2em] uppercase text-[#0077ff] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
              About DNPAS Techno
            </span>

            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
              Architecting Digital Excellence{" "}
              <span className="block sm:inline">&amp; </span>
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              >
                Scalable Business Growth
              </span>
            </h1>

            <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
              DNPAS Techno is an integrated business advisory, brand
              storytelling, and technology agency. We partner with ambitious
              startups and global enterprises to craft transformative digital
              experiences that perform flawlessly.
            </p>
          </div>

          {/* 4 Stats Cards with Gradient-Colored Big Icons */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className=" hover:border-[#0077ff]/50 p-7 text-center hover:shadow-[0_18px_42px_rgba(0,119,255,0.18)] transition duration-300 flex flex-col items-center"
              >
                {/* Gradient-colored icon using CSS mask (no bg box) */}
                <div
                  className="w-16 h-16 mb-4 transition-transform duration-300 hover:scale-105"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                    WebkitMaskImage: `url(${stat.icon})`,
                    maskImage: `url(${stat.icon})`,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />

                <p
                  className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                  }}
                >
                  {stat.value}
                </p>
                <h2 className="mt-2.5 text-sm sm:text-base font-extrabold text-[#0b101d]">
                  {stat.label}
                </h2>
                <p className="mt-1 text-xs text-[#0b101d]/60">
                  {stat.subtext}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-md text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_32px_rgba(0,210,255,0.55)] transition duration-300"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/#framework"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-white border border-[#0b101d]/15 hover:border-[#0077ff] text-[#0b101d] hover:text-[#0077ff] text-sm sm:text-base font-semibold shadow-sm transition duration-300"
            >
              <span>Explore Our Framework</span>
            </Link>
          </div>
        </div>
      </section>

      <CoreFrameworkSection />
      <GrowthJourneySection />
      <VisionPhilosophySection />
      <CorePrinciplesSection />
      <EnterpriseCtaSection />
    </>
  );
}