import Link from "next/link";
import { Poppins } from "next/font/google";
import WhyChooseSection from "./components/WhyChooseSection";
import TrustedBrandsSection from "./components/TrustedBrandsSection";
import AboutAdvisorySection from "./components/AboutAdvisorySection";
import IntegratedSolutionsSection from "./components/IntegratedSolutionsSection";
import GrowthPathSection from "./components/GrowthPathSection";
import IndustriesSection from "./components/IndustriesSection";
import FrameworkSection from "./components/FrameworkSection";
import DeployFrameworkContactSection from "./components/DeployFrameworkContactSection";
import ClientVoicesSection from "./components/ClientVoicesSection";
import FaqSection from "./components/FaqSection";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export default function Home() {
  return (
    <main className={`${poppins.variable} font-[var(--font-poppins)]`}>
      {/* HERO — full screen video background behind transparent header */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-24 bg-[#0b101d]">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/image/bgbnaer1.png"
        >
          <source src="/image/videohome.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for readability */}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.1] text-white">
                Your Global Trade &amp;{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #00d2ff, #33ffd1, #ffffff)",
                  }}
                >
                  Business Growth Partner
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg text-white/85 leading-relaxed">
                End-to-end solutions for Business Setup, Compliance, Branding,
                Technology &amp; Digital Growth — all under one coordinated
                platform.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                  }}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-md text-sm sm:text-base font-semibold text-white shadow-[0_8px_24px_rgba(0,119,255,0.45)] hover:shadow-[0_10px_32px_rgba(0,210,255,0.65)] hover:opacity-95 transition"
                >
                  Book a Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
      <TrustedBrandsSection />
      <AboutAdvisorySection />
      <IntegratedSolutionsSection />
      <GrowthPathSection />
      <IndustriesSection />
      <FrameworkSection />
      <DeployFrameworkContactSection />
      <ClientVoicesSection />
      <FaqSection />
    </main>
  );
}