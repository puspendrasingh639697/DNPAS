// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// import {
//   ArrowRight,
//   Clock,
//   Search,
//   SlidersHorizontal,
//   Sparkles,
//   X,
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

// type SortOrder = "newest" | "read-desc" | "read-asc";

// export interface SpotlightPublication {
//   id: string;
//   slug: string;
//   title: string;
//   subtitle: string;
//   category: string;
//   readMinutes: number;
//   dateLabel: string;
//   publishedOrder: number;
//   authorCouncil: string;
//   practiceLine: string;
//   featured: boolean;
//   keyPoints: string[];
//   briefBody: string;
// }

// const SPOTLIGHT_ITEMS: SpotlightPublication[] = [
//   {
//     id: "pub-01",
//     slug: "peak-season-campaigns",
//     title: "The Psychology Behind Festive & Peak-Season Campaigns",
//     subtitle:
//       "How emotions, storytelling, nostalgia, and structured narrative cadence drive high-intent festive buying decisions.",
//     category: "Brand Strategy & Narrative",
//     readMinutes: 8,
//     dateLabel: "November 2026",
//     publishedOrder: 100,
//     authorCouncil: "DNPAS Brand Council",
//     practiceLine: "Brand Narrative & Consumer Psychology Practice",
//     featured: true,
//     keyPoints: [
//       "Lock core campaign narratives 6 weeks before peak auction spikes.",
//       "Pair founder-led proof points with clear category positioning.",
//       "Avoid margin-eroding discounts by anchoring on trust & delivery.",
//     ],
//     briefBody:
//       "Peak-season buying is rarely won on price alone. Enterprise and D2C buyers look for verifiable reliability, cultural resonance, and zero-friction fulfillment when budgets peak.",
//   },
//   {
//     id: "pub-02",
//     slug: "ai-workflow-benchmarks",
//     title: "AI Workflow Benchmarks for Mid-Market Operations",
//     subtitle:
//       "Where internal copilots cut cycle times across support, MIS, and QA — and where human sign-off stays non-negotiable.",
//     category: "Performance & AI",
//     readMinutes: 7,
//     dateLabel: "October 2026",
//     publishedOrder: 90,
//     authorCouncil: "DNPAS Systems Desk",
//     practiceLine: "Applied AI & Automation Practice",
//     featured: false,
//     keyPoints: [
//       "Automate triage, tagging, and draft summaries first.",
//       "Keep deterministic validation on billing and compliance exports.",
//     ],
//     briefBody:
//       "High-performing teams treat AI as an execution layer inside existing SOPs rather than bolting on disconnected chat wrappers.",
//   },
//   {
//     id: "pub-03",
//     slug: "executive-broadcast-guide",
//     title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//     subtitle:
//       "Multi-cam signal chains, acoustic discipline, and episode-to-brief repurposing for founders and advisory teams.",
//     category: "Video & Podcasts",
//     readMinutes: 10,
//     dateLabel: "September 2026",
//     publishedOrder: 80,
//     authorCouncil: "DNPAS Broadcast Desk",
//     practiceLine: "Media, Podcast & Production Practice",
//     featured: false,
//     keyPoints: [
//       "Prioritize room treatment and isolated mic chains before lens upgrades.",
//       "Convert each long-form recording into executive memos and clips.",
//     ],
//     briefBody:
//       "Consistent studio mastering turns leadership conversations into a durable inbound asset library.",
//   },
//   {
//     id: "pub-04",
//     slug: "nextjs-edge-release-standard",
//     title: "Next.js Edge Release & Core Web Vitals Checklist",
//     subtitle:
//       "Zero-shadow UI tokens, route-level caching, and pre-ship verification for commercial Next.js deployments.",
//     category: "Web Architecture & SEO",
//     readMinutes: 6,
//     dateLabel: "August 2026",
//     publishedOrder: 70,
//     authorCouncil: "DNPAS Engineering Guild",
//     practiceLine: "Platform & Edge Architecture Practice",
//     featured: false,
//     keyPoints: [
//       "Verify canonical metadata, sitemaps, and font variables before merge.",
//       "Keep interactive filters client-scoped with instant reset states.",
//     ],
//     briefBody:
//       "Clean architecture prevents layout shifts, reduces bundle bloat, and keeps multi-pillar navigation predictable.",
//   },
//   {
//     id: "pub-05",
//     slug: "ipo-statutory-hygiene",
//     title: "IPO Readiness & Statutory Hygiene for Scaling Firms",
//     subtitle:
//       "Closing governance, contract, and MIS data-room gaps well ahead of institutional diligence.",
//     category: "Compliance & Risk",
//     readMinutes: 12,
//     dateLabel: "July 2026",
//     publishedOrder: 60,
//     authorCouncil: "DNPAS Governance Desk",
//     practiceLine: "Legal, Compliance & Advisory Practice",
//     featured: false,
//     keyPoints: [
//       "Standardize monthly close checklists and board minute archives.",
//       "Audit IP assignments and related-party disclosures early.",
//     ],
//     briefBody:
//       "Institutional readiness compounds valuation multiples when governance is treated as an operating habit.",
//   },
// ];

