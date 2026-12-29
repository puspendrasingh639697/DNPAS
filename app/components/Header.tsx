


// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   ArrowRight,
//   BarChart3,
//   ChevronDown,
//   Cpu,
//   Megaphone,
//   Scale,
//   Sparkles,
//   Users,
//   Video,
// } from "lucide-react";
// import PerspectiveMegaMenu from "./PerspectiveMegaMenu";
// // import PerspectiveMegaMenu from "./PerspectiveMegaMenu";

// const navLinks = [
//   { label: "Home", href: "/" },
//   { label: "About Us", href: "/about" },
//   { label: "DNPAS Techno Perspective", href: "/services/perspective" },
//   { label: "Our Work", href: "/our-work" },
//   { label: "Contact", href: "/contact" },
// ];

// const SERVICE_PILLARS = [
//   {
//     title: "Brand, Marketing & PR",
//     description: "Architecting memorable brand identities & growth.",
//     href: "/services/brand-marketing-pr",
//     Icon: Megaphone,
//     accent: "terracotta" as const,
//   },
//   {
//     title: "Media, Podcast & Production",
//     description: "Cinematic corporate films, commercial shoots & 4K.",
//     href: "/services/media-podcast-production",
//     Icon: Video,
//     accent: "teal" as const,
//   },
//   {
//     title: "People, HR & Organisation",
//     description: "Strategic recruitment pipelines, scalable culture.",
//     href: "/services/people-hr-organisation",
//     Icon: Users,
//     accent: "teal" as const,
//   },
//   {
//     title: "Finance, Accounting & CFO",
//     description: "Institutional bookkeeping, executive MIS & capital.",
//     href: "/services/finance-accounting-cfo",
//     Icon: BarChart3,
//     accent: "terracotta" as const,
//   },
//   {
//     title: "Legal, Compliance & IPO Readiness",
//     description: "Ironclad commercial contracts, statutory filings.",
//     href: "/services/legal-compliance-ipo-readiness",
//     Icon: Scale,
//     accent: "terracotta" as const,
//   },
//   {
//     title: "Technology, IT, AI & Cyber Security",
//     description: "Modern web & app platforms, automated workflows.",
//     href: "/services/technology-it-ai-cyber-security",
//     Icon: Cpu,
//     accent: "teal" as const,
//   },
// ];

// export default function Header() {
//   const pathname = usePathname();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const servicesRef = useRef<HTMLDivElement>(null);
//   const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const isServicesActive =
//     pathname.startsWith("/services") && pathname !== "/services/perspective";

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
//         setServicesOpen(false);
//       }
//     };
//     const handleEscape = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setServicesOpen(false);
//         setMobileOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("keydown", handleEscape);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("keydown", handleEscape);
//       if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
//     setServicesOpen(true);
//   };

//   const handleMouseLeave = () => {
//     closeTimerRef.current = setTimeout(() => {
//       setServicesOpen(false);
//     }, 120);
//   };

//   const linkClass = (href: string, activeOverride?: boolean) => {
//     const isActive = activeOverride ?? pathname === href;
//     return `px-3.5 py-1.5 rounded-sm text-sm font-medium transition whitespace-nowrap inline-flex items-center gap-1 ${
//       isActive
//         ? "bg-[var(--btn-bg)] text-[var(--btn-text)] shadow-sm"
//         : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/5"
//     }`;
//   };

//   return (
//     <header className="sticky top-0 z-50 w-full bg-[#417D7A]">
//       <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
//         {/* Left: Text Logo */}
//         <Link
//           href="/"
//           className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-main)] shrink-0"
//         >
//           DNPAS Techno
//         </Link>

//         {/* Center: Floating Pill Nav (Desktop) */}
//         <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-md bg-[var(--bg-pill)] border border-[var(--border-subtle)] shadow-sm">
//           <Link href="/" className={linkClass("/")}>
//             Home
//           </Link>
//           <Link href="/about" className={linkClass("/about")}>
//             About Us
//           </Link>

//           {/* Services Mega Menu */}
//           <div
//             ref={servicesRef}
//             className="relative"
//             onMouseEnter={handleMouseEnter}
//             onMouseLeave={handleMouseLeave}
//           >
//             <div className="inline-flex items-center">
//               <Link
//                 href="/services"
//                 onClick={() => setServicesOpen(false)}
//                 className={linkClass("/services", isServicesActive || servicesOpen)}
//               >
//                 <span>Services</span>
//               </Link>
//               <button
//                 type="button"
//                 aria-label="Toggle Services menu"
//                 aria-expanded={servicesOpen}
//                 aria-haspopup="menu"
//                 onClick={() => setServicesOpen((prev) => !prev)}
//                 className={`-ml-1 px-1.5 py-1.5 rounded-sm transition ${
//                   isServicesActive || servicesOpen
//                     ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
//                     : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
//                 }`}
//               >
//                 <ChevronDown
//                   className={`w-3.5 h-3.5 transition-transform duration-200 ${
//                     servicesOpen ? "rotate-180" : ""
//                   }`}
//                 />
//               </button>
//             </div>

