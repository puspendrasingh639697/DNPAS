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
      className="relative w-full py-12 lg:py-14 overflow-hidden"
      style={{
        backgroundColor: "#ffffff",
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#0077ff]">
            Trusted By Industry Leaders
          </p>

          <h2
            className="mt-3 text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-tight bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
            }}
          >
            Brands That Trust DNPAS Techno
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#0b101d]/75 leading-relaxed">
            Powering growth, governance and digital transformation for
            organisations across industries.
          </p>
        </div>

        {/* Auto-Scrolling Logo Cards Row — No Shadow, Natural Image Size */}
        <div className="mt-8 relative overflow-hidden">
          <div className="flex w-max items-center gap-4 py-2 animate-[brandMarquee_28s_linear_infinite] hover:[animation-play-state:paused]">
            {repeatedBrands.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className={`group shrink-0 h-16 w-[150px] px-3 py-2 rounded-md flex items-center justify-center border transition duration-300 hover:-translate-y-0.5 ${
                  brand.dark
                    ? "bg-[#0b101d] border-[#0b101d]"
                    : "bg-white border-[#0b101d]/10"
                }`}
              >
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={110}
                  height={44}
                  sizes="110px"
                  className={`w-auto h-auto max-w-full max-h-full object-contain transition duration-300 ${
                    brand.dark
                      ? "opacity-95 group-hover:opacity-100"
                      : "opacity-85 group-hover:opacity-100"
                  }`}
                />
              </div>
            ))}
          </div>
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