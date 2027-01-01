

// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   BookOpen,
//   ChevronDown,
//   Layers,
//   Sparkles,
// } from "lucide-react";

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

// interface PerspectiveMegaMenuProps {
//   isActive?: boolean;
//   onMenuOpenChange?: (open: boolean) => void;
// }

// const ARTICLES = [
//   {
//     tag: "ARTICLE",
//     readTime: "8 MIN READ",
//     title: "The Psychology Behind Festive & Peak-Season Campaigns",
//     summary: "Why demand spikes reward narrative clarity over discount noise.",
//     href: "/services/perspective/articles/peak-season-campaigns",
//   },
//   {
//     tag: "ARTICLE",
//     readTime: "6 MIN READ",
//     title: "Brand Narrative as Growth Moat for B2B Enterprises",
//     summary: "Packaging and pricing converge fast; editorial positioning compounds.",
//     href: "/services/perspective/articles/brand-narrative-moat",
//   },
// ];

// const PLAYBOOKS = [
//   {
//     tag: "PLAYBOOK",
//     readTime: "12 MIN READ",
//     title: "The Complete B2B Rebranding Playbook",
//     summary: "From visual system audits to board-level rollout without downtime.",
//     href: "/services/perspective/articles/b2b-rebranding-playbook",
//   },
//   {
//     tag: "PLAYBOOK",
//     readTime: "10 MIN READ",
//     title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//     summary: "Audio signal chains, multi-cam switching, and syndication.",
//     href: "/services/perspective/articles/executive-broadcast-guide",
//   },
// ];

// export default function PerspectiveMegaMenu({
//   isActive = false,
//   onMenuOpenChange,
// }: PerspectiveMegaMenuProps) {
//   const router = useRouter();
//   const [open, setOpen] = useState(false);
//   const [focusLane, setFocusLane] = useState<"all" | "articles" | "guides">("all");
//   const containerRef = useRef<HTMLDivElement>(null);
//   const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const setMenuState = (next: boolean) => {
//     setOpen(next);
//     onMenuOpenChange?.(next);
//   };

//   useEffect(() => {
//     const handleOutside = (e: MouseEvent) => {
//       if (
//         containerRef.current &&
//         !containerRef.current.contains(e.target as Node)
//       ) {
//         setMenuState(false);
//       }
//     };
//     const handleEsc = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setMenuState(false);
//     };
//     document.addEventListener("mousedown", handleOutside);
//     document.addEventListener("keydown", handleEsc);
//     return () => {
//       document.removeEventListener("mousedown", handleOutside);
//       document.removeEventListener("keydown", handleEsc);
//       if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
//     };
//   }, []);

//   const handleMouseEnter = () => {
//     if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
//     setMenuState(true);
//   };

//   const handleMouseLeave = () => {
//     closeTimerRef.current = setTimeout(() => {
//       setMenuState(false);
//     }, 150);
//   };

//   const navigateTo = (href: string) => {
//     setMenuState(false);
//     router.push(href);
//   };

//   return (
//     <div
//       ref={containerRef}
//       className={`relative ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* Hover opens menu; click goes to Perspective Hub */}
//       <button
//         type="button"
//         aria-expanded={open}
//         aria-haspopup="true"
//         onClick={() => navigateTo("/services/perspective")}
//         className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm text-sm font-semibold transition whitespace-nowrap border cursor-pointer ${
//           open
//             ? "bg-[#C85A32] text-[#EBE6DC] border-[#2B3E4A]/35"
//             : isActive
//               ? "bg-[#2B3E4A] text-[#EBE6DC] border-[#2B3E4A]"
//               : "bg-transparent text-[#2B3E4A]/85 border-transparent hover:text-[#2B3E4A] hover:border-[#2B3E4A]/20"
//         }`}
//       >
//         <span>DNPAS Techno Perspective</span>
//         <ChevronDown
//           className={`w-3.5 h-3.5 transition-transform duration-200 ${
//             open ? "rotate-180" : ""
//           }`}
//         />
//       </button>

//       {open && (
//         <div
//           role="region"
//           aria-label="DNPAS Techno Perspective Intelligence"
//           className="fixed left-1/2 -translate-x-1/2 top-[78px] w-[min(94vw,940px)] rounded-2xl bg-[#EBE6DC] text-[#2B3E4A] border border-[#2B3E4A]/25 z-50 overflow-hidden"
//         >
//           {/* Top Bar */}
//           <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[#FAF8F5] border-b border-[#2B3E4A]/15">
//             <div className="flex items-center gap-2.5">
//               <span className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-[#417D7A]/30 bg-[#417D7A]/10 text-[#417D7A]">
//                 <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
//               </span>
//               <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
//                 DNPAS Perspective Intelligence
//               </span>
//             </div>