//             {servicesOpen && (
//               <div
//                 role="menu"
//                 className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[700px] xl:w-[760px] z-50"
//               >
//                 <div
//                   className="rounded-3xl bg-[#FAF8F5] border border-[#2B3E4A]/15 shadow-[0_24px_65px_rgba(43,62,74,0.24)] overflow-hidden"
//                   style={{
//                     backgroundImage:
//                       "linear-gradient(to right, rgba(43, 62, 74, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.03) 1px, transparent 1px)",
//                     backgroundSize: "36px 36px",
//                   }}
//                 >
//                   <div className="px-6 py-4 bg-white/90 border-b border-[#2B3E4A]/10 flex items-center justify-between gap-4">
//                     <div className="flex items-center gap-2">
//                       <Sparkles className="w-4 h-4 text-[#C85A32]" />
//                       <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
//                         Integrated Service Architecture
//                       </span>
//                     </div>

//                     <Link
//                       href="/services"
//                       onClick={() => setServicesOpen(false)}
//                       className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#417D7A] hover:text-[#C85A32] transition"
//                     >
//                       <span>View All Overview</span>
//                       <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
//                     </Link>
//                   </div>

//                   <div className="p-4 sm:p-5 grid grid-cols-2 gap-2.5">
//                     {SERVICE_PILLARS.map((item) => {
//                       const Icon = item.Icon;
//                       const isTerracotta = item.accent === "terracotta";

//                       return (
//                         <Link
//                           key={item.title}
//                           href={item.href}
//                           role="menuitem"
//                           onClick={() => setServicesOpen(false)}
//                           className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/85 hover:bg-white border border-transparent hover:border-[#417D7A]/40 hover:shadow-[0_10px_24px_rgba(43,62,74,0.08)] transition duration-200"
//                         >
//                           <div
//                             className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition ${
//                               isTerracotta
//                                 ? "bg-[#C85A32]/10 border-[#C85A32]/20 text-[#C85A32] group-hover:bg-[#C85A32] group-hover:text-white"
//                                 : "bg-[#417D7A]/10 border-[#417D7A]/20 text-[#417D7A] group-hover:bg-[#417D7A] group-hover:text-white"
//                             }`}
//                           >
//                             <Icon className="w-4 h-4" />
//                           </div>

//                           <div className="min-w-0">
//                             <p className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#417D7A] transition truncate">
//                               {item.title}
//                             </p>
//                             <p className="mt-0.5 text-xs text-[#2B3E4A]/70 line-clamp-1">
//                               {item.description}
//                             </p>
//                           </div>
//                         </Link>
//                       );
//                     })}
//                   </div>

//                   <div className="px-6 py-3 bg-[#EBE6DC]/90 border-t border-[#2B3E4A]/10 flex items-center justify-between gap-2 text-xs">
//                     <span className="text-[#2B3E4A]/75 font-medium">
//                       One accountable partner across all 6 disciplines
//                     </span>
//                     <span className="font-extrabold text-[#2B3E4A]">
//                       DNPAS <span className="text-[#C85A32]">Architecture</span>
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           <PerspectiveMegaMenu
//             isActive={pathname?.startsWith("/services/perspective")}
//           />

//           {navLinks.slice(3).map((link) => (
//             <Link key={link.href} href={link.href} className={linkClass(link.href)}>
//               {link.label}
//             </Link>
//           ))}
//         </nav>

//         {/* Right: CTA Button (Desktop) */}
//         <div className="hidden lg:flex items-center shrink-0">
//           <Link
//             href="/contact"
//             className="inline-flex items-center px-5 py-2.5 bg-[#C85A32] rounded-md text-sm font-semibold text-[var(--btn-text)] shadow-md hover:opacity-95 transition whitespace-nowrap"
//           >
//             Book a Free Consultation
//           </Link>
//         </div>

