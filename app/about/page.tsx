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
  },
  {
    value: "18+",
    label: "Countries",
    subtext: "Worldwide client base",
  },
  {
    value: "350%+",
    label: "Average ROI",
    subtext: "On digital campaigns",
  },
  {
    value: "99%",
    label: "Retention Rate",
    subtext: "Long-term partnerships",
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
      className="relative w-full py-12 lg:py-20 min-h-[calc(100vh-80px)] overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Home Link */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B3E4A]/80 hover:text-[#417D7A] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Heading Block */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.2em] uppercase text-[#417D7A] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            About DNPAS Techno
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Architecting Digital Excellence{" "}
            <span className="block sm:inline">&amp; </span>
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #417D7A, #2B3E4A, #C85A32)",
              }}
            >
              Scalable Business Growth
            </span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
            DNPAS Techno is an integrated business advisory, brand storytelling,
            and technology agency. We partner with ambitious startups and global
            enterprises to craft transformative digital experiences that perform
            flawlessly.
          </p>
        </div>

        {/* 4 Stats Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-white border border-[#2B3E4A]/12 hover:border-[#417D7A] p-7 text-center shadow-[0_12px_34px_rgba(43,62,74,0.08)] hover:shadow-[0_18px_42px_rgba(65,125,122,0.18)] transition duration-300"
            >
              <p
                className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #417D7A, #C85A32)",
                }}
              >
                {stat.value}
              </p>
              <h2 className="mt-2.5 text-sm sm:text-base font-extrabold text-[#2B3E4A]">
                {stat.label}
              </h2>
              <p className="mt-1 text-xs text-[#2B3E4A]/65">{stat.subtext}</p>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#C85A32] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(200,90,50,0.28)] hover:shadow-[0_14px_32px_rgba(65,125,122,0.3)] transition duration-300"
          >
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/#framework"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white border border-[#2B3E4A]/15 hover:border-[#417D7A] text-[#2B3E4A] hover:text-[#417D7A] text-sm sm:text-base font-semibold shadow-sm transition duration-300"
          >
            <span>Explore Our Framework</span>
          </Link>
        </div>
      </div>
    </section>

    <CoreFrameworkSection />
    <GrowthJourneySection/>
    <VisionPhilosophySection/>
    <CorePrinciplesSection/>
    <EnterpriseCtaSection/>
   
   
   </>
  );
}