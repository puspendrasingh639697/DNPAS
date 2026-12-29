import Link from "next/link";
import { ArrowRight, ChevronRight, Scale } from "lucide-react";

interface ComplianceHeroProps {
  badge: string;
  title: string;
  description: string;
  pillarKey: string;
  metrics: readonly { readonly value: string; readonly label: string }[];
}

export default function ComplianceHeroSection({
  badge,
  title,
  description,
  pillarKey,
  metrics,
}: ComplianceHeroProps) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs font-medium text-[#2B3E4A]/70 mb-8"
      >
        <Link href="/" className="hover:text-[#417D7A] transition">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/services" className="hover:text-[#417D7A] transition">
          Services
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="font-semibold text-[#2B3E4A]">{title}</span>
      </nav>

      {/* Framed Governance Hero (Border-only, zero shadow) */}
      <div className="rounded-2xl bg-white border border-[#2B3E4A]/15 p-7 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#2B3E4A]/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C85A32]">
            <Scale className="w-3.5 h-3.5 text-[#417D7A]" />
            {badge}
          </span>

          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#417D7A]">
            DNPAS Statutory Desk
          </span>
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.08] max-w-4xl">
          {title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed max-w-3xl">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href={`/contact?pillar=${pillarKey}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white transition hover:opacity-95"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #C85A32 0%, #417D7A 100%)",
            }}
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2B3E4A] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold transition"
          >
            View All 6 Services
          </Link>
        </div>

        {/* Hairline Top-Bordered Readiness Strip */}
        <div className="mt-10 pt-8 border-t border-[#2B3E4A]/12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="border-l-2 border-[#417D7A] pl-4"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C85A32]">
                Control 0{idx + 1}
              </p>
              <p className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-[#2B3E4A]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#2B3E4A]/75">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}