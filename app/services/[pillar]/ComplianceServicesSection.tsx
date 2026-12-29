import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const COMPLIANCE_SERVICES = [
  {
    code: "01",
    title: "Commercial Contracts & Intellectual Property",
    description:
      "Master service agreements, vendor contracts, NDA frameworks, terms of service, and trademark/patent IP safeguards.",
    tag: "Contracts & IP",
  },
  {
    code: "02",
    title: "Corporate Governance & Board Advisory",
    description:
      "Independent committee guidelines, statutory board compliance, secretarial audits, and shareholder agreements.",
    tag: "Board Advisory",
  },
  {
    code: "03",
    title: "Multi-Jurisdiction Regulatory Compliance",
    description:
      "Adherence to regional statutory mandates, labor laws, data privacy frameworks, and industry regulatory filings.",
    tag: "Regulatory",
  },
  {
    code: "04",
    title: "Due Diligence Coordination & Virtual Data Rooms",
    description:
      "Structuring institutional-grade data rooms, cap table sanitization, and legal audit mitigation for funding rounds.",
    tag: "Due Diligence",
  },
  {
    code: "05",
    title: "Capital-Market Readiness & IPO Roadmaps",
    description:
      "Internal controls evaluation, compliance gap analysis, underwriting documentation, and public listing readiness checks.",
    tag: "IPO Readiness",
  },
] as const;

export default function ComplianceServicesSection() {
  return (
    <section
      aria-labelledby="compliance-services-heading"
      className="mt-14 pt-12 border-t border-[#2B3E4A]/15"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#C85A32]">
            Statutory Practice
          </p>
          <h2
            id="compliance-services-heading"
            className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A]"
          >
            Legal &amp; IPO Execution Scope
          </h2>
        </div>

        <Link
          href="/contact?pillar=compliance"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#417D7A] hover:text-[#C85A32] transition shrink-0"
        >
          <span>Request Compliance Audit</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="border-y border-[#2B3E4A]/20 divide-y divide-[#2B3E4A]/15">
        {COMPLIANCE_SERVICES.map((service) => (
          <div
            key={service.code}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-white/60 transition-colors px-2 sm:px-4"
          >
            <div className="md:col-span-2 flex items-center gap-3">
              <span className="text-3xl font-black tracking-tight text-[#C85A32]">
                {service.code}
              </span>
              <span className="md:hidden text-[11px] font-bold uppercase tracking-widest text-[#417D7A]">
                {service.tag}
              </span>
            </div>

            <div className="md:col-span-7">
              <h3 className="text-xl font-extrabold text-[#2B3E4A] leading-snug">
                {service.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#2B3E4A]/75 leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="md:col-span-3 flex md:flex-col md:items-end justify-between gap-2 pt-1">
              <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#417D7A]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C85A32]" />
                {service.tag}
              </span>
              <Link
                href={`/contact?pillar=compliance&module=${service.code}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2B3E4A] hover:text-[#C85A32] transition"
              >
                <span>Scope module</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}