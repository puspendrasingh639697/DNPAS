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
      className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* Hero + Lane Tabs */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#2B3E4A]/70 mb-6"
        >
          <Link href="/" className="hover:text-[#417D7A] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#2B3E4A]">
            DNPAS Techno Perspective
          </span>
        </nav>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#FAF8F5] border border-[#2B3E4A]/20 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
          <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
          DNPAS PERSPECTIVE
        </span>

        <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.06] text-[#2B3E4A]">
          Where Strategy Meets{" "}
          <span className="text-[#417D7A]">Execution</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 max-w-2xl leading-relaxed">
          Explore thought leadership, proprietary benchmarks, step-by-step
          rebranding playbooks, and governance frameworks authored by DNPAS
          Techno practitioners.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#2B3E4A]/20">
          <button
            type="button"
            onClick={() => setLane("all")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-bold border transition-colors cursor-pointer ${
              lane === "all"
                ? "bg-[#2B3E4A] text-[#EBE6DC] border-[#2B3E4A]"
                : "bg-[#FAF8F5] text-[#2B3E4A] border-[#2B3E4A]/20 hover:border-[#2B3E4A]"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Perspectives (16)</span>
          </button>

          <button
            type="button"
            onClick={() => setLane("articles-insights")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-bold border transition-colors cursor-pointer ${
              lane === "articles-insights"
                ? "bg-[#417D7A] text-[#EBE6DC] border-[#2B3E4A]"
                : "bg-[#FAF8F5] text-[#2B3E4A] border-[#2B3E4A]/20 hover:border-[#417D7A]"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Articles &amp; Insights (8)</span>
          </button>

          <button
            type="button"
            onClick={() => setLane("guides-resources")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-sm font-bold border transition-colors cursor-pointer ${
              lane === "guides-resources"
                ? "bg-[#C85A32] text-[#EBE6DC] border-[#2B3E4A]"
                : "bg-[#FAF8F5] text-[#2B3E4A] border-[#2B3E4A]/20 hover:border-[#C85A32]"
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