//             <div className="flex items-center gap-1.5">
//               {(
//                 [
//                   { id: "all", label: "All Desk" },
//                   { id: "articles", label: "Articles" },
//                   { id: "guides", label: "Playbooks" },
//                 ] as const
//               ).map((tab) => (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => setFocusLane(tab.id)}
//                   className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
//                     focusLane === tab.id
//                       ? "bg-[#2B3E4A] text-[#EBE6DC] border-[#2B3E4A]"
//                       : "bg-transparent text-[#2B3E4A]/75 border-[#2B3E4A]/20 hover:border-[#417D7A]"
//                   }`}
//                 >
//                   {tab.label}
//                 </button>
//               ))}

//               <Link
//                 href="/services/perspective"
//                 onClick={() => setMenuState(false)}
//                 className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#417D7A] hover:text-[#C85A32] transition-colors"
//               >
//                 <span>Explore Perspective Hub</span>
//                 <ArrowUpRight className="w-3.5 h-3.5" />
//               </Link>
//             </div>
//           </div>

//           {/* 2-Column Editorial Ledger */}
//           <div
//             className={`grid grid-cols-1 ${
//               focusLane === "all"
//                 ? "md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#2B3E4A]/15"
//                 : "grid-cols-1"
//             }`}
//           >
//             {(focusLane === "all" || focusLane === "articles") && (
//               <div className="p-5 sm:p-6">
//                 <div className="flex items-center justify-between border-b border-[#2B3E4A]/15 pb-3 mb-3">
//                   <div className="flex items-center gap-2.5">
//                     <div className="w-8 h-8 rounded-lg border border-[#417D7A]/30 bg-[#417D7A]/10 flex items-center justify-center text-[#417D7A]">
//                       <BookOpen className="w-4 h-4" />
//                     </div>
//                     <div>
//                       <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B3E4A]">
//                         Articles &amp; Insights
//                       </h3>
//                       <p className="text-[11px] text-[#2B3E4A]/65">
//                         Deep Strategy &amp; Market Intelligence
//                       </p>
//                     </div>
//                   </div>
//                   <Link
//                     href="/services/perspective/articles"
//                     onClick={() => setMenuState(false)}
//                     className="text-xs font-bold text-[#C85A32] hover:underline whitespace-nowrap"
//                   >
//                     View all &gt;
//                   </Link>
//                 </div>

//                 <div className="divide-y divide-[#2B3E4A]/10">
//                   {ARTICLES.map((item) => (
//                     <button
//                       key={item.title}
//                       type="button"
//                       onClick={() => navigateTo(item.href)}
//                       className="w-full text-left block py-3 px-2.5 -mx-2.5 rounded-lg border border-transparent hover:border-[#417D7A]/35 hover:bg-[#FAF8F5] transition-colors group cursor-pointer"
//                     >
//                       <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#417D7A] mb-1">
//                         <span>{item.tag}</span>
//                         <span className="text-[#2B3E4A]/60">{item.readTime}</span>
//                       </div>
//                       <div className="flex items-start justify-between gap-3">
//                         <p className="text-sm font-bold text-[#2B3E4A] group-hover:text-[#C85A32] transition-colors leading-snug">
//                           {item.title}
//                         </p>
//                         <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#2B3E4A]/35 group-hover:text-[#C85A32] group-hover:translate-x-0.5 transition-all" />
//                       </div>
//                       <p className="text-xs text-[#2B3E4A]/70 mt-1 line-clamp-1">
//                         {item.summary}
//                       </p>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {(focusLane === "all" || focusLane === "guides") && (
//               <div className="p-5 sm:p-6">
//                 <div className="flex items-center justify-between border-b border-[#2B3E4A]/15 pb-3 mb-3">
//                   <div className="flex items-center gap-2.5">
//                     <div className="w-8 h-8 rounded-lg border border-[#C85A32]/30 bg-[#C85A32]/10 flex items-center justify-center text-[#C85A32]">
//                       <Layers className="w-4 h-4" />
//                     </div>
//                     <div>
//                       <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B3E4A]">
//                         Guides &amp; Resources
//                       </h3>
//                       <p className="text-[11px] text-[#2B3E4A]/65">
//                         Actionable Playbooks &amp; Templates
//                       </p>
//                     </div>
//                   </div>
//                   <Link
//                     href="/services/perspective/resources"
//                     onClick={() => setMenuState(false)}
//                     className="text-xs font-bold text-[#C85A32] hover:underline whitespace-nowrap"
//                   >
//                     View all &gt;
//                   </Link>
//                 </div>

