// "use client";

// import Link from "next/link";
// import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// import { ArrowLeft, Sparkles } from "lucide-react";
// import WorkGallerySection from "../components/WorkGallerySection";
// import WorkProjectCta from "../components/WorkProjectCta";

// const jakarta = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["500", "600", "700", "800"],
//   variable: "--font-jakarta",
// });

// const mono = JetBrains_Mono({
//   subsets: ["latin"],
//   weight: ["500", "600", "700"],
//   variable: "--font-mono",
// });

// const STATS = [
//   {
//     value: "10+",
//     label: "Featured Showcases",
//     accent: "text-[#2B3E4A]",
//   },
//   {
//     value: "100%",
//     label: "Bespoke UI/UX Architecture",
//     accent: "text-[#417D7A]",
//   },
//   {
//     value: "Multi-Sector",
//     label: "E-Commerce, B2B & Culture",
//     accent: "text-[#C85A32]",
//   },
//   {
//     value: "Mobile-First",
//     label: "Speed & Conversion Focus",
//     accent: "text-[#417D7A]",
//   },
// ];

// export default function OurWorkPage() {
//   return (
//  <>
//     <main
//       className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
//       style={{
//         backgroundImage:
//           "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
//         backgroundSize: "48px 48px",
//       }}
//     >
//       {/* Hero Section */}
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-14">
//         {/* Back Link */}
//         <div className="mb-10">
//           <Link
//             href="/"
//             className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B3E4A]/75 hover:text-[#417D7A] transition-colors"
//           >
//             <ArrowLeft className="w-3.5 h-3.5" />
//             <span>Back to Home</span>
//           </Link>
//         </div>

//         {/* Center Masthead */}
//         <div className="max-w-4xl mx-auto text-center space-y-6">
//           <div className="flex justify-center">
//             <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#FAF8F5] border border-[#2B3E4A]/20 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
//               <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
//               Featured Work Gallery
//             </span>
//           </div>

//           <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.08] text-[#2B3E4A]">
//             Crafted for Impact.
//             <br />
//             <span className="text-[#417D7A]">Engineered for</span>{" "}
//             <span className="text-[#C85A32]">Scalable Growth</span>
//           </h1>

//           <p className="text-base sm:text-lg text-[#2B3E4A]/80 max-w-2xl mx-auto leading-relaxed">
//             Explore our curated showcase of 10 live client projects—spanning
//             high-conversion e-commerce, global B2B industrial systems,
//             international leadership councils, luxury brands, and creative arts
//             studios.
//           </p>
//         </div>

//         {/* 4 Stat Cards (Flat Border-Only) */}
//         <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
//           {STATS.map((stat) => (
//             <div
//               key={stat.value}
//               className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-5 text-center space-y-1.5"
//             >
//               <p
//                 className={`text-2xl sm:text-[26px] font-extrabold tracking-tight ${stat.accent}`}
//               >
//                 {stat.value}
//               </p>
//               <p className="text-xs font-medium text-[#2B3E4A]/70">
//                 {stat.label}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Neeche Work Gallery / Project Cards yahan add karenge */}
//     </main>
 
//  <WorkGallerySection />
//  <WorkProjectCta />
//  </>
    
//   );
// }

"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { ArrowLeft, Sparkles } from "lucide-react";
import WorkGallerySection from "../components/WorkGallerySection";
import WorkProjectCta from "../components/WorkProjectCta";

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

const STATS = [
  {
    value: "10+",
    label: "Featured Showcases",
    accent: "text-[#0b101d]",
  },
  {
    value: "100%",
    label: "Bespoke UI/UX Architecture",
    accent: "text-[#0077ff]",
  },
  {
    value: "Multi-Sector",
    label: "E-Commerce, B2B & Culture",
    accent: "text-[#00d2ff]",
  },
  {
    value: "Mobile-First",
    label: "Speed & Conversion Focus",
    accent: "text-[#0b44b8]",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <main
        className={`min-h-screen bg-white text-[#0b101d] ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-14">
          {/* Back Link */}
          <div className="mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b101d]/75 hover:text-[#0077ff] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>

          {/* Center Masthead */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0077ff]/10 border border-[#0077ff]/30 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077ff]">
                <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
                Featured Work Gallery
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.08] text-[#0b101d]">
              Crafted for Impact.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                }}
              >
                Engineered for Scalable Growth
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#0b101d]/75 max-w-2xl mx-auto leading-relaxed">
              Explore our curated showcase of 10 live client projects—spanning
              high-conversion e-commerce, global B2B industrial systems,
              international leadership councils, luxury brands, and creative arts
              studios.
            </p>
          </div>

          {/* 4 Stat Cards */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="bg-white rounded-xl p-5 text-center space-y-1.5 shadow-[0_10px_30px_rgba(11,16,29,0.08)] hover:shadow-[0_18px_42px_rgba(0,119,255,0.18)] transition duration-300"
              >
                <p
                  className={`text-2xl sm:text-[26px] font-extrabold tracking-tight ${stat.accent}`}
                >
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-[#0b101d]/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <WorkGallerySection />
      <WorkProjectCta />
    </>
  );
}