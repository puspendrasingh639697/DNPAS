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
      className=""
    >
      <div
        className="relative rounded-md px-10 py-12 sm:px-12 sm:py-14 text-white overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 25%, rgba(0, 119, 255, 0.35), transparent 55%), radial-gradient(circle at 84% 78%, rgba(0, 210, 255, 0.28), transparent 55%), linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
        }}
      >
        {/* Top gradient accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent, #0077ff, #00d2ff, #33ffd1, transparent)",
          }}
        />

        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#00d2ff] backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
          Ready to Accelerate?
        </span>

        <h2
          id="pillar-cta-heading"
          className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] max-w-3xl"
        >
          Let&apos;s Discuss Your{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
            }}
          >
            {pillarTitle}
          </span>{" "}
          Needs
        </h2>

        <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
          Schedule a one-on-one session with DNPAS Techno practice leaders. Get
          a customized execution roadmap, clear timelines, and direct answers
          — no commitment required.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?pillar=${pillar}`}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(0,119,255,0.4)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] transition duration-300 hover:opacity-95"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-white/25 text-sm font-semibold text-white/90 hover:bg-white/10 hover:border-white/40 transition"
          >
            Compare All 6 Pillars
          </Link>
        </div>
      </div>
    </section>
  );
}