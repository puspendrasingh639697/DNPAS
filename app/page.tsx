import Image from "next/image";
import Link from "next/link";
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


export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-80px)] bg-white w-full overflow-hidden flex items-center">
        <Image
          src="/image/bgbnaer1.png"
          alt="DNPAS Techno Home Banner"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.12] text-[#2B3E4A]">
                End to End Solutions for{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #20534C, #2E7D5F, #C85A32)",
                  }}
                >
                  Business Setup, Compliance &amp; Digital Growth
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg text-[#417D7A] leading-relaxed">
                An integrated business-support and media execution partner for
                organisations that need growth, governance, technology and
                communication under one coordinated platform.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #C85A32, #E59866)",
                  }}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-md text-sm sm:text-base font-semibold text-white shadow-lg hover:opacity-95 transition"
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
     
    </>
  );
}