//                 <div className="divide-y divide-[#2B3E4A]/10">
//                   {PLAYBOOKS.map((item) => (
//                     <button
//                       key={item.title}
//                       type="button"
//                       onClick={() => navigateTo(item.href)}
//                       className="w-full text-left block py-3 px-2.5 -mx-2.5 rounded-lg border border-transparent hover:border-[#C85A32]/35 hover:bg-[#FAF8F5] transition-colors group cursor-pointer"
//                     >
//                       <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#C85A32] mb-1">
//                         <span>{item.tag}</span>
//                         <span className="text-[#2B3E4A]/60">{item.readTime}</span>
//                       </div>
//                       <div className="flex items-start justify-between gap-3">
//                         <p className="text-sm font-bold text-[#2B3E4A] group-hover:text-[#417D7A] transition-colors leading-snug">
//                           {item.title}
//                         </p>
//                         <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#2B3E4A]/35 group-hover:text-[#417D7A] group-hover:translate-x-0.5 transition-all" />
//                       </div>
//                       <p className="text-xs text-[#2B3E4A]/70 mt-1 line-clamp-1">
//                         {item.summary}
//                       </p>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Bottom Index Strip */}
//           <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 bg-[#FAF8F5] border-t border-[#2B3E4A]/15 text-xs">
//             <div className="flex flex-wrap items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] text-[#2B3E4A]/75">
//               <span>Articles (4)</span>
//               <span>·</span>
//               <span>Industry Insights (4)</span>
//               <span>·</span>
//               <span>Guides (4)</span>
//               <span>·</span>
//               <span>Resources &amp; Kits (4)</span>
//             </div>
//             <Link
//               href="/services/perspective"
//               onClick={() => setMenuState(false)}
//               className="font-bold text-[#2B3E4A] underline hover:text-[#C85A32]"
//             >
//               All 16 Publications
//             </Link>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Layers,
  Sparkles,
} from "lucide-react";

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

interface PerspectiveMegaMenuProps {
  isActive?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
}

const ARTICLES = [
  {
    tag: "ARTICLE",
    readTime: "8 MIN READ",
    title: "The Psychology Behind Festive & Peak-Season Campaigns",
    summary: "Why demand spikes reward narrative clarity over discount noise.",
    href: "/services/perspective/articles/peak-season-campaigns",
  },
  {
    tag: "ARTICLE",
    readTime: "6 MIN READ",
    title: "Brand Narrative as Growth Moat for B2B Enterprises",
    summary: "Packaging and pricing converge fast; editorial positioning compounds.",
    href: "/services/perspective/articles/brand-narrative-moat",
  },
];

const PLAYBOOKS = [
  {
    tag: "PLAYBOOK",
    readTime: "12 MIN READ",
    title: "The Complete B2B Rebranding Playbook",
    summary: "From visual system audits to board-level rollout without downtime.",
    href: "/services/perspective/articles/b2b-rebranding-playbook",
  },
  {
    tag: "PLAYBOOK",
    readTime: "10 MIN READ",
    title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
    summary: "Audio signal chains, multi-cam switching, and syndication.",
    href: "/services/perspective/articles/executive-broadcast-guide",
  },
];

