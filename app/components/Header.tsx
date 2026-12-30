

// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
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
//     accent: "cyan" as const,
//   },
//   {
//     title: "Media, Podcast & Production",
//     description: "Cinematic corporate films, commercial shoots & 4K.",
//     href: "/services/media-podcast-production",
//     Icon: Video,
//     accent: "aquamarine" as const,
//   },
//   {
//     title: "People, HR & Organisation",
//     description: "Strategic recruitment pipelines, scalable culture.",
//     href: "/services/people-hr-organisation",
//     Icon: Users,
//     accent: "aquamarine" as const,
//   },
//   {
//     title: "Finance, Accounting & CFO",
//     description: "Institutional bookkeeping, executive MIS & capital.",
//     href: "/services/finance-accounting-cfo",
//     Icon: BarChart3,
//     accent: "cyan" as const,
//   },
//   {
//     title: "Legal, Compliance & IPO Readiness",
//     description: "Ironclad commercial contracts, statutory filings.",
//     href: "/services/legal-compliance-ipo-readiness",
//     Icon: Scale,
//     accent: "cyan" as const,
//   },
//   {
//     title: "Technology, IT, AI & Cyber Security",
//     description: "Modern web & app platforms, automated workflows.",
//     href: "/services/technology-it-ai-cyber-security",
//     Icon: Cpu,
//     accent: "aquamarine" as const,
//   },
// ];

