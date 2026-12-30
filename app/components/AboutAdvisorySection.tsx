import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutAdvisorySection() {
  return (
    <section
      id="about"
      className="relative w-full py-16 lg:py-20 border-t border-[#0b101d]/10 overflow-hidden"
      style={{
        backgroundColor: "#ffffff",
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Content */}
          <div className="lg:col-span-6 text-left">
            {/* Badge */}
            <span className="inline-flex items-center px-3.5 py-1 rounded-md bg-[#0b101d] border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.22em] uppercase text-[#00d2ff]">
              About Us
            </span>

            {/* Heading */}
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#0b101d] leading-[1.15]">
              Integrated Business Advisory{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              >
                &amp; Growth Agency
              </span>
            </h2>

            {/* Paragraphs */}
            <div className="mt-6 space-y-5 text-[15px] sm:text-base text-[#0b101d]/80 leading-relaxed">
              <p>
                Since 2019, built on a foundation of multidisciplinary expertise
                and backed by Netserv&apos;s digital marketing engine, DNPAS
                Techno has been an integrated business advisory and growth
                agency. From strategy and compliance to branding, technology,
                and full-funnel digital execution, we partner with companies at
                every stage of their lifecycle.
              </p>

              <p>
                We believe true growth happens when strategy, execution, and
                innovation align seamlessly. Rather than juggling fragmented
                agencies, our clients leverage a single, dedicated partner
                committed to driving clarity, accountability, and measurable
                results.
              </p>

              <p>
                Whether you are launching a startup, scaling an enterprise, or
                redefining your brand, DNPAS Techno builds tailored solutions
                aligned with your core business goals.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-md text-white text-sm sm:text-base font-semibold shadow-[0_8px_24px_rgba(0,119,255,0.35)] hover:shadow-[0_10px_32px_rgba(0,210,255,0.55)] transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Image — top aligned, fills height */}
          <div className="lg:col-span-6 w-full">
            <div className="relative w-full h-72 sm:h-96 lg:h-[460px] rounded-sm overflow-hidden shadow-[0_12px_40px_rgba(11,16,29,0.14)] border border-[#0b101d]/10">
              <Image
                src="/image/aboutimages.png"
                alt="About DNPAS Techno"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}