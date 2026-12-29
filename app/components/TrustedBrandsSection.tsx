"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const brands = [
  { name: "BIS", logo: "/image/bis.png", dark: false },
  { name: "Rapito", logo: "/image/rapito.png", dark: false },
  { name: "ROS", logo: "/image/ros.png", dark: false },
  { name: "Tach", logo: "/image/tach.png", dark: false },
  { name: "Tact", logo: "/image/tactlogo.jpg", dark: true },
  { name: "Zamato", logo: "/image/zamato.png", dark: false },
  { name: "Kagaj", logo: "/image/kagaj.png", dark: false },
];

export default function TrustedBrandsSection() {
  const repeatedBrands = [...brands, ...brands];

  return (
    <section
      className="relative w-full py-16 lg:py-20 overflow-hidden"
      style={{
        backgroundColor: "#FAF8F5",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
      

        {/* Auto-Scrolling Logo Cards Row */}
        <div
          className="mt-10 relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 3%, black 97%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 3%, black 97%, transparent)",
          }}
        >
          <div className="flex w-max items-center gap-5 py-2 animate-[brandMarquee_28s_linear_infinite] hover:[animation-play-state:paused]">
            {repeatedBrands.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className={`group shrink-0 h-20 w-[168px] px-5 py-3 rounded-sm flex items-center justify-center border transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                  brand.dark
                    ? "bg-[#0D111E] border-[#0D111E] shadow-md"
                    : "bg-white border-[#2B3E4A]/15 shadow-[0_6px_20px_rgba(43,62,74,0.06)]"
                }`}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={124}
                  height={56}
                  className={`max-h-12 w-auto object-contain transition duration-300 ${
                    brand.dark
                      ? "opacity-95 group-hover:opacity-100"
                      : "opacity-75 group-hover:opacity-100"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Explore Services Button */}
        <div className="mt-12 flex flex-col items-center">
         
          <Link
            href="#services"
            aria-label="Explore Services"
            className="mt-3 w-11 h-11 rounded-full bg-white border border-[#2B3E4A]/15 flex items-center justify-center text-[#2B3E4A] hover:bg-[#20534C] hover:text-white hover:border-[#20534C] transition shadow-sm"
          >
            <ArrowDown className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes brandMarquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}