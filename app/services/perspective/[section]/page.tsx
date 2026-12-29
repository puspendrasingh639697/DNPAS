// "use client";

// import { use, useState } from "react";
// import Link from "next/link";
// import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   Clock,
//   Copy,
//   Mail,
//   Phone,
//   Share2,
// } from "lucide-react";
// import { DNPAS_DESK ,getPublicationBySlug} from "@/app/lib/perspectiveData";
// // import { DNPAS_DESK, getPublicationBySlug } from "";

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

// export default function PerspectiveArticlePage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = use(params);
//   const article = getPublicationBySlug(slug);
//   const [copied, setCopied] = useState(false);

//   const handleCopyLink = async () => {
//     try {
//       await navigator.clipboard.writeText(window.location.href);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 1800);
//     } catch {
//       setCopied(false);
//     }
//   };

//   return (
//     <main
//       className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] py-12 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
//       style={{
//         backgroundImage:
//           "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
//         backgroundSize: "48px 48px",
//       }}
//     >
//       <div className="max-w-5xl mx-auto space-y-8">
//         {/* Breadcrumb */}
//         <nav
//           aria-label="Breadcrumb"
//           className="flex flex-wrap items-center gap-2 text-xs text-[#2B3E4A]/70"
//         >
//           <Link href="/" className="hover:text-[#417D7A]">
//             Home
//           </Link>
//           <span>&gt;</span>
//           <Link href="/services/perspective" className="hover:text-[#417D7A]">
//             Perspective
//           </Link>
//           <span>&gt;</span>
//           <Link
//             href={`/services/perspective/${article.section}`}
//             className="hover:text-[#417D7A]"
//           >
//             {article.sectionLabel}
//           </Link>
//           <span>&gt;</span>
//           <span className="font-bold text-[#2B3E4A] truncate max-w-[260px]">
//             {article.title}
//           </span>
//         </nav>

//         <Link
//           href={`/services/perspective/${article.section}`}
//           className="inline-flex items-center gap-1.5 text-xs font-bold text-[#417D7A] hover:text-[#C85A32]"
//         >
//           <ArrowLeft className="w-3.5 h-3.5" />
//           <span>Back to {article.sectionLabel}</span>
//         </Link>

//         {/* Article Masthead */}
//         <article className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-10 space-y-7">
//           <div className="flex flex-wrap items-center gap-2.5">
//             <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#417D7A]/35 bg-[#417D7A]/10 text-[#417D7A]">
//               {article.badge}
//             </span>
//             <span className="px-2.5 py-1 rounded-sm border border-[#2B3E4A]/20 text-xs font-semibold text-[#2B3E4A]/80">
//               {article.category}
//             </span>
//             <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs text-[#2B3E4A]/65">
//               <Clock className="w-3.5 h-3.5" />
//               {article.readTime}
//             </span>
//           </div>

//           <div className="space-y-4">
//             <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#2B3E4A]">
//               {article.title}
//             </h1>
//             <p className="text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
//               {article.subtitle}
//             </p>
//           </div>

