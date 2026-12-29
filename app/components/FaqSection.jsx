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
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#417D7A]">
            Answers &amp; Clarity
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            Frequently Asked <span className="text-[#C85A32]">Questions</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80">
            Everything you need to know about working with DNPAS Techno.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`rounded-3xl border transition duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#417D7A] shadow-[0_14px_38px_rgba(65,125,122,0.16)]"
                    : "bg-white/95 border-[#2B3E4A]/12 hover:border-[#417D7A]/60 shadow-[0_8px_24px_rgba(43,62,74,0.06)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-base sm:text-lg font-extrabold text-[#2B3E4A] tracking-tight">
                    {index + 1}. {item.question}
                  </span>

                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition duration-200 ${
                      isOpen
                        ? "bg-[#417D7A] text-white"
                        : "bg-[#FAF8F5] border border-[#2B3E4A]/15 text-[#2B3E4A]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 sm:pb-7 pt-1 border-t border-[#2B3E4A]/10">
                    <p className="text-sm sm:text-[15px] text-[#2B3E4A]/80 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C85A32] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(200,90,50,0.28)] hover:shadow-[0_14px_32px_rgba(65,125,122,0.3)] transition duration-300"
          >
            <span>Still Have Questions? Talk to Us</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}