import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutAdvisorySection() {
  return (
    <section
      id="about"
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#FAF8F5",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#EBE6DC] border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#417D7A]">
          About Us
        </span>

        {/* Heading */}
        <h2 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
          Integrated Business Advisory{" "}
          <span
            className="block mt-1 bg-clip-text text-transparent pb-1"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #20534C, #2E7D5F, #C85A32)",
            }}
          >
            &amp; Growth Agency
          </span>
        </h2>

        {/* Paragraphs */}
        <div className="mt-8 space-y-6 text-base sm:text-lg text-[#2B3E4A]/85 leading-relaxed">
          <p>
            Since 2019, built on a foundation of multidisciplinary expertise and
            backed by Netserv&apos;s digital marketing engine, DNPAS Techno has
            been an integrated business advisory and growth agency. From strategy
            and compliance to branding, technology, and full-funnel digital
            execution, we partner with companies at every stage of their
            lifecycle.
          </p>

          <p>
            We believe true growth happens when strategy, execution, and
            innovation align seamlessly. Rather than juggling fragmented
            agencies, our clients leverage a single, dedicated partner committed
            to driving clarity, accountability, and measurable results.
          </p>

          <p>
            Whether you are launching a startup, scaling an enterprise, or
            redefining your brand, DNPAS Techno builds tailored solutions aligned
            with your core business goals.
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-md bg-[#C85A32] text-white text-sm sm:text-base font-semibold shadow-md hover:bg-[#20534C] transition duration-300"
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}