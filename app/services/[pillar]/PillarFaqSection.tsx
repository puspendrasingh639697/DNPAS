"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { PillarSlug } from "./ServicesOfferedSection";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_BY_PILLAR: Record<PillarSlug, FaqItem[]> = {
  brand: [
    {
      question:
        "How does DNPAS Techno align brand positioning with measurable lead generation?",
      answer:
        "We start with buyer research, messaging architecture, and conversion audits so identity systems, landing pages, paid media, and PR work toward the same pipeline targets rather than vanity metrics.",
    },
    {
      question:
        "Can we engage DNPAS Techno for a rebrand without disrupting ongoing campaigns?",
      answer:
        "Yes. We run phased rollouts—stabilizing current acquisition funnels first, then migrating typography, design tokens, and ad creatives in controlled sprints.",
    },
    {
      question:
        "What does strategic PR cover beyond press release distribution?",
      answer:
        "It covers founder positioning, journalist angles, contributed commentary, event speaking prep, and reputation tracking across relevant Indian and global business outlets.",
    },
    {
      question:
        "How do you measure ROI on Brand, Marketing & PR engagements?",
      answer:
        "We track qualified inbound inquiries, CAC efficiency, branded search lift, sales-cycle velocity, and multi-touch attribution alongside creative engagement benchmarks.",
    },
    {
      question:
        "Can our internal marketing team collaborate directly with your strategists?",
      answer:
        "Yes. We operate as an embedded extension with shared Figma systems, weekly sprint reviews, and clear handoff documentation.",
    },
  ],
  podcast: [
    {
      question:
        "Do we need our own studio setup for Media, Podcast & Production?",
      answer:
        "No. We handle pre-production scripting, multi-camera 4K capture, broadcast audio mastering, and post-production—either in studio or via on-location shoots.",
    },
    {
      question:
        "How are long-form episodes turned into short-form growth assets?",
      answer:
        "Every flagship recording is indexed for high-signal moments and packaged into edited clips, quotes, and thumbnails for LinkedIn, YouTube Shorts, and Reels.",
    },
    {
      question:
        "How much founder time is required per production cycle?",
      answer:
        "Typically one half-day or batch recording block per month; our team manages research, guest coordination, editing, and publishing schedules.",
    },
    {
      question:
        "Do you deliver raw project files and master exports?",
      answer:
        "Yes. Deliverables include broadcast masters, social aspect ratios, caption tracks, and archival handoffs under agreed commercial terms.",
    },
  ],
  governance: [
    {
      question:
        "How does People, HR & Organisation differ from a traditional recruitment agency?",
      answer:
        "Alongside senior and specialist hiring pipelines, we build role scorecards, compensation bands, onboarding SOPs, KRA/OKR cadences, and retention playbooks.",
    },
    {
      question:
        "Can you standardize HR policies across multiple offices or remote teams?",
      answer:
        "Yes. We create unified handbooks, leave and appraisal workflows, and compliance-ready documentation tailored to your operating locations.",
    },
    {
      question:
        "When should a growing company invest in formal org design?",
      answer:
        "As soon as founder bottlenecks appear in approvals, hiring quality drops, or cross-functional ownership becomes unclear—usually before crossing 30–50 headcount.",
    },
    {
      question:
        "How do you support leadership alignment after restructuring?",
      answer:
        "We define clear RACI ownership, review rhythms, and manager enablement guides so department heads execute without ambiguity.",
    },
  ],
  advisory: [
    {
      question:
        "Can Virtual CFO and MIS advisory work alongside our existing CA firm?",
      answer:
        "Yes. We focus on monthly close discipline, unit economics, cash-flow forecasting, and board reporting while coordinating cleanly with statutory auditors.",
    },
    {
      question:
        "What visibility do founders get into burn rate and runway?",
      answer:
        "You get structured monthly MIS packs covering gross margins, departmental spend, receivables aging, and scenario-based runway projections.",
    },
    {
      question:
        "How quickly can you prepare an investor or bank diligence data room?",
      answer:
        "Timelines depend on historical ledger cleanliness, but we start with a gap audit and standardized schedule checklist in week one.",
    },
    {
      question:
        "Do you help with pricing and packaging models?",
      answer:
        "Yes. We model cohort payback, discount impact, and tier margins so growth plans stay financially sustainable.",
    },
  ],
  compliance: [
    {
      question:
        "What does IPO & Governance Readiness cover at an early or growth stage?",
      answer:
        "It maps contract hygiene, IP ownership, board processes, policy gaps, and statutory calendars early so later diligence does not stall transactions.",
    },
    {
      question:
        "How do you prevent missed statutory and secretarial deadlines?",
      answer:
        "We maintain centralized compliance calendars with owners, document checklists, and escalation checkpoints ahead of filing windows.",
    },
    {
      question:
        "Can you standardize our commercial MSAs, NDAs, and vendor terms?",
      answer:
        "Yes. We help establish fallback clauses, liability guardrails, and review workflows that speed up enterprise sales cycles.",
    },
    {
      question:
        "How does legal & compliance coordinate with Tech and Finance teams?",
      answer:
        "Under DNPAS Techno's unified model, data-privacy clauses, billing terms, and audit trails are reviewed together before launch.",
    },
  ],
  technology: [
    {
      question:
        "Do you build on modern stacks like Next.js, TypeScript, and cloud APIs?",
      answer:
        "Yes. We architect maintainable web platforms, portals, automation pipelines, and integrations suited for SEO, speed, and long-term scale.",
    },
    {
      question:
        "How do you approach AI adoption safely for enterprises?",
      answer:
        "We prioritize high-ROI workflows—search, drafting, triage, and reporting—with access controls, evaluation checks, and human-in-the-loop guardrails.",
    },
    {
      question:
        "Can you automate handoffs between our website, CRM, and billing tools?",
      answer:
        "Yes. We design webhook/API automations, deduplication, and alerting so leads and orders do not get lost in spreadsheets.",
    },
    {
      question:
        "What ongoing support is included after launch?",
      answer:
        "We provide release monitoring, dependency and security patching, backup verification, and iterative feature roadmaps.",
    },
  ],
};

export default function PillarFaqSection({
  pillar,
  pillarTitle,
}: {
  pillar: PillarSlug;
  pillarTitle: string;
}) {
  const items = FAQ_BY_PILLAR[pillar];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="pillar-faq-heading"
      className="mt-12 pt-12 "
    >
      <div className="p-7 sm:p-10 lg:p-12">
        <div className="max-w-3xl mb-8">
          <p className="text-[14 px] font-semibold  text-[#0077ff]">
            Questions &amp; Answers
          </p>
          <h2
            id="pillar-faq-heading"
            className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.12] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Frequently Asked Questions About {pillarTitle}
          </h2>
        </div>

        <div className="divide-y divide-[#0b101d]/10 border-y border-[#0b101d]/10">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 text-left py-1.5"
                >
                  <span
                    className={`text-base sm:text-lg font-bold transition ${
                      isOpen
                        ? "text-[#0077ff]"
                        : "text-[#0b101d] hover:text-[#0077ff]"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[#0077ff]"
                        : "text-[#0b101d]/60"
                    }`}
                  />
                </button>

                {isOpen && (
                  <p className="mt-3 pr-8 text-sm sm:text-base text-[#0b101d]/75 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}