import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function OutcomeDifferenceSection() {
  return (
    <section
      id="dnpas-difference"
      className="relative w-full py-8 lg:py-10 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative  px-6 sm:px-10 py-10 sm:py-14 text-center overflow-hidden border border-[#0b101d]/10 shadow-[0_20px_55px_rgba(11,16,29,0.22)]"
          style={{
            background:
              "radial-gradient(circle at 18% 25%, rgba(0, 119, 255, 0.35), transparent 55%), radial-gradient(circle at 84% 78%, rgba(0, 210, 255, 0.28), transparent 55%), linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
          }}
        >
          {/* Subtle Top Accent Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                "linear-gradient(90deg, transparent, #0077ff, #00d2ff, #33ffd1, transparent)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00d2ff]" />
              The DNPAS Difference
            </span>

            <h2 className="mt-5 text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white leading-[1.14]">
              Outcome: One accountable partner,{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
                }}
              >
                integrated execution
              </span>
              , measurable business impact.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
              No fragmented agencies, misaligned incentives, or communication
              gaps. We synchronize every pillar of your business growth under one
              strategic team.
            </p>

            <div className="mt-7 flex justify-center">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md text-sm sm:text-base font-bold text-white shadow-[0_12px_30px_rgba(0,119,255,0.45)] hover:opacity-95 transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8 0%, #0077ff 55%, #00d2ff 100%)",
                }}
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}