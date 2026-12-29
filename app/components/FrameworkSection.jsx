"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";

const PHASES = [
  {
    id: "01",
    label: "Discover",
    title: "Discover & Audit",
    timeline: "PHASE 01 • WEEK 1",
    badge: "Deep Market Intelligence",
    description:
      "We conduct a comprehensive audit of your business model, customer touchpoints, competitive landscape, and growth bottlenecks.",
    icon: "/icons/research.png",
    deliverables: [
      "Competitive Landscape Audit",
      "Customer Persona Profiling",
      "Growth Bottleneck Identification",
      "Brand Positioning Assessment",
    ],
  },
  {
    id: "02",
    label: "Architect",
    title: "Architect & Strategize",
    timeline: "PHASE 02 • WEEK 2",
    badge: "Precision Masterplan",
    description:
      "Formulating a tailored digital roadmap, channel strategy, content architecture, and unit economics blueprint for rapid expansion.",
    icon: "/icons/blueprint.png",
    deliverables: [
      "Full-Funnel Growth Strategy",
      "Omnichannel Content Plan",
      "Tech Stack Specification",
      "KPI & ROI Target Architecture",
    ],
  },
  {
    id: "03",
    label: "Build",
    title: "Build & Engineer",
    timeline: "PHASE 03 • WEEKS 3 - 4",
    badge: "High-Impact Execution",
    description:
      "Engineering high-converting digital platforms, iconic brand identity systems, automated sales funnels, and cinematic media assets.",
    icon: "/icons/technology.png",
    deliverables: [
      "Custom Web Architecture",
      "Iconic Visual Identity",
      "Conversion-First UI/UX",
      "Automated Lead Funnels",
    ],
  },
  {
    id: "04",
    label: "Structure",
    title: "Structure & Operate",
    timeline: "PHASE 04 • WEEK 5",
    badge: "Operational Excellence",
    description:
      "Ensuring total compliance, financial clarity, operational workflows, and team alignment so your infrastructure handles scale effortlessly.",
    icon: "/icons/refresh-settings.png",
    deliverables: [
      "Operational Workflows",
      "Compliance & Advisory Check",
      "CRM & ERP System Integration",
      "Team Standard Operating Procedures",
    ],
  },
  {
    id: "05",
    label: "Launch",
    title: "Launch & Promote",
    timeline: "PHASE 05 • WEEKS 6 - 7",
    badge: "Omnichannel Domination",
    description:
      "Deploying multi-channel marketing campaigns, viral content series, influencer activations, and targeted media placement.",
    icon: "/icons/new-product.png",
    deliverables: [
      "Performance Ad Campaigns",
      "Podcast & Video Production",
      "Viral Social Amplification",
      "PR & Community Launch",
    ],
  },
  {
    id: "06",
    label: "Analyze",
    title: "Analyze & Optimize",
    timeline: "PHASE 06 • ONGOING",
    badge: "Data-Driven Refinement",
    description:
      "Continuous real-time tracking, conversion rate optimization (CRO), heatmapping, and A/B testing to maximize customer acquisition.",
    icon: "/icons/analyzing.png",
    deliverables: [
      "Real-Time Analytics Dashboard",
      "Conversion Rate Optimization",
      "Cost-Per-Acquisition Reduction",
      "Funnel A/B Split Testing",
    ],
  },
  {
    id: "07",
    label: "Scale",
    title: "Scale & Accelerate",
    timeline: "PHASE 07 • EXPONENTIAL",
    badge: "Sustainable Dominance",
    description:
      "Scaling budget efficiently into proven high-ROI channels, introducing new product lines, and securing long-term market leadership.",
    icon: "/icons/economies-of-scale.png",
    deliverables: [
      "Channel Budget Scaling",
      "Market Expansion Strategy",
      "Customer Retention Automation",
      "Brand Equity Compounding",
    ],
  },
];

export default function FrameworkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PHASES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : PHASES.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < PHASES.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      id="framework"
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stepper Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PHASES.map((phase, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`group rounded-2xl border p-4 text-center transition duration-300 flex flex-col items-center ${
                  isActive
                    ? "bg-[#417D7A] border-[#417D7A] text-white shadow-[0_14px_30px_rgba(65,125,122,0.28)] -translate-y-0.5"
                    : "bg-white border-[#2B3E4A]/12 text-[#2B3E4A] hover:border-[#417D7A]/60"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center p-2 transition ${
                    isActive ? "bg-white/15" : "bg-[#FAF8F5]"
                  }`}
                >
                  <img
                    src={phase.icon}
                    alt={phase.label}
                    className={`w-full h-full object-contain transition ${
                      isActive ? "brightness-0 invert" : ""
                    }`}
                  />
                </div>
                <span
                  className={`mt-2.5 text-[10px] font-bold tracking-widest uppercase ${
                    isActive ? "text-[#EBE6DC]" : "text-[#C85A32]"
                  }`}
                >
                  Phase {phase.id}
                </span>
                <span className="mt-0.5 text-xs font-extrabold">
                  {phase.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Card */}
        <div className="mt-8 relative rounded-3xl bg-white border border-[#2B3E4A]/12 p-7 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(43,62,74,0.12)] overflow-hidden">
          {/* Watermark Phase Number */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-2 top-4 text-7xl sm:text-9xl font-black text-[#2B3E4A]/[0.06]"
          >
            #{current.id}
          </span>

          <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            {/* Left Content */}
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#417D7A]/12 px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase text-[#417D7A]">
                  {current.timeline}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#EBE6DC] px-3.5 py-1 text-[11px] font-bold text-[#2B3E4A]">
                  {current.badge}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#C85A32]/12 border border-[#C85A32]/25 p-2.5 flex items-center justify-center shrink-0">
                  <img
                    src={current.icon}
                    alt={current.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]">
                  {current.title}
                </h2>
              </div>

              <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
                {current.description}
              </p>

              {/* Deliverables */}
              <div className="mt-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
                  Core Deliverables &amp; Milestones
                </p>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {current.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-2xl border border-[#2B3E4A]/12 bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#2B3E4A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Controls & DNPAS Techno Contact */}
            <div className="flex flex-col justify-between gap-6 lg:w-72 shrink-0">
              <div className="rounded-2xl border border-[#2B3E4A]/12 bg-[#FAF8F5] p-5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#C85A32]">
                  DNPAS Techno Framework
                </p>
                <p className="text-sm font-bold text-[#2B3E4A]">
                  Step {activeIndex + 1} of {PHASES.length}
                </p>
                <p className="text-xs text-[#2B3E4A]/70">
                  Teamwork &amp; execution backed by dedicated advisors.
                </p>
                <Link
                  href="/contact-us"
                  className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-[#417D7A] hover:text-[#C85A32] transition"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Contact DNPAS Techno</span>
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#2B3E4A]/15 bg-white px-4 py-3 text-xs sm:text-sm font-bold text-[#2B3E4A] hover:border-[#417D7A] hover:text-[#417D7A] transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C85A32] hover:bg-[#417D7A] px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_8px_20px_rgba(200,90,50,0.25)] transition"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}