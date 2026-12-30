"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0077ff]">
            We Can Help
          </span>

          <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            Let&apos;s Find Your{" "}
            <span
              className="block mt-1 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Growth Path
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            Describe your current situation, and we&apos;ll show you exactly how
            we plug the gaps and get you moving forward.
          </p>
        </div>

        {/* Quiz Card */}
        <div className="mt-8 rounded-xl bg-white border border-[#0b101d]/10 p-6 sm:p-10 shadow-[0_14px_40px_rgba(11,16,29,0.10)] space-y-9">
          {/* Question 1 — targeting.png */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b101d]">
              <span className="w-6 h-6 flex items-center justify-center shrink-0">
                <Image
                  src="/icons/targeting.png"
                  alt="Business challenge"
                  width={24}
                  height={24}
                  className="w-5 h-5 object-contain"
                />
              </span>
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
                    className={`group flex items-center justify-between gap-3 rounded-md border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#0077ff] bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] text-white shadow-[0_8px_24px_rgba(0,119,255,0.35)]"
                        : "border-[#0b101d]/10 bg-white text-[#0b101d]/80 hover:border-[#0077ff]/60 hover:bg-[#0077ff]/5"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-white"
                          : "text-[#0b101d]/25 group-hover:text-[#0077ff]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2 — rocket.png */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b101d]">
              <span className="w-6 h-6 flex items-center justify-center shrink-0">
                <Image
                  src="/icons/rocket.png"
                  alt="Business stage"
                  width={24}
                  height={24}
                  className="w-5 h-5 object-contain"
                />
              </span>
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
                    className={`group flex items-center justify-between gap-3 rounded-md border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#00d2ff] bg-gradient-to-r from-[#0077ff] to-[#33ffd1] text-white shadow-[0_8px_24px_rgba(0,210,255,0.35)]"
                        : "border-[#0b101d]/10 bg-white text-[#0b101d]/80 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/5"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-white"
                          : "text-[#0b101d]/25 group-hover:text-[#00d2ff]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 3 — portfolio.png */}
          <div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b101d]">
              <span className="w-6 h-6 flex items-center justify-center shrink-0">
                <Image
                  src="/icons/portfolio.png"
                  alt="Business model"
                  width={24}
                  height={24}
                  className="w-5 h-5 object-contain"
                />
              </span>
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
                    className={`group flex items-center justify-between gap-3 rounded-md border px-4 py-4 text-left text-sm font-semibold transition duration-200 ${
                      active
                        ? "border-[#0b44b8] bg-gradient-to-r from-[#0b44b8] to-[#0077ff] text-white shadow-[0_8px_24px_rgba(11,68,184,0.35)]"
                        : "border-[#0b101d]/10 bg-white text-[#0b101d]/80 hover:border-[#0b44b8]/60 hover:bg-[#0b44b8]/5"
                    }`}
                  >
                    <span>{option}</span>
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 transition ${
                        active
                          ? "text-white"
                          : "text-[#0b101d]/25 group-hover:text-[#0b44b8]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Bar */}
          <div className="pt-6 border-t border-[#0b101d]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <p className="text-sm text-[#0b101d]/75 leading-relaxed">
              <span className="font-semibold text-[#0b101d]">
                Selected Strategy:{" "}
              </span>
              <span className="font-semibold text-[#0077ff]">{challenge}</span>{" "}
              for <span className="font-semibold text-[#0b101d]">{model}</span>{" "}
              ({stage})
            </p>

            <Link
              href={`/contact?${queryString}`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-md px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] hover:-translate-y-0.5 transition duration-300 shrink-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
              }}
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