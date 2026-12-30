import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function EnterpriseCtaSection() {
  return (
    <section
      id="enterprise-cta"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative rounded-sm sm:rounded-md px-6 sm:px-12 py-14 sm:py-20 text-center overflow-hidden shadow-[0_24px_65px_rgba(11,16,29,0.25)]"
          style={{
            background:
              "radial-gradient(circle at 20% 25%, rgba(0, 119, 255, 0.35), transparent 55%), radial-gradient(circle at 82% 75%, rgba(0, 210, 255, 0.28), transparent 55%), linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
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
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12]">
              Ready to Elevate Your Brand to{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
                }}
              >
                Enterprise Scale?
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
              Let&apos;s collaborate to turn your vision into a high-impact,
              revenue-generating digital presence. Our team is ready to engineer
              your growth roadmap.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-md text-sm sm:text-base font-bold text-white shadow-[0_12px_32px_rgba(0,119,255,0.45)] hover:shadow-[0_14px_36px_rgba(0,210,255,0.65)] transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Book a Discovery Call</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-7 py-4 rounded-md bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-base font-semibold backdrop-blur-sm transition duration-300"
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