//           {/* Author + Share Strip */}
//           <div className="py-4 border-t border-b border-[#2B3E4A]/15 flex flex-wrap items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-[#2B3E4A] text-[#EBE6DC] font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center">
//                 {article.initials}
//               </div>
//               <div>
//                 <p className="text-sm font-bold text-[#2B3E4A]">
//                   {article.author}
//                 </p>
//                 <p className="text-xs text-[#2B3E4A]/65">
//                   {article.practice} · {article.date}
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-2 text-xs text-[#2B3E4A]/75">
//               <Share2 className="w-3.5 h-3.5 text-[#417D7A]" />
//               <span className="font-semibold mr-1">Share:</span>
//               <button
//                 type="button"
//                 onClick={handleCopyLink}
//                 className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B3E4A]/25 bg-[#EBE6DC]/60 hover:border-[#417D7A] font-bold cursor-pointer"
//               >
//                 {copied ? (
//                   <>
//                     <Check className="w-3.5 h-3.5 text-[#417D7A]" />
//                     <span>Copied</span>
//                   </>
//                 ) : (
//                   <>
//                     <Copy className="w-3.5 h-3.5" />
//                     <span>Copy Link</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Body Copy */}
//           <div className="space-y-4 text-base text-[#2B3E4A]/90 leading-relaxed">
//             {article.paragraphs.map((para) => (
//               <p key={para}>{para}</p>
//             ))}
//           </div>

//           {/* Takeaways */}
//           <div className="bg-[#EBE6DC] border border-[#2B3E4A]/20 rounded-xl p-5 space-y-3">
//             <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#C85A32]">
//               Executive Takeaways
//             </p>
//             <ul className="space-y-2 text-sm text-[#2B3E4A]/90">
//               {article.keyTakeaways.map((pt, idx) => (
//                 <li key={pt} className="flex gap-2.5">
//                   <span className="font-[family-name:var(--font-mono)] font-bold text-[#417D7A]">
//                     0{idx + 1}
//                   </span>
//                   <span>{pt}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* DNPAS Techno Direct Desk */}
//           <div className="pt-4 border-t border-[#2B3E4A]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//             <div className="text-xs text-[#2B3E4A]/75 space-y-1">
//               <p className="font-bold text-[#2B3E4A]">{DNPAS_DESK.company}</p>
//               <p>{DNPAS_DESK.office}</p>
//               <div className="flex flex-wrap gap-4 pt-0.5">
//                 <a
//                   href={DNPAS_DESK.phoneHref}
//                   className="inline-flex items-center gap-1 hover:text-[#C85A32]"
//                 >
//                   <Phone className="w-3.5 h-3.5 text-[#417D7A]" />
//                   {DNPAS_DESK.phone}
//                 </a>
//                 <a
//                   href={`mailto:${DNPAS_DESK.email}`}
//                   className="inline-flex items-center gap-1 hover:text-[#C85A32]"
//                 >
//                   <Mail className="w-3.5 h-3.5 text-[#417D7A]" />
//                   {DNPAS_DESK.email}
//                 </a>
//               </div>
//             </div>

//             <Link
//               href="/contact"
//               className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] transition-colors w-fit"
//             >
//               <span>Book Consultation</span>
//               <ArrowRight className="w-3.5 h-3.5" />
//             </Link>
//           </div>
//         </article>
//       </div>
//     </main>
//   );
// }

"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Mail,
  Phone,
  Share2,
} from "lucide-react";
import { DNPAS_DESK, getPublicationBySlug } from "@/app/lib/perspectiveData";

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

interface ArticleViewModel {
  slug: string;
  section: string;
  sectionLabel: string;
  badge: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  initials: string;
  author: string;
  practice: string;
  date: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

const FALLBACK_ARTICLE: ArticleViewModel = {
  slug: "peak-season-campaigns",
  section: "articles",
  sectionLabel: "Articles & Insights",
  badge: "ARTICLE",
  category: "Brand Strategy & Narrative",
  readTime: "8 min read",
  title: "The Psychology Behind Festive & Peak-Season Campaigns",
  subtitle:
    "How emotions, storytelling, nostalgia, and authentic human connection drive festive advertising and high-intent buying decisions.",
  initials: "BC",
  author: "DNPAS Brand Council",
  practice: "Brand Narrative & Consumer Psychology Practice",
  date: "November 2026",
  paragraphs: [
    "Peak commercial windows compress buyer attention. When competitors push identical discounts, narrative clarity protects both recall and margin.",
    "Anchor campaigns on belonging, appreciation, and proof of execution before scaling acquisition spend.",
  ],
  keyTakeaways: [
    "Lead with human relevance rather than raw discount percentages.",
    "Keep post-click landing pages aligned with the campaign promise.",
  ],
};

function PerspectiveArticleContent() {
  const params = useParams<{ section?: string; slug?: string }>();
  const lookupKey =
    params?.slug ?? params?.section ?? "peak-season-campaigns";

  const raw = getPublicationBySlug(lookupKey) as
    | (Partial<ArticleViewModel> & { takeaways?: string[] })
    | null
    | undefined;

  const article: ArticleViewModel = {
    slug: raw?.slug ?? FALLBACK_ARTICLE.slug,
    section: raw?.section ?? params?.section ?? FALLBACK_ARTICLE.section,
    sectionLabel: raw?.sectionLabel ?? FALLBACK_ARTICLE.sectionLabel,
    badge: raw?.badge ?? FALLBACK_ARTICLE.badge,
    category: raw?.category ?? FALLBACK_ARTICLE.category,
    readTime: raw?.readTime ?? FALLBACK_ARTICLE.readTime,
    title: raw?.title ?? FALLBACK_ARTICLE.title,
    subtitle: raw?.subtitle ?? FALLBACK_ARTICLE.subtitle,
    initials: raw?.initials ?? FALLBACK_ARTICLE.initials,
    author: raw?.author ?? FALLBACK_ARTICLE.author,
    practice: raw?.practice ?? FALLBACK_ARTICLE.practice,
    date: raw?.date ?? FALLBACK_ARTICLE.date,
    paragraphs:
      Array.isArray(raw?.paragraphs) && raw.paragraphs.length > 0
        ? raw.paragraphs
        : FALLBACK_ARTICLE.paragraphs,
    keyTakeaways:
      Array.isArray(raw?.keyTakeaways) && raw.keyTakeaways.length > 0
        ? raw.keyTakeaways
        : Array.isArray(raw?.takeaways) && raw.takeaways.length > 0
          ? raw.takeaways
          : FALLBACK_ARTICLE.keyTakeaways,
  };

  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main
      className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] py-12 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#2B3E4A]/70"
        >
          <Link href="/" className="hover:text-[#417D7A]">
            Home
          </Link>
          <span>&gt;</span>
          <Link href="/services/perspective" className="hover:text-[#417D7A]">
            Perspective
          </Link>
          <span>&gt;</span>
          <Link
            href={`/services/perspective/${article.section}`}
            className="hover:text-[#417D7A]"
          >
            {article.sectionLabel}
          </Link>
          <span>&gt;</span>
          <span className="font-bold text-[#2B3E4A] truncate max-w-[260px]">
            {article.title}
          </span>
        </nav>