// const CATEGORIES = [
//   "All",
//   "Performance & AI",
//   "Brand Strategy & Narrative",
//   "Video & Podcasts",
//   "Web Architecture & SEO",
//   "Compliance & Risk",
// ] as const;

// export default function PerspectiveSpotlightSection() {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState<string>("All");
//   const [sortBy, setSortBy] = useState<SortOrder>("newest");
//   const [readerItem, setReaderItem] = useState<SpotlightPublication | null>(null);

//   const filteredItems = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     const list = SPOTLIGHT_ITEMS.filter((item) => {
//       const matchesCat = category === "All" || item.category === category;
//       const matchesQuery =
//         !q ||
//         item.title.toLowerCase().includes(q) ||
//         item.subtitle.toLowerCase().includes(q) ||
//         item.category.toLowerCase().includes(q);
//       return matchesCat && matchesQuery;
//     });

//     return [...list].sort((a, b) => {
//       if (sortBy === "read-desc") return b.readMinutes - a.readMinutes;
//       if (sortBy === "read-asc") return a.readMinutes - b.readMinutes;
//       return b.publishedOrder - a.publishedOrder;
//     });
//   }, [query, category, sortBy]);

//   const spotlight =
//     filteredItems.find((item) => item.featured) ?? filteredItems[0] ?? null;

//   return (
//     <section
//       className={`w-full bg-[#EBE6DC] text-[#2B3E4A] py-10 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
//     >
//       <div className="max-w-7xl mx-auto space-y-8">
//         {/* Search + Sort + Category Filter Bar */}
//         <div className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-4 sm:p-5 space-y-4">
//           <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
//             <div className="relative flex-1">
//               <Search className="w-4 h-4 text-[#2B3E4A]/55 absolute left-3.5 top-1/2 -translate-y-1/2" />
//               <input
//                 type="text"
//                 value={query}
//                 onChange={(e) => setQuery(e.target.value)}
//                 placeholder="Search articles, insights, playbooks, frameworks..."
//                 className="w-full pl-10 pr-4 py-2.5 bg-[#EBE6DC]/50 border border-[#2B3E4A]/20 rounded-lg text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/50 outline-none focus:border-[#417D7A]"
//               />
//             </div>

//             <div className="flex items-center gap-2 shrink-0">
//               <SlidersHorizontal className="w-4 h-4 text-[#417D7A] hidden sm:block" />
//               <label htmlFor="perspective-sort" className="sr-only">
//                 Sort publications
//               </label>
//               <select
//                 id="perspective-sort"
//                 value={sortBy}
//                 onChange={(e) => setSortBy(e.target.value as SortOrder)}
//                 className="px-3.5 py-2.5 bg-[#EBE6DC]/50 border border-[#2B3E4A]/20 rounded-lg text-xs font-bold text-[#2B3E4A] outline-none focus:border-[#417D7A] cursor-pointer"
//               >
//                 <option value="newest">Sort: Newest First</option>
//                 <option value="read-desc">Sort: Longest Read</option>
//                 <option value="read-asc">Sort: Quickest Read</option>
//               </select>
//             </div>
//           </div>

