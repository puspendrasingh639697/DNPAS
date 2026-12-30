"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ArrowRight } from "lucide-react";

const FAQS = [
  {
    question: "What does DNPAS Techno do?",
    answer:
      "DNPAS Techno is an integrated business advisory and growth partner that combines strategy, compliance, branding, technology, content production, and digital marketing under one team. We help businesses build, operate, and grow with coordinated execution.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We partner with founders, MSMEs, D2C and e-commerce brands, SaaS teams, healthcare clinics, real estate groups, and logistics enterprises across India and global markets.",
  },
  {
    question: "Do I need to hire all your services together?",
    answer:
      "No. You can start with a focused engagement—such as a Next.js web build, brand identity system, or compliance setup—and expand into our full 7-phase growth framework whenever you are ready.",
  },
  {
    question: "How is DNPAS Techno different from a traditional marketing agency?",
    answer:
      "Traditional agencies often stop at creatives or ad spend. We align positioning, conversion engineering, automation, and operational governance so traffic actually turns into sustainable revenue.",
  },
  {
    question: "Can you manage both strategy and execution?",
    answer:
      "Yes. From initial audit and architecture blueprints to UI/UX development, APIs, launch campaigns, and ongoing optimization, the same collaborative pod stays accountable end-to-end.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto">
          <h1
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-tight leading-[1.15] bg-clip-text text-transparent sm:whitespace-nowrap"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Frequently Asked Questions
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#0b101d]/75 leading-relaxed font-medium">
            Everything you need to know about working with DNPAS Techno.
          </p>
        </div>

        {/* FAQ Cards */}
        <div className="mt-8 space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`rounded-3xl bg-white transition duration-300 overflow-hidden ${
                  isOpen
                    ? "shadow-[0_14px_38px_rgba(0,119,255,0.12)]"
                    : "shadow-[0_6px_20px_rgba(11,16,29,0.06)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#0b101d] tracking-tight">
                    {index + 1}. {item.question}
                  </span>

                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-white shadow-[0_6px_16px_rgba(0,119,255,0.35)] transition duration-200"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                    }}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 sm:pb-7 pt-1">
                    <p className="text-sm sm:text-[15px] font-normal text-[#0b101d]/75 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-md text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_32px_rgba(0,210,255,0.55)] transition duration-300"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            <span>Still Have Questions? Talk to Us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}