import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ArrowRight } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
});

export default function WorkProjectCta() {
  return (
    <section
      className={`w-full bg-white text-[#0b101d] pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="relative text-white rounded-2xl px-6 py-14 sm:px-12 sm:py-20 text-center overflow-hidden shadow-[0_20px_55px_rgba(11,16,29,0.22)]"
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

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="flex justify-center">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-md bg-[#0077ff]/20 border border-[#00d2ff]/40 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#00d2ff]">
                Start Your Project
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
              Have a Vision in Mind?
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
                }}
              >
                Let&apos;s Work Together.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
              Whether you need a high-impact B2B platform, an immersive brand
              storytelling site, a culinary ordering engine, or an educational
              portal, we build solutions tailored to your growth goals.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white text-sm font-bold shadow-[0_10px_28px_rgba(0,119,255,0.45)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.65)] transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold border border-white/30 hover:border-white/50 backdrop-blur-sm transition duration-300"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}