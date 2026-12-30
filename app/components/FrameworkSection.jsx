"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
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
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stepper Tabs — gradient bg on all tabs, click only */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {PHASES.map((phase, index) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
              className="group rounded-md border border-[#0077ff]/30 p-4 text-center transition duration-300 flex flex-col items-center text-white shadow-[0_8px_20px_rgba(0,119,255,0.25)]"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src={phase.icon}
                  alt={phase.label}
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>

              <span className="mt-2.5 text-[10px] font-bold tracking-widest uppercase text-white/90">
                Phase {phase.id}
              </span>
              <span className="mt-0.5 text-xs font-extrabold text-white">
                {phase.label}
              </span>
            </button>
          ))}
        </div>

        {/* Active Phase Card */}
        <div className="mt-8 relative  p-7 sm:p-10 lg:p-12 overflow-hidden">
          {/* Watermark Phase Number */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-2 top-4 text-7xl sm:text-9xl font-black text-[#0b101d]/[0.05]"
          >
            #{current.id}
          </span>

          <div className="relative max-w-4xl">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md bg-[#0077ff]/10 px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase text-[#0077ff]">
                {current.timeline}
              </span>
              <span className="inline-flex items-center rounded-md bg-[#0b101d]/5 px-3.5 py-1 text-[11px] font-bold text-[#0b101d]">
                {current.badge}
              </span>
            </div>

            {/* Title + Icon */}
            <div className="mt-6 flex items-center gap-3.5">
              <div className="w-11 h-11 flex items-center justify-center shrink-0">
                <img
                  src={current.icon}
                  alt={current.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0b101d]">
                {current.title}
              </h2>
            </div>

            <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
              {current.description}
            </p>

            {/* Deliverables */}
            <div className="mt-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0077ff]">
                Core Deliverables &amp; Milestones
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {current.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-md border border-[#0b101d]/10 bg-[#f8f9fb] px-4 py-3 text-sm font-semibold text-[#0b101d]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0077ff] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation Buttons — properly aligned */}
          <div className="mt-10 pt-6  flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#0b101d]/15 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0b101d] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,119,255,0.35)] transition"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              <span>Next Phase</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}