//           <div className="flex flex-wrap items-center gap-2 pt-1">
//             <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#2B3E4A]/60 mr-1">
//               Category:
//             </span>
//             {CATEGORIES.map((cat) => {
//               const active = category === cat;
//               return (
//                 <button
//                   key={cat}
//                   type="button"
//                   onClick={() => setCategory(cat)}
//                   className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
//                     active
//                       ? "bg-[#2B3E4A] text-[#EBE6DC] border-[#2B3E4A]"
//                       : "bg-[#EBE6DC]/60 text-[#2B3E4A]/80 border-[#2B3E4A]/15 hover:border-[#417D7A]"
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Featured Spotlight Card (Flat Border-Only Architecture) */}
//         {spotlight ? (
//           <article className="bg-[#2B3E4A] text-[#EBE6DC] border border-[#2B3E4A] rounded-2xl p-6 sm:p-10">
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//               <div className="lg:col-span-7 space-y-5">
//                 <div className="flex flex-wrap items-center gap-2.5 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider">
//                   <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#C85A32] text-[#EBE6DC] border border-[#EBE6DC]/20">
//                     <Sparkles className="w-3.5 h-3.5" />
//                     Featured Spotlight
//                   </span>
//                   <span className="px-3 py-1 rounded-sm bg-[#417D7A]/30 text-[#EBE6DC] border border-[#EBE6DC]/20">
//                     {spotlight.category}
//                   </span>
//                   <span className="inline-flex items-center gap-1 text-[#EBE6DC]/75">
//                     <Clock className="w-3.5 h-3.5" />
//                     {spotlight.readMinutes} min read
//                   </span>
//                 </div>

//                 <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-[#EBE6DC]">
//                   {spotlight.title}
//                 </h2>

//                 <p className="text-sm sm:text-base text-[#EBE6DC]/80 leading-relaxed max-w-2xl">
//                   {spotlight.subtitle}
//                 </p>

//                 <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EBE6DC]/15">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 rounded-full bg-[#417D7A] border border-[#EBE6DC]/25 flex items-center justify-center font-[family-name:var(--font-mono)] text-xs font-bold text-[#EBE6DC] shrink-0">
//                       DN
//                     </div>
//                     <div>
//                       <p className="text-sm font-bold text-[#EBE6DC]">
//                         {spotlight.authorCouncil}
//                       </p>
//                       <p className="text-xs text-[#EBE6DC]/65">
//                         {spotlight.practiceLine} · {spotlight.dateLabel}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => setReaderItem(spotlight)}
//                     className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#417D7A] hover:bg-[#C85A32] text-[#EBE6DC] text-sm font-bold border border-[#EBE6DC]/20 transition-colors cursor-pointer shrink-0"
//                   >
//                     <span>Read Full Publication</span>
//                     <ArrowRight className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>

//               {/* Right Editorial Index Frame */}
//               <div className="lg:col-span-5">
//                 <div className="bg-[#EBE6DC] text-[#2B3E4A] border border-[#EBE6DC]/30 rounded-xl p-5 sm:p-6 space-y-4">
//                   <div className="flex items-center justify-between border-b border-[#2B3E4A]/20 pb-3">
//                     <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
//                       Briefing Ledger
//                     </span>
//                     <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#C85A32]">
//                       {filteredItems.length} Indexed
//                     </span>
//                   </div>

//                   <div className="divide-y divide-[#2B3E4A]/15">
//                     {filteredItems.slice(0, 3).map((item, idx) => (
//                       <button
//                         key={item.id}
//                         type="button"
//                         onClick={() => setReaderItem(item)}
//                         className="w-full text-left py-3 first:pt-1 last:pb-1 group cursor-pointer"
//                       >
//                         <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#417D7A]">
//                           <span>0{idx + 1} · {item.category}</span>
//                           <span>{item.readMinutes}M</span>
//                         </div>
//                         <p className="mt-1 text-sm font-bold text-[#2B3E4A] group-hover:text-[#C85A32] transition-colors line-clamp-1">
//                           {item.title}
//                         </p>
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </article>
//         ) : (
//           <div className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-10 text-center space-y-3">
//             <p className="text-base font-bold text-[#2B3E4A]">
//               No publications match &ldquo;{query}&rdquo; in {category}.
//             </p>
//             <button
//               type="button"
//               onClick={() => {
//                 setQuery("");
//                 setCategory("All");
//               }}
//               className="px-4 py-2 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider cursor-pointer"
//             >
//               Reset Filter
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Interactive Publication Reader Modal */}
//       {readerItem && (
//         <div
//           className="fixed inset-0 z-50 bg-[#2B3E4A]/70 flex items-center justify-center p-4"
//           onClick={() => setReaderItem(null)}
//         >
//           <div
//             className="w-full max-w-2xl bg-[#EBE6DC] text-[#2B3E4A] border border-[#2B3E4A] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#2B3E4A]/20">
//               <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[#417D7A]">
//                 {readerItem.category} · {readerItem.readMinutes} min read
//               </span>
//               <button
//                 type="button"
//                 onClick={() => setReaderItem(null)}
//                 aria-label="Close publication reader"
//                 className="p-1 text-[#2B3E4A] hover:text-[#C85A32] cursor-pointer"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-6 sm:p-8 space-y-5">
//               <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
//                 {readerItem.title}
//               </h3>
//               <p className="text-sm sm:text-base text-[#2B3E4A]/85 leading-relaxed">
//                 {readerItem.briefBody}
//               </p>

