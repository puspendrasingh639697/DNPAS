import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const GOVERNANCE_MODULES = [
  {
    code: "01",
    title: "Executive & Technical Hiring Pipelines",
    description:
      "Role scorecards, structured assessment loops, and employer branding built to close critical mandates faster.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "02",
    title: "HR Architecture & Policy Systems",
    description:
      "Employee handbooks, compensation bands, POSH/workplace frameworks, and multi-location onboarding SOPs.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "03",
    title: "OKRs, KRAs & Performance Cycles",
    description:
      "Aligned quarterly scorecards, appraisal calibration, and leadership review cadences across departments.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "04",
    title: "Org Design & Succession Planning",
    description:
      "Span-of-control mapping, reporting structures, and internal mobility paths for scaling organizations.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "05",
    title: "Culture & Retention Programs",
    description:
      "Manager enablement, pulse diagnostics, and internal communication playbooks that protect team velocity.",
    standard: "Enterprise Delivery Standard",
  },
] as const;

export default function GovernanceModulesSection() {
  return (
    <section
      aria-labelledby="governance-modules-heading"
      className="mt-12 pt-12 border-t border-[#2B3E4A]/15"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
            Detailed Scope
          </p>
          <h2
            id="governance-modules-heading"
            className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]"
          >
            Services Offered
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#2B3E4A]/75 max-w-2xl leading-relaxed">
            Turnkey execution modules under People, HR &amp; Organisation,
            customized to your market phase, scale, and operational goals.
          </p>
        </div>

        <Link
          href="/contact?pillar=governance"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C85A32] hover:text-[#417D7A] transition shrink-0"
        >
          <span>Request Module Scope</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GOVERNANCE_MODULES.map((mod, idx) => {
          const isLead = idx === 0;

          return (
            <article
              key={mod.code}
              className={`rounded-2xl bg-white p-6 sm:p-7 flex flex-col justify-between border transition-colors ${
                isLead
                  ? "md:col-span-2 border-[#417D7A]"
                  : "border-[#2B3E4A]/15 hover:border-[#417D7A]/60"
              }`}
            >
              <div className="flex items-start gap-5">
                <span className="text-xs font-black tracking-[0.18em] text-[#C85A32] pt-1 shrink-0">
                  {mod.code}
                </span>

                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#2B3E4A] leading-snug">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#2B3E4A]/75 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#2B3E4A]/10 flex items-center justify-between gap-3 text-xs font-semibold text-[#417D7A]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <span>{mod.standard}</span>
                </span>
                <Link
                  href={`/contact?pillar=governance&module=${mod.code}`}
                  className="text-[#2B3E4A]/70 hover:text-[#C85A32] transition"
                >
                  Scope →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}