export default function PerspectiveMegaMenu({
  isActive = false,
  onMenuOpenChange,
}: PerspectiveMegaMenuProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [focusLane, setFocusLane] = useState<"all" | "articles" | "guides">("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setMenuState = (next: boolean) => {
    setOpen(next);
    onMenuOpenChange?.(next);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenuState(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuState(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMenuState(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setMenuState(false);
    }, 150);
  };

  const navigateTo = (href: string) => {
    setMenuState(false);
    router.push(href);
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Trigger */}
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => navigateTo("/services/perspective")}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-semibold transition whitespace-nowrap cursor-pointer ${
          open
            ? "bg-[#0077ff] text-white shadow-[0_0_18px_rgba(0,119,255,0.45)]"
            : isActive
            ? "bg-[#0077ff] text-white shadow-[0_0_18px_rgba(0,119,255,0.45)]"
            : "bg-transparent text-[#0b101d] hover:text-[#0077ff] hover:bg-[#0077ff]/10"
        }`}
      >
        <span>DNPAS Techno Perspective</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="region"
          aria-label="DNPAS Techno Perspective Intelligence"
          className="fixed left-1/2 -translate-x-1/2 top-[78px] w-[min(94vw,940px)] rounded-2xl bg-white text-[#0b101d] border border-[#0b101d]/10 shadow-[0_24px_65px_rgba(11,16,29,0.18)] z-50 overflow-hidden"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-[#f8f9fb] border-b border-[#0b101d]/10">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-[#0077ff]/30 bg-[#0077ff]/10 text-[#0077ff]">
                <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077ff]">
                DNPAS Perspective Intelligence
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Desk" },
                  { id: "articles", label: "Articles" },
                  { id: "guides", label: "Playbooks" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFocusLane(tab.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer ${
                    focusLane === tab.id
                      ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_4px_14px_rgba(0,119,255,0.35)]"
                      : "bg-white text-[#0b101d]/70 border-[#0b101d]/10 hover:border-[#0077ff]/50 hover:text-[#0077ff]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <Link
                href="/services/perspective"
                onClick={() => setMenuState(false)}
                className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#0077ff] hover:text-[#00d2ff] transition-colors"
              >
                <span>Explore Perspective Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 2-Column Editorial Ledger */}
          <div
            className={`grid grid-cols-1 ${
              focusLane === "all"
                ? "md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#0b101d]/10"
                : "grid-cols-1"
            }`}
          >
            {(focusLane === "all" || focusLane === "articles") && (
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#0b101d]/10 pb-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg border border-[#0077ff]/25 bg-[#0077ff]/10 flex items-center justify-center text-[#0077ff]">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b101d]">
                        Articles &amp; Insights
                      </h3>
                      <p className="text-[11px] text-[#0b101d]/60">
                        Deep Strategy &amp; Market Intelligence
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/services/perspective/articles"
                    onClick={() => setMenuState(false)}
                    className="text-xs font-bold text-[#0077ff] hover:text-[#00d2ff] whitespace-nowrap transition"
                  >
                    View all &gt;
                  </Link>
                </div>

                <div className="divide-y divide-[#0b101d]/10">
                  {ARTICLES.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      className="w-full text-left block py-3 px-2.5 -mx-2.5 rounded-lg border border-transparent hover:border-[#0077ff]/30 hover:bg-[#0077ff]/5 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#0077ff] mb-1">
                        <span>{item.tag}</span>
                        <span className="text-[#0b101d]/50">{item.readTime}</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold text-[#0b101d] group-hover:text-[#0077ff] transition-colors leading-snug">
                          {item.title}
                        </p>
                        <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#0b101d]/35 group-hover:text-[#0077ff] group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <p className="text-xs text-[#0b101d]/65 mt-1 line-clamp-1">
                        {item.summary}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {(focusLane === "all" || focusLane === "guides") && (
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#0b101d]/10 pb-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg border border-[#00d2ff]/30 bg-[#00d2ff]/10 flex items-center justify-center text-[#00d2ff]">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b101d]">
                        Guides &amp; Resources
                      </h3>
                      <p className="text-[11px] text-[#0b101d]/60">
                        Actionable Playbooks &amp; Templates
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/services/perspective/resources"
                    onClick={() => setMenuState(false)}
                    className="text-xs font-bold text-[#0077ff] hover:text-[#00d2ff] whitespace-nowrap transition"
                  >
                    View all &gt;
                  </Link>
                </div>

                <div className="divide-y divide-[#0b101d]/10">
                  {PLAYBOOKS.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      className="w-full text-left block py-3 px-2.5 -mx-2.5 rounded-lg border border-transparent hover:border-[#0077ff]/30 hover:bg-[#0077ff]/5 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#00d2ff] mb-1">
                        <span>{item.tag}</span>
                        <span className="text-[#0b101d]/50">{item.readTime}</span>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-bold text-[#0b101d] group-hover:text-[#0077ff] transition-colors leading-snug">
                          {item.title}
                        </p>
                        <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#0b101d]/35 group-hover:text-[#0077ff] group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <p className="text-xs text-[#0b101d]/65 mt-1 line-clamp-1">
                        {item.summary}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Index Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 bg-[#f8f9fb] border-t border-[#0b101d]/10 text-xs">
            <div className="flex flex-wrap items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] text-[#0b101d]/65">
              <span>Articles (4)</span>
              <span>·</span>
              <span>Industry Insights (4)</span>
              <span>·</span>
              <span>Guides (4)</span>
              <span>·</span>
              <span>Resources &amp; Kits (4)</span>
            </div>
            <Link
              href="/services/perspective"
              onClick={() => setMenuState(false)}
              className="font-bold text-[#0077ff] hover:text-[#00d2ff] transition"
            >
              All 16 Publications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}