//               <div className="border-t border-b border-[#2B3E4A]/20 py-4 space-y-2.5">
//                 <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#C85A32]">
//                   Core Takeaways
//                 </p>
//                 <ul className="space-y-2 text-sm text-[#2B3E4A]/90">
//                   {readerItem.keyPoints.map((pt, i) => (
//                     <li key={pt} className="flex gap-2.5">
//                       <span className="font-[family-name:var(--font-mono)] font-bold text-[#417D7A]">
//                         0{i + 1}
//                       </span>
//                       <span>{pt}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="flex flex-wrap items-center justify-between gap-3">
//                 <span className="text-xs text-[#2B3E4A]/70">
//                   {readerItem.authorCouncil} · {readerItem.dateLabel}
//                 </span>
//                 <Link
//                   href="/contact"
//                   className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] transition-colors"
//                 >
//                   <span>Request Advisory Brief</span>
//                   <ArrowRight className="w-3.5 h-3.5" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowRight,
  Clock,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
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

type SortOrder = "newest" | "read-desc" | "read-asc";

export interface SpotlightPublication {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readMinutes: number;
  dateLabel: string;
  publishedOrder: number;
  authorCouncil: string;
  practiceLine: string;
  featured: boolean;
  keyPoints: string[];
  briefBody: string;
}

