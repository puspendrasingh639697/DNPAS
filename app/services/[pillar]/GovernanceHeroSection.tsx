import Link from "next/link";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";

interface GovernanceHeroProps {
  badge: string;
  title: string;
  description: string;
  pillarKey: string;
  metrics: readonly { readonly value: string; readonly label: string }[];
}

export default function GovernanceHeroSection({
  badge,
  title,
  description,
  pillarKey,
  metrics,
}: GovernanceHeroProps) {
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#2B3E4A]/15 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
            <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
            {badge}
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.08]">
            {title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed max-w-2xl">
            {description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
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

        <aside
          aria-label="Key outcomes"
          className="lg:col-span-4 rounded-2xl bg-white border border-[#2B3E4A]/15 divide-y divide-[#2B3E4A]/12"
        >
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className="px-6 py-5 flex items-baseline justify-between gap-4"
            >
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#2B3E4A]/55">
                  0{i + 1} · Benchmark
                </p>
                <p className="mt-1 text-sm font-semibold text-[#2B3E4A]/80">
                  {metric.label}
                </p>
              </div>
              <p className="text-2xl sm:text-3xl font-black tracking-tight text-[#417D7A] shrink-0">
                {metric.value}
              </p>
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}