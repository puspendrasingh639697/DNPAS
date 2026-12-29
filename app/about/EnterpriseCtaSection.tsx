import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function EnterpriseCtaSection() {
  return (
    <section
      id="enterprise-cta"
      className="relative w-full py-16 lg:py-24 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative rounded-[28px] sm:rounded-[36px] px-6 sm:px-12 py-14 sm:py-20 text-center overflow-hidden border border-[#417D7A]/35 shadow-[0_24px_65px_rgba(43,62,74,0.28)]"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, rgba(65, 125, 122, 0.42), transparent 55%), radial-gradient(circle at 82% 75%, rgba(200, 90, 50, 0.35), transparent 55%), linear-gradient(135deg, #16242C 0%, #2B3E4A 55%, #1A3336 100%)",
          }}
        >
          {/* Subtle Top Accent Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(200, 90, 50, 0.7), rgba(65, 125, 122, 0.8), transparent)",
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12]">
              Ready to Elevate Your Brand to{" "}
              <span className="text-[#E59866]">Enterprise Scale?</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
              Let&apos;s collaborate to turn your vision into a high-impact,
              revenue-generating digital presence. Our team is ready to engineer
              your growth roadmap.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold text-white shadow-[0_12px_32px_rgba(200,90,50,0.4)] hover:opacity-95 transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #C85A32 0%, #417D7A 100%)",
                }}
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white text-sm sm:text-base font-semibold backdrop-blur-sm transition duration-300"
              >
                Browse Capabilities
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}