const SPOTLIGHT_ITEMS: SpotlightPublication[] = [
  {
    id: "pub-01",
    slug: "peak-season-campaigns",
    title: "The Psychology Behind Festive & Peak-Season Campaigns",
    subtitle:
      "How emotions, storytelling, nostalgia, and structured narrative cadence drive high-intent festive buying decisions.",
    category: "Brand Strategy & Narrative",
    readMinutes: 8,
    dateLabel: "November 2026",
    publishedOrder: 100,
    authorCouncil: "DNPAS Brand Council",
    practiceLine: "Brand Narrative & Consumer Psychology Practice",
    featured: true,
    keyPoints: [
      "Lock core campaign narratives 6 weeks before peak auction spikes.",
      "Pair founder-led proof points with clear category positioning.",
      "Avoid margin-eroding discounts by anchoring on trust & delivery.",
    ],
    briefBody:
      "Peak-season buying is rarely won on price alone. Enterprise and D2C buyers look for verifiable reliability, cultural resonance, and zero-friction fulfillment when budgets peak.",
  },
  {
    id: "pub-02",
    slug: "ai-workflow-benchmarks",
    title: "AI Workflow Benchmarks for Mid-Market Operations",
    subtitle:
      "Where internal copilots cut cycle times across support, MIS, and QA — and where human sign-off stays non-negotiable.",
    category: "Performance & AI",
    readMinutes: 7,
    dateLabel: "October 2026",
    publishedOrder: 90,
    authorCouncil: "DNPAS Systems Desk",
    practiceLine: "Applied AI & Automation Practice",
    featured: false,
    keyPoints: [
      "Automate triage, tagging, and draft summaries first.",
      "Keep deterministic validation on billing and compliance exports.",
    ],
    briefBody:
      "High-performing teams treat AI as an execution layer inside existing SOPs rather than bolting on disconnected chat wrappers.",
  },
  {
    id: "pub-03",
    slug: "executive-broadcast-guide",
    title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
    subtitle:
      "Multi-cam signal chains, acoustic discipline, and episode-to-brief repurposing for founders and advisory teams.",
    category: "Video & Podcasts",
    readMinutes: 10,
    dateLabel: "September 2026",
    publishedOrder: 80,
    authorCouncil: "DNPAS Broadcast Desk",
    practiceLine: "Media, Podcast & Production Practice",
    featured: false,
    keyPoints: [
      "Prioritize room treatment and isolated mic chains before lens upgrades.",
      "Convert each long-form recording into executive memos and clips.",
    ],
    briefBody:
      "Consistent studio mastering turns leadership conversations into a durable inbound asset library.",
  },
  {
    id: "pub-04",
    slug: "nextjs-edge-release-standard",
    title: "Next.js Edge Release & Core Web Vitals Checklist",
    subtitle:
      "Zero-shadow UI tokens, route-level caching, and pre-ship verification for commercial Next.js deployments.",
    category: "Web Architecture & SEO",
    readMinutes: 6,
    dateLabel: "August 2026",
    publishedOrder: 70,
    authorCouncil: "DNPAS Engineering Guild",
    practiceLine: "Platform & Edge Architecture Practice",
    featured: false,
    keyPoints: [
      "Verify canonical metadata, sitemaps, and font variables before merge.",
      "Keep interactive filters client-scoped with instant reset states.",
    ],
    briefBody:
      "Clean architecture prevents layout shifts, reduces bundle bloat, and keeps multi-pillar navigation predictable.",
  },
  {
    id: "pub-05",
    slug: "ipo-statutory-hygiene",
    title: "IPO Readiness & Statutory Hygiene for Scaling Firms",
    subtitle:
      "Closing governance, contract, and MIS data-room gaps well ahead of institutional diligence.",
    category: "Compliance & Risk",
    readMinutes: 12,
    dateLabel: "July 2026",
    publishedOrder: 60,
    authorCouncil: "DNPAS Governance Desk",
    practiceLine: "Legal, Compliance & Advisory Practice",
    featured: false,
    keyPoints: [
      "Standardize monthly close checklists and board minute archives.",
      "Audit IP assignments and related-party disclosures early.",
    ],
    briefBody:
      "Institutional readiness compounds valuation multiples when governance is treated as an operating habit.",
  },
];

const CATEGORIES = [
  "All",
  "Performance & AI",
  "Brand Strategy & Narrative",
  "Video & Podcasts",
  "Web Architecture & SEO",
  "Compliance & Risk",
] as const;

