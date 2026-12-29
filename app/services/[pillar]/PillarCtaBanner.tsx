import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { PillarSlug } from "./ServicesOfferedSection";

export default function PillarCtaBanner({
  pillar,
  pillarTitle,
}: {
  pillar: PillarSlug;
  pillarTitle: string;
}) {
  return (
    <section
      aria-labelledby="pillar-cta-heading"
      className="mt-12 pt-12 border-t border-[#2B3E4A]/15"
    >
      <div className="rounded-2xl bg-[#2B3E4A] border border-[#2B3E4A] px-7 py-10 sm:px-12 sm:py-14 text-white">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#78B7B3]">
          <Sparkles className="w-3.5 h-3.5 text-[#E59866]" />
          Ready to Accelerate?
        </span>

        <h2
          id="pillar-cta-heading"
          className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] max-w-3xl"
        >
          Let&apos;s Discuss Your {pillarTitle} Needs
        </h2>

        <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
          Schedule a one-on-one session with DNPAS Techno practice leaders. Get
          a customized execution roadmap, clear timelines, and direct answers
          — no commitment required.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?pillar=${pillar}`}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white transition hover:opacity-95"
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
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/25 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
          >
            Compare All 6 Pillars
          </Link>
        </div>
      </div>
    </section>
  );
}