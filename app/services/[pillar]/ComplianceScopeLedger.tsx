import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const COMPLIANCE_MODULES = [
  {
    code: "01",
    title: "Commercial Contracts & Playbooks",
    summary:
      "MSAs, SLAs, NDAs, vendor agreements, and redline standards that protect margins and limit liability.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "02",
    title: "Statutory & Secretarial Calendar",
    summary:
      "End-to-end tracking of filings, board resolutions, registers, and regulatory deadlines across entities.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "03",
    title: "IP, Licensing & Data Governance",
    summary:
      "Trademark coordination, software/content licensing checks, and privacy policy alignment.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "04",
    title: "Internal Controls & Risk Audits",
    summary:
      "Segregation-of-duties checklists, policy compliance reviews, and remediation roadmaps.",
    standard: "Enterprise Delivery Standard",
  },
  {
    code: "05",
    title: "IPO & Capital-Market Readiness",
    summary:
      "Pre-IPO governance alignment, diligence coordination, and cross-functional readiness trackers.",
    standard: "Enterprise Delivery Standard",
  },
] as const;

export default function ComplianceScopeLedger() {
  return (
    <section
      aria-labelledby="compliance-scope-heading"
      className="mt-12 pt-12 border-t border-[#2B3E4A]/15"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
            Detailed Scope
          </p>
          <h2
            id="compliance-scope-heading"
            className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]"
          >
            Services Offered
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#2B3E4A]/75 max-w-2xl leading-relaxed">
            Turnkey execution modules under Legal, Compliance &amp; IPO
            Readiness, customized to your market phase, scale, and operational
            goals.
          </p>
        </div>

        <Link
          href="/contact?pillar=compliance"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C85A32] hover:text-[#417D7A] transition shrink-0"
        >
          <span>Request Module Scope</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="rounded-2xl bg-white border border-[#2B3E4A]/15 divide-y divide-[#2B3E4A]/12">
        {COMPLIANCE_MODULES.map((mod) => (
          <article
            key={mod.code}
            className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
          >
            <div className="lg:col-span-2 flex items-center gap-3">
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-md bg-[#417D7A]/10 border border-[#417D7A]/20 text-xs font-black tracking-wider text-[#417D7A]">
                {mod.code}
              </span>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#2B3E4A]">
                {mod.title}
              </h3>
              <p className="mt-2 text-sm text-[#2B3E4A]/75 leading-relaxed">
                {mod.summary}
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:flex-col lg:items-end justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#417D7A]">
                <CheckCircle2 className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>{mod.standard}</span>
              </span>
              <Link
                href={`/contact?pillar=compliance&module=${mod.code}`}
                className="text-xs font-bold text-[#2B3E4A] hover:text-[#C85A32] transition"
              >
                Discuss Scope →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}