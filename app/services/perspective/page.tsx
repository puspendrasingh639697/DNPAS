"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { BookOpen, Layers, Sparkles } from "lucide-react";
import PerspectiveSpotlightSection from "@/app/components/PerspectiveSpotlightSection";
import PerspectiveCardsGrid from "@/app/components/PerspectiveCardsGrid";
import PerspectiveAdvisoryCta from "@/app/components/PerspectiveAdvisoryCta";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
});

type Lane = "all" | "articles-insights" | "guides-resources";

export default function PerspectivePage() {
  const [lane, setLane] = useState<Lane>("all");

  return (
    <main
      className={`min-h-screen bg-white text-[#0b101d] ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* Hero + Lane Tabs */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#0b101d]/65 mb-6"
        >
          <Link href="/" className="hover:text-[#0077ff] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0b101d]">
            DNPAS Techno Perspective
          </span>
        </nav>

        <span className="inline-flex items-center mt-6 gap-2 px-3 py-1 rounded-md bg-[#0077ff]/10 border border-[#0077ff]/30 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077ff]">
          <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
          DNPAS PERSPECTIVE
        </span>

        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.06] text-[#0b101d]">
          Where Strategy Meets{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Execution
          </span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75 max-w-2xl leading-relaxed">
          Explore thought leadership, proprietary benchmarks, step-by-step
          rebranding playbooks, and governance frameworks authored by DNPAS
          Techno practitioners.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#0b101d]/10">
          <button
            type="button"
            onClick={() => setLane("all")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
              lane === "all"
                ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_6px_18px_rgba(0,119,255,0.35)]"
                : "bg-[#f8f9fb] text-[#0b101d] border-[#0b101d]/10 hover:border-[#0077ff]/50 hover:text-[#0077ff]"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Perspectives (16)</span>
          </button>

          <button
            type="button"
            onClick={() => setLane("articles-insights")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
              lane === "articles-insights"
                ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_6px_18px_rgba(0,119,255,0.35)]"
                : "bg-[#f8f9fb] text-[#0b101d] border-[#0b101d]/10 hover:border-[#0077ff]/50 hover:text-[#0077ff]"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Articles &amp; Insights (8)</span>
          </button>

          <button
            type="button"
            onClick={() => setLane("guides-resources")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer ${
              lane === "guides-resources"
                ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_6px_18px_rgba(0,119,255,0.35)]"
                : "bg-[#f8f9fb] text-[#0b101d] border-[#0b101d]/10 hover:border-[#0077ff]/50 hover:text-[#0077ff]"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Guides &amp; Resources (8)</span>
          </button>
        </div>
      </section>

      <PerspectiveSpotlightSection />
      <PerspectiveCardsGrid lane={lane} />
      <PerspectiveAdvisoryCta />
    </main>
  );
}