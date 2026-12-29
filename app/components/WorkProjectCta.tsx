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
      className={`w-full bg-[#EBE6DC] text-[#2B3E4A] pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="bg-[#2B3E4A] text-[#EBE6DC] border border-[#2B3E4A] rounded-2xl px-6 py-14 sm:px-12 sm:py-20 text-center"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(235, 230, 220, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(235, 230, 220, 0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex justify-center">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-sm bg-[#417D7A]/20 border border-[#417D7A]/50 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#EBE6DC]">
                Start Your Project
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#EBE6DC]">
              Have a Vision in Mind?
              <br />
              <span className="text-[#417D7A]">Let&apos;s Work</span>{" "}
              <span className="text-[#C85A32]">Together.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#EBE6DC]/80 max-w-2xl mx-auto leading-relaxed">
              Whether you need a high-impact B2B platform, an immersive brand
              storytelling site, a culinary ordering engine, or an educational
              portal, we build solutions tailored to your growth goals.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#C85A32] hover:bg-[#417D7A] text-[#EBE6DC] text-sm font-bold border border-[#EBE6DC]/20 transition-colors"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center px-7 py-3.5 rounded-xl bg-transparent hover:bg-[#EBE6DC]/10 text-[#EBE6DC] text-sm font-bold border border-[#EBE6DC]/35 transition-colors"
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