//         {/* Mobile Toggle */}
//         <button
//           type="button"
//           onClick={() => setMobileOpen(!mobileOpen)}
//           aria-label="Toggle navigation"
//           className="lg:hidden px-3.5 py-2 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-main)]"
//         >
//           {mobileOpen ? "Close" : "Menu"}
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       {mobileOpen && (
//         <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 space-y-2">
//           <Link
//             href="/"
//             onClick={() => setMobileOpen(false)}
//             className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
//               pathname === "/"
//                 ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
//                 : "text-[var(--text-main)] hover:bg-white/5"
//             }`}
//           >
//             Home
//           </Link>

//           <Link
//             href="/about"
//             onClick={() => setMobileOpen(false)}
//             className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
//               pathname === "/about"
//                 ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
//                 : "text-[var(--text-main)] hover:bg-white/5"
//             }`}
//           >
//             About Us
//           </Link>

//           {/* Mobile Services Accordion */}
//           <div className="rounded-xl border border-[var(--border-subtle)] overflow-hidden">
//             <button
//               type="button"
//               onClick={() => setMobileServicesOpen((prev) => !prev)}
//               aria-expanded={mobileServicesOpen}
//               className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition ${
//                 isServicesActive
//                   ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
//                   : "text-[var(--text-main)] hover:bg-white/5"
//               }`}
//             >
//               <span>Services</span>
//               <ChevronDown
//                 className={`w-4 h-4 transition-transform ${
//                   mobileServicesOpen ? "rotate-180" : ""
//                 }`}
//               />
//             </button>

//             {mobileServicesOpen && (
//               <div className="bg-[#FAF8F5] text-[#2B3E4A] p-2 space-y-1">
//                 <Link
//                   href="/services"
//                   onClick={() => {
//                     setMobileServicesOpen(false);
//                     setMobileOpen(false);
//                   }}
//                   className="block px-3 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-[#417D7A] hover:bg-white"
//                 >
//                   View All Overview →
//                 </Link>
//                 {SERVICE_PILLARS.map((item) => (
//                   <Link
//                     key={item.title}
//                     href={item.href}
//                     onClick={() => {
//                       setMobileServicesOpen(false);
//                       setMobileOpen(false);
//                     }}
//                     className="block px-3 py-2 rounded-lg text-xs font-semibold hover:bg-white"
//                   >
//                     {item.title}
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {navLinks.slice(2).map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               onClick={() => setMobileOpen(false)}
//               className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
//                 pathname === link.href
//                   ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
//                   : "text-[var(--text-main)] hover:bg-white/5"
//               }`}
//             >
//               {link.label}
//             </Link>
//           ))}

//           <div className="pt-2">
//             <Link
//               href="/contact"
//               onClick={() => setMobileOpen(false)}
//               style={{
//                 backgroundImage:
//                   "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
//               }}
//               className="block w-full text-center px-5 py-3 rounded-full text-sm font-semibold text-[var(--btn-text)]"
//             >
//               Book a Free Consultation
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Cpu,
  Megaphone,
  Scale,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import PerspectiveMegaMenu from "./PerspectiveMegaMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "DNPAS Techno Perspective", href: "/services/perspective" },
  { label: "Our Work", href: "/our-work" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_PILLARS = [
  {
    title: "Brand, Marketing & PR",
    description: "Architecting memorable brand identities & growth.",
    href: "/services/brand-marketing-pr",
    Icon: Megaphone,
    accent: "terracotta" as const,
  },
  {
    title: "Media, Podcast & Production",
    description: "Cinematic corporate films, commercial shoots & 4K.",
    href: "/services/media-podcast-production",
    Icon: Video,
    accent: "teal" as const,
  },
  {
    title: "People, HR & Organisation",
    description: "Strategic recruitment pipelines, scalable culture.",
    href: "/services/people-hr-organisation",
    Icon: Users,
    accent: "teal" as const,
  },
  {
    title: "Finance, Accounting & CFO",
    description: "Institutional bookkeeping, executive MIS & capital.",
    href: "/services/finance-accounting-cfo",
    Icon: BarChart3,
    accent: "terracotta" as const,
  },
  {
    title: "Legal, Compliance & IPO Readiness",
    description: "Ironclad commercial contracts, statutory filings.",
    href: "/services/legal-compliance-ipo-readiness",
    Icon: Scale,
    accent: "terracotta" as const,
  },
  {
    title: "Technology, IT, AI & Cyber Security",
    description: "Modern web & app platforms, automated workflows.",
    href: "/services/technology-it-ai-cyber-security",
    Icon: Cpu,
    accent: "teal" as const,
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [perspectiveOpen, setPerspectiveOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isServicesActive =
    pathname.startsWith("/services") &&
    pathname !== "/services/perspective" &&
    !perspectiveOpen;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setPerspectiveOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setPerspectiveOpen(false);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const linkClass = (href: string, activeOverride?: boolean) => {
    const isActive = activeOverride ?? pathname === href;
    return `px-3.5 py-1.5 rounded-sm text-sm font-medium transition whitespace-nowrap inline-flex items-center gap-1 ${
      isActive
        ? "bg-[var(--btn-bg)] text-[var(--btn-text)] shadow-sm"
        : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/5"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#417D7A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Text Logo */}
        <Link
          href="/"
          className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-main)] shrink-0"
        >
          DNPAS Techno
        </Link>

        {/* Center: Floating Pill Nav (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-md bg-[var(--bg-pill)] border border-[var(--border-subtle)] shadow-sm">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={linkClass("/about")}>
            About Us
          </Link>

          {/* Services Mega Menu */}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="inline-flex items-center">
              <Link
                href="/services"
                onClick={() => setServicesOpen(false)}
                className={linkClass(
                  "/services",
                  isServicesActive || (servicesOpen && !perspectiveOpen)
                )}
              >
                <span>Services</span>
              </Link>
              <button
                type="button"
                aria-label="Toggle Services menu"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setPerspectiveOpen(false);
                  setServicesOpen((prev) => !prev);
                }}
                className={`-ml-1 px-1.5 py-1.5 rounded-sm transition ${
                  isServicesActive || (servicesOpen && !perspectiveOpen)
                    ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {servicesOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[700px] xl:w-[760px] z-50"
              >
                <div
                  className="rounded-3xl bg-[#FAF8F5] border border-[#2B3E4A]/15 shadow-[0_24px_65px_rgba(43,62,74,0.24)] overflow-hidden"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(43, 62, 74, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.03) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                >
                  <div className="px-6 py-4 bg-white/90 border-b border-[#2B3E4A]/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#C85A32]" />
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#417D7A]">
                        Integrated Service Architecture
                      </span>
                    </div>

                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#417D7A] hover:text-[#C85A32] transition"
                    >
                      <span>View All Overview</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-2 gap-2.5">
                    {SERVICE_PILLARS.map((item) => {
                      const Icon = item.Icon;
                      const isTerracotta = item.accent === "terracotta";

                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/85 hover:bg-white border border-transparent hover:border-[#417D7A]/40 hover:shadow-[0_10px_24px_rgba(43,62,74,0.08)] transition duration-200"
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition ${
                              isTerracotta
                                ? "bg-[#C85A32]/10 border-[#C85A32]/20 text-[#C85A32] group-hover:bg-[#C85A32] group-hover:text-white"
                                : "bg-[#417D7A]/10 border-[#417D7A]/20 text-[#417D7A] group-hover:bg-[#417D7A] group-hover:text-white"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#417D7A] transition truncate">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#2B3E4A]/70 line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="px-6 py-3 bg-[#EBE6DC]/90 border-t border-[#2B3E4A]/10 flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#2B3E4A]/75 font-medium">
                      One accountable partner across all 6 disciplines
                    </span>
                    <span className="font-extrabold text-[#2B3E4A]">
                      DNPAS <span className="text-[#C85A32]">Architecture</span>
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <PerspectiveMegaMenu
            isActive={pathname?.startsWith("/services/perspective")}
            onMenuOpenChange={(isOpen) => {
              setPerspectiveOpen(isOpen);
              if (isOpen) setServicesOpen(false);
            }}
          />

          {navLinks.slice(3).map((link) => (
            <Link key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: CTA Button (Desktop) */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center px-5 py-2.5 bg-[#C85A32] rounded-md text-sm font-semibold text-[var(--btn-text)] shadow-md hover:opacity-95 transition whitespace-nowrap"
          >
            Book a Free Consultation
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className="lg:hidden px-3.5 py-2 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-main)]"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
              pathname === "/"
                ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                : "text-[var(--text-main)] hover:bg-white/5"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
              pathname === "/about"
                ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                : "text-[var(--text-main)] hover:bg-white/5"
            }`}
          >
            About Us
          </Link>

          {/* Mobile Services Accordion */}
          <div className="rounded-xl border border-[var(--border-subtle)] overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium transition ${
                isServicesActive
                  ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                  : "text-[var(--text-main)] hover:bg-white/5"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="bg-[#FAF8F5] text-[#2B3E4A] p-2 space-y-1">
                <Link
                  href="/services"
                  onClick={() => {
                    setMobileServicesOpen(false);
                    setMobileOpen(false);
                  }}
                  className="block px-3 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-[#417D7A] hover:bg-white"
                >
                  View All Overview →
                </Link>
                {SERVICE_PILLARS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => {
                      setMobileServicesOpen(false);
                      setMobileOpen(false);
                    }}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold hover:bg-white"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                pathname === link.href
                  ? "bg-[var(--btn-bg)] text-[var(--btn-text)]"
                  : "text-[var(--text-main)] hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
              }}
              className="block w-full text-center px-5 py-3 rounded-full text-sm font-semibold text-[var(--btn-text)]"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}