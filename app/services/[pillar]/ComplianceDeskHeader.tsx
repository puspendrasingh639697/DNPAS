import Link from "next/link";
import { ArrowRight, ChevronRight, Scale } from "lucide-react";

interface ComplianceDeskHeroProps {
  badge: string;
  title: string;
  description: string;
  pillarKey: string;
}

export default function ComplianceDeskHero({
  badge,
  title,
  description,
  pillarKey,
}: ComplianceDeskHeroProps) {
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

      {/* Open Flat Hero — No outer white box, no shadows, no Control strip */}
      <div className="max-w-4xl">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#2B3E4A]/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
          <Scale className="w-3.5 h-3.5 text-[#C85A32]" />
          {badge}
        </span>

        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.08]">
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
      </div>
    </>
  );
}