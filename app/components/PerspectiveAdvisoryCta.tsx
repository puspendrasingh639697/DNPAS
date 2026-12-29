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
      className={`w-full bg-[#EBE6DC] text-[#2B3E4A] pt-6 pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#FAF8F5] border border-[#2B3E4A]/25 rounded-2xl px-6 py-8 sm:px-10 sm:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#417D7A]">
              Custom Advisory &amp; Implementation
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
              Need these strategies tailored to your enterprise?
            </h2>

            <p className="text-sm sm:text-base text-[#2B3E4A]/80 leading-relaxed">
              Schedule a strategy diagnostic with DNPAS Techno leadership. We
              audit your existing funnels, creative library, governance, and
              acquisition economics without obligation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#2B3E4A]/75">
              <a
                href="tel:+918169731592"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#C85A32] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#417D7A]" />
                <span>+91 81697 31592</span>
              </a>
              <a
                href="mailto:hello@dpastechno.com"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#C85A32] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#417D7A]" />
                <span>hello@dpastechno.com</span>
              </a>
              <span className="text-[#2B3E4A]/60">
                CBD Belapur, Navi Mumbai
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918169731592"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl border border-[#2B3E4A] text-sm font-bold text-[#2B3E4A] hover:bg-[#417D7A] hover:text-[#EBE6DC] hover:border-[#417D7A] transition-colors"
            >
              WhatsApp Desk
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C85A32] text-[#EBE6DC] text-sm font-bold border border-[#2B3E4A] hover:bg-[#2B3E4A] transition-colors"
            >
              <span>Book Strategy Session</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}