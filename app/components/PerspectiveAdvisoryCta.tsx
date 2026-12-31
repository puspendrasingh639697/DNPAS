import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ArrowRight, Mail, Phone } from "lucide-react";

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

export default function PerspectiveAdvisoryCta() {
  return (
    <section
      className={`w-full bg-white text-[#0b101d] pt-6 pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_55px_rgba(11,16,29,0.22)]">
          {/* Background Image */}
          <Image
            src="/image/aboutimages.png"
            alt="DNPAS Techno Advisory"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />

          {/* Dark blue/navy gradient overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b101d 0%, rgba(11,16,29,0.92) 40%, rgba(11,68,184,0.55) 100%)",
            }}
          />

          {/* Top gradient accent line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, transparent, #0077ff, #00d2ff, #33ffd1, transparent)",
            }}
          />

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#00d2ff]">
                Custom Advisory &amp; Implementation
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
                Need these strategies tailored to your{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
                  }}
                >
                  enterprise?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Schedule a strategy diagnostic with DNPAS Techno leadership. We
                audit your existing funnels, creative library, governance, and
                acquisition economics without obligation.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/75">
                <a
                  href="tel:+918169731592"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-[#00d2ff] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#00d2ff]" />
                  <span>+91 81697 31592</span>
                </a>
                <a
                  href="mailto:hello@dpastechno.com"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-[#00d2ff] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00d2ff]" />
                  <span>hello@dpastechno.com</span>
                </a>
                <span className="text-white/60">CBD Belapur, Navi Mumbai</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/918169731592"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl border border-white/30 text-sm font-bold text-white hover:bg-white/10 hover:border-white/50 transition-colors"
              >
                WhatsApp Desk
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-bold shadow-[0_10px_28px_rgba(0,119,255,0.45)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.65)] transition-colors"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Book Strategy Session</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}