export default function PerspectiveSpotlightSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOrder>("newest");
  const [readerItem, setReaderItem] = useState<SpotlightPublication | null>(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SPOTLIGHT_ITEMS.filter((item) => {
      const matchesCat = category === "All" || item.category === category;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "read-desc") return b.readMinutes - a.readMinutes;
      if (sortBy === "read-asc") return a.readMinutes - b.readMinutes;
      return b.publishedOrder - a.publishedOrder;
    });
  }, [query, category, sortBy]);

  const spotlight =
    filteredItems.find((item) => item.featured) ?? filteredItems[0] ?? null;

  return (
    <section
      className={`w-full bg-white text-[#0b101d] py-10 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Search + Sort + Category Filter Bar — white */}
        <div className="bg-white border border-[#0b101d]/10 rounded-2xl p-4 sm:p-5 space-y-4 shadow-[0_10px_30px_rgba(11,16,29,0.08)]">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#0b101d]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, insights, playbooks, frameworks..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#f8f9fb] border border-[#0b101d]/10 rounded-lg text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 outline-none focus:border-[#0077ff] focus:bg-white transition"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#0077ff] hidden sm:block" />
              <label htmlFor="perspective-sort" className="sr-only">
                Sort publications
              </label>
              <select
                id="perspective-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOrder)}
                className="px-3.5 py-2.5 bg-[#f8f9fb] border border-[#0b101d]/10 rounded-lg text-xs font-bold text-[#0b101d] outline-none focus:border-[#0077ff] cursor-pointer"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="read-desc">Sort: Longest Read</option>
                <option value="read-asc">Sort: Quickest Read</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b101d]/55 mr-1">
              Category:
            </span>
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_4px_14px_rgba(0,119,255,0.35)]"
                      : "bg-[#f8f9fb] text-[#0b101d]/75 border-[#0b101d]/10 hover:border-[#0077ff]/50 hover:text-[#0077ff]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Spotlight Card — dark navy + blue gradient */}
        {spotlight ? (
          <article
            className="text-white rounded-2xl p-6 sm:p-10 shadow-[0_20px_55px_rgba(11,16,29,0.25)]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 25%, rgba(0, 119, 255, 0.35), transparent 55%), radial-gradient(circle at 84% 78%, rgba(0, 210, 255, 0.28), transparent 55%), linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#0077ff] text-white border border-white/20">
                    <Sparkles className="w-3.5 h-3.5" />
                    Featured Spotlight
                  </span>
                  <span className="px-3 py-1 rounded-sm bg-white/10 text-[#00d2ff] border border-white/15">
                    {spotlight.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/75">
                    <Clock className="w-3.5 h-3.5" />
                    {spotlight.readMinutes} min read
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
                  {spotlight.title}
                </h2>

                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                  {spotlight.subtitle}
                </p>

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0077ff] border border-white/20 flex items-center justify-center font-[family-name:var(--font-mono)] text-xs font-bold text-white shrink-0">
                      DN
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {spotlight.authorCouncil}
                      </p>
                      <p className="text-xs text-white/65">
                        {spotlight.practiceLine} · {spotlight.dateLabel}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setReaderItem(spotlight)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-white text-sm font-bold shadow-[0_8px_24px_rgba(0,119,255,0.45)] hover:shadow-[0_12px_32px_rgba(0,210,255,0.65)] transition-colors cursor-pointer shrink-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                    }}
                  >
                    <span>Read Full Publication</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Editorial Index Frame — white */}
              <div className="lg:col-span-5">
                <div className="bg-white text-[#0b101d] rounded-xl p-5 sm:p-6 space-y-4 shadow-[0_10px_30px_rgba(11,16,29,0.15)]">
                  <div className="flex items-center justify-between border-b border-[#0b101d]/10 pb-3">
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077ff]">
                      Briefing Ledger
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#00d2ff]">
                      {filteredItems.length} Indexed
                    </span>
                  </div>

                  <div className="divide-y divide-[#0b101d]/10">
                    {filteredItems.slice(0, 3).map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setReaderItem(item)}
                        className="w-full text-left py-3 first:pt-1 last:pb-1 group cursor-pointer"
                      >
                        <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] font-bold text-[#0077ff]">
                          <span>0{idx + 1} · {item.category}</span>
                          <span>{item.readMinutes}M</span>
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#0b101d] group-hover:text-[#0077ff] transition-colors line-clamp-1">
                          {item.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : (
          <div className="bg-white border border-[#0b101d]/10 rounded-xl p-10 text-center space-y-3 shadow-[0_10px_30px_rgba(11,16,29,0.08)]">
            <p className="text-base font-bold text-[#0b101d]">
              No publications match &ldquo;{query}&rdquo; in {category}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="px-4 py-2 rounded-lg text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Reader Modal — white */}
      {readerItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0b101d]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReaderItem(null)}
        >
          <div
            className="w-full max-w-2xl bg-white text-[#0b101d] border border-[#0b101d]/10 rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto shadow-[0_24px_65px_rgba(11,16,29,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#f8f9fb] border-b border-[#0b101d]/10">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[#0077ff]">
                {readerItem.category} · {readerItem.readMinutes} min read
              </span>
              <button
                type="button"
                onClick={() => setReaderItem(null)}
                aria-label="Close publication reader"
                className="p-1 text-[#0b101d]/70 hover:text-[#0077ff] cursor-pointer transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-[#0b101d]">
                {readerItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#0b101d]/80 leading-relaxed">
                {readerItem.briefBody}
              </p>

              <div className="border-t border-b border-[#0b101d]/10 py-4 space-y-2.5">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#0077ff]">
                  Core Takeaways
                </p>
                <ul className="space-y-2 text-sm text-[#0b101d]/85">
                  {readerItem.keyPoints.map((pt, i) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="font-[family-name:var(--font-mono)] font-bold text-[#00d2ff]">
                        0{i + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#0b101d]/65">
                  {readerItem.authorCouncil} · {readerItem.dateLabel}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_8px_24px_rgba(0,119,255,0.35)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                  }}
                >
                  <span>Request Advisory Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}