        <Link
          href={`/services/perspective/${article.section}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#417D7A] hover:text-[#C85A32]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {article.sectionLabel}</span>
        </Link>

        {/* Article Masthead */}
        <article className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-10 space-y-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border border-[#417D7A]/35 bg-[#417D7A]/10 text-[#417D7A]">
              {article.badge}
            </span>
            <span className="px-2.5 py-1 rounded-sm border border-[#2B3E4A]/20 text-xs font-semibold text-[#2B3E4A]/80">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs text-[#2B3E4A]/65">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#2B3E4A]">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed">
              {article.subtitle}
            </p>
          </div>

          {/* Author + Share Strip */}
          <div className="py-4 border-t border-b border-[#2B3E4A]/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2B3E4A] text-[#EBE6DC] font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center">
                {article.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-[#2B3E4A]">
                  {article.author}
                </p>
                <p className="text-xs text-[#2B3E4A]/65">
                  {article.practice} · {article.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#2B3E4A]/75">
              <Share2 className="w-3.5 h-3.5 text-[#417D7A]" />
              <span className="font-semibold mr-1">Share:</span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B3E4A]/25 bg-[#EBE6DC]/60 hover:border-[#417D7A] font-bold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#417D7A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Body Copy */}
          <div className="space-y-4 text-base text-[#2B3E4A]/90 leading-relaxed">
            {article.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Takeaways */}
          <div className="bg-[#EBE6DC] border border-[#2B3E4A]/20 rounded-xl p-5 space-y-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#C85A32]">
              Executive Takeaways
            </p>
            <ul className="space-y-2 text-sm text-[#2B3E4A]/90">
              {article.keyTakeaways.map((pt, idx) => (
                <li key={pt} className="flex gap-2.5">
                  <span className="font-[family-name:var(--font-mono)] font-bold text-[#417D7A]">
                    0{idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DNPAS Techno Direct Desk */}
          <div className="pt-4 border-t border-[#2B3E4A]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#2B3E4A]/75 space-y-1">
              <p className="font-bold text-[#2B3E4A]">{DNPAS_DESK.company}</p>
              <p>{DNPAS_DESK.office}</p>
              <div className="flex flex-wrap gap-4 pt-0.5">
                <a
                  href={DNPAS_DESK.phoneHref}
                  className="inline-flex items-center gap-1 hover:text-[#C85A32]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#417D7A]" />
                  {DNPAS_DESK.phone}
                </a>
                <a
                  href={`mailto:${DNPAS_DESK.email}`}
                  className="inline-flex items-center gap-1 hover:text-[#C85A32]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#417D7A]" />
                  {DNPAS_DESK.email}
                </a>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] transition-colors w-fit"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export default function PerspectiveArticlePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#EBE6DC] text-[#2B3E4A] py-12 px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-8 text-sm font-semibold">
            Loading perspective brief...
          </div>
        </main>
      }
    >
      <PerspectiveArticleContent />
    </Suspense>
  );
}