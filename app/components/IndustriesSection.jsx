// import Link from "next/link";
// import { ArrowRight } from "lucide-react";

// const industries = [
//   {
//     name: "Real Estate",
//     icon: "/image/agreement.png",
//     href: "/industries/real-estate",
//   },
//   {
//     name: "E-commerce",
//     icon: "/image/ecommerce.png",
//     href: "/industries/ecommerce",
//   },
//   {
//     name: "Healthcare",
//     icon: "/image/protection.png",
//     href: "/industries/healthcare",
//   },
//   {
//     name: "Education",
//     icon: "/image/training.png",
//     href: "/industries/education",
//   },
//   {
//     name: "Fitness & Wellness",
//     icon: "/image/weightlifting.png",
//     href: "/industries/fitness-wellness",
//   },
//   {
//     name: "Food & Restaurant",
//     icon: "/image/fast-food.png",
//     href: "/industries/food-restaurant",
//   },
//   {
//     name: "Travel & Hospitality",
//     icon: "/image/travel-insurance.png",
//     href: "/industries/travel-hospitality",
//   },
//   {
//     name: "Fashion & Lifestyle",
//     icon: "/image/brand.png",
//     href: "/industries/fashion-lifestyle",
//   },
//   {
//     name: "SaaS & Tech",
//     icon: "/image/saas.png",
//     href: "/industries/saas-tech",
//   },
//   {
//     name: "Logistic",
//     icon: "/image/global.png",
//     href: "/industries/logistic",
//   },
// ];

// export default function IndustriesSection() {
//   return (
//     <section
//       id="industries"
//       className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
//       style={{
//         backgroundColor: "#EBE6DC",
//         backgroundImage:
//           "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
//         backgroundSize: "48px 48px",
//       }}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading */}
//         <div className="text-center max-w-4xl mx-auto">
//           <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C85A32]">
//             Who We Help
//           </span>

//           <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
//             Industries We{" "}
//             <span className="block mt-1 text-[#C85A32]">
//               Serve Across India &amp; Worldwide
//             </span>
//           </h1>

//           <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
//             Tailored advisory, compliance, branding, and growth systems built for
//             high-velocity sectors.
//           </p>
//         </div>

//         {/* Cards Grid */}
//         <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
//           {industries.map((item) => (
//             <Link
//               key={item.name}
//               href={item.href}
//               className="group rounded-xl bg-white hover:bg-[#417D7A] border border-[#2B3E4A]/12 hover:border-[#417D7A] px-6 py-8 shadow-[0_12px_35px_rgba(43,62,74,0.12)] hover:shadow-[0_22px_50px_rgba(65,125,122,0.32)] hover:-translate-y-1.5 transition duration-300 flex flex-col items-center justify-center text-center"
//             >
//               <div className="w-16 h-16 flex items-center justify-center bg-transparent">
//                 <img
//                   src={item.icon}
//                   alt={item.name}
//                   className="w-full h-full object-contain mix-blend-multiply group-hover:mix-blend-normal group-hover:brightness-0 group-hover:invert transition duration-300"
//                 />
//               </div>

//               <h2 className="mt-5 text-sm sm:text-base font-extrabold text-[#2B3E4A] group-hover:text-white transition-colors duration-300 tracking-tight">
//                 {item.name}
//               </h2>
//             </Link>
//           ))}
//         </div>

//         {/* CTA */}
//         <div className="mt-14 flex justify-center">
//           <Link
//             href="/contact-us"
//             className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#C85A32] hover:bg-[#417D7A] text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(200,90,50,0.28)] hover:shadow-[0_12px_30px_rgba(65,125,122,0.3)] transition duration-300"
//           >
//             <span>Discuss Your Industry Needs</span>
//             <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }


import Link from "next/link";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    name: "Real Estate",
    icon: "/image/agreement.png",
    href: "/industries/real-estate",
  },
  {
    name: "E-commerce",
    icon: "/image/ecommerce.png",
    href: "/industries/ecommerce",
  },
  {
    name: "Healthcare",
    icon: "/image/protection.png",
    href: "/industries/healthcare",
  },
  {
    name: "Education",
    icon: "/image/training.png",
    href: "/industries/education",
  },
  {
    name: "Fitness & Wellness",
    icon: "/image/weightlifting.png",
    href: "/industries/fitness-wellness",
  },
  {
    name: "Food & Restaurant",
    icon: "/image/fast-food.png",
    href: "/industries/food-restaurant",
  },
  {
    name: "Travel & Hospitality",
    icon: "/image/travel-insurance.png",
    href: "/industries/travel-hospitality",
  },
  {
    name: "Fashion & Lifestyle",
    icon: "/image/brand.png",
    href: "/industries/fashion-lifestyle",
  },
  {
    name: "SaaS & Tech",
    icon: "/image/saas.png",
    href: "/industries/saas-tech",
  },
  {
    name: "Logistic",
    icon: "/image/global.png",
    href: "/industries/logistic",
  },
];

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading — no top gap */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-2.5 rounded-md bg-[#0077ff]/10 border border-[#0077ff]/30 text-[12px] font-bold t uppercase text-[#0077ff]">
            Who We Help
          </span>

          <h1 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            Industries We{" "}
            <span
              className="block mt-1 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Serve Across India &amp; Worldwide
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            Tailored advisory, compliance, branding, and growth systems built for
            high-velocity sectors.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {industries.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative rounded-md  bg-white border border-[#0b101d]/10 px-6 py-8 shadow-[0_10px_30px_rgba(11,16,29,0.08)] hover:shadow-[0_18px_45px_rgba(0,119,255,0.28)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-center text-center overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              />

              <div className="relative z-10 flex flex-col items-center justify-center">
                <div className="w-16 h-16 flex items-center justify-center bg-transparent">
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:mix-blend-normal group-hover:brightness-0 group-hover:invert transition duration-300"
                  />
                </div>

                <h2 className="mt-5 text-sm sm:text-base font-semibold text-[#0b101d] group-hover:text-white transition-colors duration-300 tracking-tight">
                  {item.name}
                </h2>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-md text-white text-sm sm:text-base font-semibold shadow-[0_10px_28px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] hover:-translate-y-0.5 transition duration-300"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            <span>Discuss Your Industry Needs</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}