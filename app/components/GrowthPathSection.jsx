"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Rocket, Sparkles, Target } from "lucide-react";

const CHALLENGE_OPTIONS = [
  "I need more quality traffic",
  "I need to turn visitors into sales",
  "I need an expert marketing team",
];

const STAGE_OPTIONS = [
  "Just starting out",
  "Ready to grow",
  "Already established",
];

const MODEL_OPTIONS = [
  "B2B & SaaS",
  "E-commerce & D2C",
  "Local & Service MSMEs",
];

export default function GrowthPathSection() {
  const [challenge, setChallenge] = useState(CHALLENGE_OPTIONS[0]);
  const [stage, setStage] = useState(STAGE_OPTIONS[1]);
  const [model, setModel] = useState(MODEL_OPTIONS[2]);

  const queryString = new URLSearchParams({
    challenge,
    stage,
    model,
  }).toString();

  return (
    <section
      id="growth-path"
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C85A32]">
            We Can Help
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Let&apos;s Find Your{" "}
            <span className="block mt-1 text-[#C85A32]">Growth Path</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
            Describe your current situation, and we&apos;ll show you exactly how
            we plug the gaps and get you moving forward.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="mt-12 rounded-3xl bg-white border border-[#2B3E4A]/12 p-6 sm:p-10 shadow-[0_14px_40px_rgba(43,62,74,0.1)] space-y-9">
          {/* Question 1 */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#2B3E4A]">
              <Target className="w-4 h-4 text-[#417D7A]" />
              <span>1. What&apos;s your biggest business challenge right now</span>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {CHALLENGE_OPTIONS.map((option) => {
                const active = challenge === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setChallenge(option)}
                    aria-pressed={active}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#417D7A] bg-[#417D7A]/10 text-[#2B3E4A] shadow-[0_6px_18px_rgba(65,125,122,0.16)]"
                        : "border-[#2B3E4A]/15 bg-white text-[#2B3E4A]/85 hover:border-[#417D7A]/60 hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-[#417D7A]"
                          : "text-[#2B3E4A]/25 group-hover:text-[#417D7A]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2 */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#2B3E4A]">
              <Rocket className="w-4 h-4 text-[#C85A32]" />
              <span>2. Where is your business right now?</span>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {STAGE_OPTIONS.map((option) => {
                const active = stage === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStage(option)}
                    aria-pressed={active}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#C85A32] bg-[#C85A32]/10 text-[#2B3E4A] shadow-[0_6px_18px_rgba(200,90,50,0.16)]"
                        : "border-[#2B3E4A]/15 bg-white text-[#2B3E4A]/85 hover:border-[#C85A32]/60 hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-[#C85A32]"
                          : "text-[#2B3E4A]/25 group-hover:text-[#C85A32]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 3 */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#2B3E4A]">
              <Sparkles className="w-4 h-4 text-[#417D7A]" />
              <span>3. What does your business model look like?</span>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {MODEL_OPTIONS.map((option) => {
                const active = model === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setModel(option)}
                    aria-pressed={active}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#417D7A] bg-[#417D7A]/10 text-[#2B3E4A] shadow-[0_6px_18px_rgba(65,125,122,0.16)]"
                        : "border-[#2B3E4A]/15 bg-white text-[#2B3E4A]/85 hover:border-[#417D7A]/60 hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-[#417D7A]"
                          : "text-[#2B3E4A]/25 group-hover:text-[#417D7A]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="pt-6 border-t border-[#2B3E4A]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <p className="text-sm text-[#2B3E4A]/80 leading-relaxed">
              <span className="font-semibold text-[#2B3E4A]">
                Selected Strategy:{" "}
              </span>
              <span className="font-semibold text-[#417D7A]">{challenge}</span>{" "}
              for <span className="font-semibold text-[#2B3E4A]">{model}</span>{" "}
              ({stage})
            </p>

            <Link
              href={`/contact?${queryString}`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#C85A32] hover:bg-[#417D7A] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_10px_28px_rgba(200,90,50,0.28)] hover:shadow-[0_14px_32px_rgba(65,125,122,0.3)] transition duration-300 shrink-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}