// export default function Header() {
//   const pathname = usePathname();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [perspectiveOpen, setPerspectiveOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const servicesRef = useRef<HTMLDivElement>(null);
//   const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const isServicesActive =
//     pathname.startsWith("/services") &&
//     pathname !== "/services/perspective" &&
//     !perspectiveOpen;

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 40);
//     };
//     handleScroll();
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   useEffect(() => {
//     const handleClickOutside = (e: MouseEvent) => {
//       if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
//         setServicesOpen(false);
//       }
//     };
//     const handleEscape = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setServicesOpen(false);
//         setPerspectiveOpen(false);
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
//     setPerspectiveOpen(false);
//     setServicesOpen(true);
//   };

//   const handleMouseLeave = () => {
//     closeTimerRef.current = setTimeout(() => {
//       setServicesOpen(false);
//     }, 120);
//   };

//   const linkClass = (href: string, activeOverride?: boolean) => {
//     const isActive = activeOverride ?? pathname === href;
//     return `px-4 py-2 rounded-md text-[15px] font-semibold tracking-wide font-[var(--font-poppins)] transition whitespace-nowrap inline-flex items-center gap-1.5 ${
//       isActive
//         ? isScrolled
//           ? "bg-[#0077ff] text-white shadow-[0_0_18px_rgba(0,119,255,0.45)]"
//           : "bg-white/15 text-white border border-white/25"
//         : isScrolled
//         ? "text-[#0b101d] hover:text-[#0077ff] hover:bg-[#0077ff]/10"
//         : "text-white hover:text-[#33ffd1] hover:bg-white/10"
//     }`;
//   };

//   return (
//     <header
//       className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 font-[var(--font-poppins)] ${
//         isScrolled
//           ? "bg-white/95 backdrop-blur-md border-b border-[#0b101d]/10 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
//           : "bg-transparent border-b border-transparent"
//       }`}
//     >
//       <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
//         {/* Left: Full-Cover Logo */}
//         <Link
//           href="/"
//           className="flex items-center shrink-0"
//           aria-label="DNPAS Techno Home"
//         >
//           <span
//             className={`relative block w-40 h-12 sm:w-48 sm:h-14 overflow-hidden rounded-md transition ${
//               isScrolled ? "" : "bg-white/90 p-1"
//             }`}
//           >
//             <Image
//               src="/image/logo1.jpg"
//               alt="DNPAS Techno Logo"
//               fill
//               sizes="192px"
//               unoptimized
//               className="object-cover"
//               priority
//             />
//           </span>
//         </Link>

//         {/* Center: Nav */}
//         <nav className="hidden lg:flex items-center gap-1">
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
//                 className={linkClass(
//                   "/services",
//                   isServicesActive || (servicesOpen && !perspectiveOpen)
//                 )}
//               >
//                 <span>Services</span>
//               </Link>
//               <button
//                 type="button"
//                 aria-label="Toggle Services menu"
//                 aria-expanded={servicesOpen}
//                 aria-haspopup="menu"
//                 onClick={() => {
//                   setPerspectiveOpen(false);
//                   setServicesOpen((prev) => !prev);
//                 }}
//                 className={`-ml-1 px-1.5 py-1.5 rounded-md transition font-[var(--font-poppins)] ${
//                   isServicesActive || (servicesOpen && !perspectiveOpen)
//                     ? "bg-[#0077ff] text-white"
//                     : isScrolled
//                     ? "text-[#0b101d] hover:text-[#0077ff]"
//                     : "text-white hover:text-[#00d2ff]"
//                 }`}
//               >
//                 <ChevronDown
//                   className={`w-4 h-4 transition-transform duration-200 ${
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
//                 <div className="rounded-3xl bg-[#0b101d] border border-[#0077ff]/40 shadow-[0_24px_65px_rgba(0,210,255,0.25)] overflow-hidden font-[var(--font-poppins)]">
//                   <div className="px-6 py-4 bg-[#0b44b8]/25 border-b border-[#0077ff]/25 flex items-center justify-between gap-4">
//                     <div className="flex items-center gap-2">
//                       <Sparkles className="w-4 h-4 text-[#33ffd1]" />
//                       <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00d2ff]">
//                         Integrated Service Architecture
//                       </span>
//                     </div>

//                     <Link
//                       href="/services"
//                       onClick={() => setServicesOpen(false)}
//                       className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#33ffd1] hover:text-[#00d2ff] transition"
//                     >
//                       <span>View All Overview</span>
//                       <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
//                     </Link>
//                   </div>

//                   <div className="p-4 sm:p-5 grid grid-cols-2 gap-3">
//                     {SERVICE_PILLARS.map((item) => {
//                       const Icon = item.Icon;
//                       const isCyan = item.accent === "cyan";

//                       return (
//                         <Link
//                           key={item.title}
//                           href={item.href}
//                           role="menuitem"
//                           onClick={() => setServicesOpen(false)}
//                           className="group flex items-start gap-3.5 p-4 rounded-2xl bg-[#0b44b8]/10 hover:bg-[#0b44b8]/25 border border-[#0077ff]/20 hover:border-[#00d2ff]/60 transition duration-200"
//                         >
//                           <div
//                             className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition ${
//                               isCyan
//                                 ? "bg-[#00d2ff]/10 border-[#00d2ff]/30 text-[#00d2ff] group-hover:bg-[#00d2ff] group-hover:text-[#0b101d]"
//                                 : "bg-[#33ffd1]/10 border-[#33ffd1]/30 text-[#33ffd1] group-hover:bg-[#33ffd1] group-hover:text-[#0b101d]"
//                             }`}
//                           >
//                             <Icon className="w-4 h-4" />
//                           </div>

//                           <div className="min-w-0">
//                             <p className="text-[15px] font-bold text-white group-hover:text-[#00d2ff] transition truncate">
//                               {item.title}
//                             </p>
//                             <p className="mt-1 text-[13px] text-white/70 leading-snug line-clamp-1">
//                               {item.description}
//                             </p>
//                           </div>
//                         </Link>
//                       );
//                     })}
//                   </div>

//                   <div className="px-6 py-3 bg-[#0b44b8]/20 border-t border-[#0077ff]/25 flex items-center justify-between gap-2 text-[13px]">
//                     <span className="text-white/75 font-medium">
//                       One accountable partner across all 6 disciplines
//                     </span>
//                     <span className="font-extrabold text-white">
//                       DNPAS <span className="text-[#33ffd1]">Architecture</span>
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           <PerspectiveMegaMenu
//             isActive={pathname?.startsWith("/services/perspective")}
//             onMenuOpenChange={(isOpen) => {
//               setPerspectiveOpen(isOpen);
//               if (isOpen) setServicesOpen(false);
//             }}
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
//             className={`inline-flex items-center px-5 py-2.5 rounded-md text-[15px] font-semibold transition whitespace-nowrap font-[var(--font-poppins)] ${
//               isScrolled
//                 ? "text-white bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] shadow-[0_0_22px_rgba(0,210,255,0.4)] hover:shadow-[0_0_32px_rgba(51,255,209,0.55)]"
//                 : "text-white bg-[#0077ff] hover:bg-[#00d2ff] shadow-[0_8px_24px_rgba(0,119,255,0.45)]"
//             }`}
//           >
//             Book a Free Consultation
//           </Link>
//         </div>

//         {/* Mobile Toggle */}
//         <button
//           type="button"
//           onClick={() => setMobileOpen(!mobileOpen)}
//           aria-label="Toggle navigation"
//           className={`lg:hidden px-3.5 py-2 rounded-xl text-sm font-medium transition font-[var(--font-poppins)] ${
//             isScrolled
//               ? "bg-[#0b101d] text-white"
//               : "bg-white/15 border border-white/30 text-white backdrop-blur-sm"
//           }`}
//         >
//           {mobileOpen ? "Close" : "Menu"}
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       {mobileOpen && (
//         <div className="lg:hidden border-t border-[#0077ff]/25 bg-[#0b101d] px-4 py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto font-[var(--font-poppins)]">
//           <Link
//             href="/"
//             onClick={() => setMobileOpen(false)}
//             className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
//               pathname === "/"
//                 ? "bg-[#0077ff] text-white"
//                 : "text-white hover:bg-[#0077ff]/15"
//             }`}
//           >
//             Home
//           </Link>

//           <Link
//             href="/about"
//             onClick={() => setMobileOpen(false)}
//             className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
//               pathname === "/about"
//                 ? "bg-[#0077ff] text-white"
//                 : "text-white hover:bg-[#0077ff]/15"
//             }`}
//           >
//             About Us
//           </Link>

//           {/* Mobile Services Accordion */}
//           <div className="rounded-xl border border-[#0077ff]/30 overflow-hidden">
//             <button
//               type="button"
//               onClick={() => setMobileServicesOpen((prev) => !prev)}
//               aria-expanded={mobileServicesOpen}
//               className={`w-full flex items-center justify-between px-3.5 py-2.5 text-[15px] font-medium transition ${
//                 isServicesActive
//                   ? "bg-[#0077ff] text-white"
//                   : "text-white hover:bg-[#0077ff]/15"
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
//               <div className="bg-[#0b44b8]/15 p-2 space-y-1">
//                 <Link
//                   href="/services"
//                   onClick={() => {
//                     setMobileServicesOpen(false);
//                     setMobileOpen(false);
//                   }}
//                   className="block px-3 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-[#00d2ff] hover:bg-[#0077ff]/20"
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
//                     className="block px-3 py-2 rounded-lg text-[13px] font-semibold text-white hover:bg-[#0077ff]/20 hover:text-[#33ffd1]"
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
//               className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
//                 pathname === link.href
//                   ? "bg-[#0077ff] text-white"
//                   : "text-white hover:bg-[#0077ff]/15"
//               }`}
//             >
//               {link.label}
//             </Link>
//           ))}

//           <div className="pt-2">
//             <Link
//               href="/contact"
//               onClick={() => setMobileOpen(false)}
//               className="block w-full text-center px-5 py-3 rounded-full text-[15px] font-semibold text-white bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.4)]"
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
import Image from "next/image";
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
    accent: "cyan" as const,
  },
  {
    title: "Media, Podcast & Production",
    description: "Cinematic corporate films, commercial shoots & 4K.",
    href: "/services/media-podcast-production",
    Icon: Video,
    accent: "aquamarine" as const,
  },
  {
    title: "People, HR & Organisation",
    description: "Strategic recruitment pipelines, scalable culture.",
    href: "/services/people-hr-organisation",
    Icon: Users,
    accent: "aquamarine" as const,
  },
  {
    title: "Finance, Accounting & CFO",
    description: "Institutional bookkeeping, executive MIS & capital.",
    href: "/services/finance-accounting-cfo",
    Icon: BarChart3,
    accent: "cyan" as const,
  },
  {
    title: "Legal, Compliance & IPO Readiness",
    description: "Ironclad commercial contracts, statutory filings.",
    href: "/services/legal-compliance-ipo-readiness",
    Icon: Scale,
    accent: "cyan" as const,
  },
  {
    title: "Technology, IT, AI & Cyber Security",
    description: "Modern web & app platforms, automated workflows.",
    href: "/services/technology-it-ai-cyber-security",
    Icon: Cpu,
    accent: "aquamarine" as const,
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [perspectiveOpen, setPerspectiveOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ✅ Home par top transparent; About/baaki pages par hamesha white
  const isHome = pathname === "/";
  const solidHeader = !isHome || isScrolled;

  const isServicesActive =
    pathname.startsWith("/services") &&
    pathname !== "/services/perspective" &&
    !perspectiveOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    return `px-4 py-2 rounded-md text-[15px] font-semibold tracking-wide font-[var(--font-poppins)] transition whitespace-nowrap inline-flex items-center gap-1.5 ${
      isActive
        ? solidHeader
          ? "bg-[#0077ff] text-white shadow-[0_0_18px_rgba(0,119,255,0.45)]"
          : "bg-white/15 text-white border border-white/25"
        : solidHeader
        ? "text-[#0b101d] hover:text-[#0077ff] hover:bg-[#0077ff]/10"
        : "text-white hover:text-[#33ffd1] hover:bg-white/10"
    }`;
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 font-[var(--font-poppins)] ${
        solidHeader
          ? "bg-white/95 backdrop-blur-md border-b border-[#0b101d]/10 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="DNPAS Techno Home">
          <span
            className={`relative block w-40 h-12 sm:w-48 sm:h-14 overflow-hidden rounded-md transition ${
              solidHeader ? "" : "bg-white/90 p-1"
            }`}
          >
            <Image
              src="/image/logo1.jpg"
              alt="DNPAS Techno Logo"
              fill
              sizes="192px"
              unoptimized
              className="object-cover"
              priority
            />
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={linkClass("/about")}>
            About Us
          </Link>

          {/* Services */}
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
                className={`-ml-1 px-1.5 py-1.5 rounded-md transition font-[var(--font-poppins)] ${
                  isServicesActive || (servicesOpen && !perspectiveOpen)
                    ? "bg-[#0077ff] text-white"
                    : solidHeader
                    ? "text-[#0b101d] hover:text-[#0077ff]"
                    : "text-white hover:text-[#00d2ff]"
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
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
                <div className="rounded-3xl bg-[#0b101d] border border-[#0077ff]/40 shadow-[0_24px_65px_rgba(0,210,255,0.25)] overflow-hidden font-[var(--font-poppins)]">
                  <div className="px-6 py-4 bg-[#0b44b8]/25 border-b border-[#0077ff]/25 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#33ffd1]" />
                      <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#00d2ff]">
                        Integrated Service Architecture
                      </span>
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#33ffd1] hover:text-[#00d2ff] transition"
                    >
                      <span>View All Overview</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-2 gap-3">
                    {SERVICE_PILLARS.map((item) => {
                      const Icon = item.Icon;
                      const isCyan = item.accent === "cyan";
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-3.5 p-4 rounded-2xl bg-[#0b44b8]/10 hover:bg-[#0b44b8]/25 border border-[#0077ff]/20 hover:border-[#00d2ff]/60 transition duration-200"
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition ${
                              isCyan
                                ? "bg-[#00d2ff]/10 border-[#00d2ff]/30 text-[#00d2ff] group-hover:bg-[#00d2ff] group-hover:text-[#0b101d]"
                                : "bg-[#33ffd1]/10 border-[#33ffd1]/30 text-[#33ffd1] group-hover:bg-[#33ffd1] group-hover:text-[#0b101d]"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[15px] font-bold text-white group-hover:text-[#00d2ff] transition truncate">
                              {item.title}
                            </p>
                            <p className="mt-1 text-[13px] text-white/70 leading-snug line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="px-6 py-3 bg-[#0b44b8]/20 border-t border-[#0077ff]/25 flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-white/75 font-medium">
                      One accountable partner across all 6 disciplines
                    </span>
                    <span className="font-extrabold text-white">
                      DNPAS <span className="text-[#33ffd1]">Architecture</span>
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

        {/* CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className={`inline-flex items-center px-5 py-2.5 rounded-md text-[15px] font-semibold transition whitespace-nowrap font-[var(--font-poppins)] ${
              solidHeader
                ? "text-white bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] shadow-[0_0_22px_rgba(0,210,255,0.4)] hover:shadow-[0_0_32px_rgba(51,255,209,0.55)]"
                : "text-white bg-[#0077ff] hover:bg-[#00d2ff] shadow-[0_8px_24px_rgba(0,119,255,0.45)]"
            }`}
          >
            Book a Free Consultation
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
          className={`lg:hidden px-3.5 py-2 rounded-xl text-sm font-medium transition font-[var(--font-poppins)] ${
            solidHeader
              ? "bg-[#0b101d] text-white"
              : "bg-white/15 border border-white/30 text-white backdrop-blur-sm"
          }`}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0077ff]/25 bg-[#0b101d] px-4 py-4 space-y-2 max-h-[calc(100vh-5rem)] overflow-y-auto font-[var(--font-poppins)]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
              pathname === "/" ? "bg-[#0077ff] text-white" : "text-white hover:bg-[#0077ff]/15"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
              pathname === "/about" ? "bg-[#0077ff] text-white" : "text-white hover:bg-[#0077ff]/15"
            }`}
          >
            About Us
          </Link>

          <div className="rounded-xl border border-[#0077ff]/30 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              aria-expanded={mobileServicesOpen}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-[15px] font-medium transition ${
                isServicesActive ? "bg-[#0077ff] text-white" : "text-white hover:bg-[#0077ff]/15"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="bg-[#0b44b8]/15 p-2 space-y-1">
                <Link
                  href="/services"
                  onClick={() => {
                    setMobileServicesOpen(false);
                    setMobileOpen(false);
                  }}
                  className="block px-3 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-[#00d2ff] hover:bg-[#0077ff]/20"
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
                    className="block px-3 py-2 rounded-lg text-[13px] font-semibold text-white hover:bg-[#0077ff]/20 hover:text-[#33ffd1]"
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
              className={`block px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition ${
                pathname === link.href ? "bg-[#0077ff] text-white" : "text-white hover:bg-[#0077ff]/15"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-full text-[15px] font-semibold text-white bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              Book a Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}