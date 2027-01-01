


// "use client";

// import { Suspense, useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Check,
//   CheckCircle2,
//   Clock,
//   Copy,
//   Mail,
//   MapPin,
//   Phone,
//   Share2,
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

// const DNPAS_CONTACT = {
//   company: "DNPAS Techno",
//   address:
//     "03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra",
//   phone: "+91 81697 31592",
//   phoneHref: "tel:+918169731592",
//   whatsappHref: "https://wa.me/918169731592",
//   email: "hello@dpastechno.com",
// };

// interface ArticleSection {
//   heading: string;
//   paragraphs: string[];
//   bullets?: string[];
//   ordered?: string[];
// }

// interface ArticleDoc {
//   slug: string;
//   badge: "ARTICLE" | "PLAYBOOK";
//   section: "articles" | "guides" | "resources";
//   sectionLabel: string;
//   category: string;
//   readTime: string;
//   title: string;
//   subtitle: string;
//   author: string;
//   authorInitials: string;
//   practice: string;
//   date: string;
//   bannerTag: string;
//   bannerTitle: string;
//   bannerCaption: string;
//   diagramNodes: [string, string, string];
//   takeaways: string[];
//   metrics: { value: string; label: string; accent: string }[];
//   sections: ArticleSection[];
//   conclusion: string;
//   ctaHeading: string;
//   contactTopic: string;
//   related: {
//     badge: string;
//     readTime: string;
//     title: string;
//     excerpt: string;
//     href: string;
//   }[];
// }

// const ARTICLES_BY_SLUG: Record<string, ArticleDoc> = {
//   "peak-season-campaigns": {
//     slug: "peak-season-campaigns",
//     badge: "ARTICLE",
//     section: "articles",
//     sectionLabel: "Articles & Insights",
//     category: "Brand Strategy & Narrative",
//     readTime: "8 min read",
//     title: "The Psychology Behind Festive & Peak-Season Campaigns",
//     subtitle:
//       "How emotions, storytelling, nostalgia, and authentic human connection drive festive advertising and high-intent buying decisions.",
//     author: "DNPAS Brand Council",
//     authorInitials: "BC",
//     practice: "Brand Narrative & Consumer Psychology Practice",
//     date: "November 2026",
//     bannerTag: "Festive Narrative Architecture",
//     bannerTitle: "The Psychology Behind Festive Campaigns",
//     bannerCaption: "Emotions. Storytelling. Stronger Connections.",
//     diagramNodes: ["Belonging", "Trust", "Intent"],
//     takeaways: [
//       "Peak purchase decisions are driven by belonging, appreciation, new beginnings, tradition, and kindness—not discounts alone.",
//       "Emotional storytelling builds enduring recall; discount percentages fade as soon as the sale ends.",
//       "B2B and startups win with founder stories, client appreciation, and community roots.",
//       "Iconic campaigns succeed when the product enters naturally as part of a human moment.",
//     ],
//     metrics: [
//       {
//         value: "5 Core Emotions",
//         label: "Belonging, Appreciation, New Beginnings, Tradition & Kindness",
//         accent: "text-[#417D7A]",
//       },
//       {
//         value: "3x Recall",
//         label: "Higher memory retention for emotional narrative campaigns",
//         accent: "text-[#C85A32]",
//       },
//       {
//         value: "6 Questions",
//         label: "Pre-launch strategic checklist for festive execution",
//         accent: "text-[#2B3E4A]",
//       },
//     ],
//     sections: [
//       {
//         heading: "The Ads You Remember vs. The Ads You Scroll Past",
//         paragraphs: [
//           "Every festive season, brands pour budgets into promotions and influencer tie-ups, yet only a few stay in memory. Recall rarely comes from media volume alone—it comes from recognizing how people actually feel.",
//           "In B2B as well as consumer markets, audiences respond when a brand respects relationships rather than shouting a coupon code.",
//         ],
//         bullets: [
//           "Belonging: Feeling close to family, colleagues, and community.",
//           "Appreciation: Using gifts and notes to say thank you.",
//           "New Beginnings: Treating seasonal shifts as a reason to upgrade.",
//           "Tradition: Anchoring on familiar rituals without stereotyping.",
//         ],
//       },
//       {
//         heading: "A Simple Plan Before You Spend",
//         paragraphs: [
//           "Pair your creative hook with a clear post-click destination so interest converts into qualified conversations.",
//         ],
//         ordered: [
//           "Define the exact audience and seasonal pressure they face.",
//           "Pick one primary emotion to anchor the campaign.",
//           "Ground the story in real customers, teams, or local partners.",
//           "Give the product or service an honest, natural role.",
//         ],
//       },
//     ],
//     conclusion:
//       "Will people remember what you discounted, or how you made them feel?",
//     ctaHeading: "Ready to implement festive narrative into your growth plan?",
//     contactTopic: "Questions About Festive Brand Psychology & Advertising",
//     related: [
//       {
//         badge: "ARTICLE",
//         readTime: "6 min read",
//         title: "Brand Narrative as Growth Moat for B2B Enterprises",
//         excerpt:
//           "Packaging and pricing converge fast; editorial positioning compounds enterprise trust.",
//         href: "/services/perspective/articles/brand-narrative-moat",
//       },
//       {
//         badge: "PLAYBOOK",
//         readTime: "12 min read",
//         title: "The Complete B2B Rebranding Playbook",
//         excerpt:
//           "From visual system audits to board-level rollout without downtime.",
//         href: "/services/perspective/articles/b2b-rebranding-playbook",
//       },
//       {
//         badge: "RESOURCE",
//         readTime: "10 min read",
//         title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//         excerpt: "Audio signal chains, multi-cam switching, and syndication.",
//         href: "/services/perspective/articles/executive-broadcast-guide",
//       },
//     ],
//   },

//   "brand-narrative-moat": {
//     slug: "brand-narrative-moat",
//     badge: "ARTICLE",
//     section: "articles",
//     sectionLabel: "Articles & Insights",
//     category: "Brand Strategy & Narrative",
//     readTime: "6 min read",
//     title: "Brand Narrative as Growth Moat for B2B Enterprises",
//     subtitle:
//       "When features and pricing converge fast, editorial positioning and institutional clarity become your compounding advantage.",
//     author: "DNPAS Brand Council",
//     authorInitials: "BC",
//     practice: "Enterprise Positioning & Narrative Desk",
//     date: "October 2026",
//     bannerTag: "Enterprise Positioning Ledger",
//     bannerTitle: "Narrative as a Defensible Moat",
//     bannerCaption: "Clarity. Proof. Boardroom Conviction.",
//     diagramNodes: ["Thesis", "Proof", "Pipeline"],
//     takeaways: [
//       "Procurement committees stall on perceived execution risk more than missing feature checkboxes.",
//       "A single narrative lexicon across web, sales decks, and case briefs shortens buying cycles.",
//       "Category framing lets B2B firms defend pricing without endless discounting.",
//       "Consistent editorial publishing compounds organic authority across every quarter.",
//     ],
//     metrics: [
//       {
//         value: "1 Lexicon",
//         label: "Aligned messaging across web, decks, and outbound sales",
//         accent: "text-[#417D7A]",
//       },
//       {
//         value: "Shorter Cycles",
//         label: "Faster stakeholder alignment during enterprise diligence",
//         accent: "text-[#C85A32]",
//       },
//       {
//         value: "4 Pillars",
//         label: "Thesis, proof points, architecture notes, and ROI math",
//         accent: "text-[#2B3E4A]",
//       },
//     ],
//     sections: [
//       {
//         heading: "Why Feature Parity Erodes Margins",
//         paragraphs: [
//           "Competitors can copy landing page claims and pricing tiers in weeks. What takes years to replicate is an unmistakable point of view backed by verifiable delivery.",
//           "Enterprise buyers look for signals that a partner understands governance, SLAs, and multi-department handoffs before signing.",
//         ],
//         bullets: [
//           "Lead with operational outcomes instead of raw tool lists.",
//           "Publish architecture trade-offs so technical buyers self-qualify.",
//           "Anchor case studies on before/after cycle times and risk reduction.",
//         ],
//       },
//       {
//         heading: "Building Your B2B Narrative Stack",
//         paragraphs: [
//           "Treat your website and perspective hub as the source of truth for every sales conversation.",
//         ],
//         ordered: [
//           "Audit the friction points prospects raise in discovery calls.",
//           "Write a 3-sentence category thesis with zero jargon.",
//           "Attach concrete proof artifacts to every service pillar.",
//         ],
//       },
//     ],
//     conclusion:
//       "Packaging and pricing converge fast—editorial conviction is what compounds.",
//     ctaHeading: "Need a sharper B2B narrative for your next launch?",
//     contactTopic: "Questions About B2B Brand Narrative & Positioning",
//     related: [
//       {
//         badge: "ARTICLE",
//         readTime: "8 min read",
//         title: "The Psychology Behind Festive & Peak-Season Campaigns",
//         excerpt: "How emotions and storytelling drive high-intent buying decisions.",
//         href: "/services/perspective/articles/peak-season-campaigns",
//       },
//       {
//         badge: "PLAYBOOK",
//         readTime: "12 min read",
//         title: "The Complete B2B Rebranding Playbook",
//         excerpt: "Zero-downtime identity migration and stakeholder rollout.",
//         href: "/services/perspective/articles/b2b-rebranding-playbook",
//       },
//       {
//         badge: "RESOURCE",
//         readTime: "10 min read",
//         title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//         excerpt: "Founder-led authority without bloated production overhead.",
//         href: "/services/perspective/articles/executive-broadcast-guide",
//       },
//     ],
//   },

//   "b2b-rebranding-playbook": {
//     slug: "b2b-rebranding-playbook",
//     badge: "PLAYBOOK",
//     section: "guides",
//     sectionLabel: "Guides & Resources",
//     category: "Brand Architecture & Rollout",
//     readTime: "12 min read",
//     title: "The Complete B2B Rebranding Playbook",
//     subtitle:
//       "From visual system audits and URL redirects to board-level rollout without downtime or SEO loss.",
//     author: "DNPAS Brand Strategy Guild",
//     authorInitials: "BS",
//     practice: "Design Systems & Migration Practice",
//     date: "October 2026",
//     bannerTag: "Zero-Downtime Rollout Blueprint",
//     bannerTitle: "The Complete B2B Rebranding Playbook",
//     bannerCaption: "Audit. Freeze Tokens. Ship Cleanly.",
//     diagramNodes: ["Audit", "Tokens", "Cutover"],
//     takeaways: [
//       "Freeze design tokens, typography, and border rules before refactoring routes.",
//       "Map 301 redirects, canonicals, and sitemaps prior to DNS cutover.",
//       "Brief internal teams and sales reps before public announcements go live.",
//       "Run post-launch telemetry checks on inquiry forms and core routes.",
//     ],
//     metrics: [
//       {
//         value: "5 Phases",
//         label: "Audit, positioning, design tokens, staging QA, rollout",
//         accent: "text-[#C85A32]",
//       },
//       {
//         value: "0 Downtime",
//         label: "Staged route verification before traffic switch",
//         accent: "text-[#417D7A]",
//       },
//       {
//         value: "100% Parity",
//         label: "Redirect coverage for legacy service and hub URLs",
//         accent: "text-[#2B3E4A]",
//       },
//     ],
//     sections: [
//       {
//         heading: "Phase 1–2: Audit & Token Freeze",
//         paragraphs: [
//           "Most rebrands slip during implementation because color roles, spacing scales, and component states are invented page by page.",
//           "Document every existing route, form endpoint, and third-party embed before touching visual components.",
//         ],
//         bullets: [
//           "Inventory legacy URLs, backlinks, and high-traffic landing pages.",
//           "Lock surface, border, and accent tokens in one shared layer.",
//         ],
//       },
//       {
//         heading: "Phase 3–5: Staging, Cutover & Governance",
//         paragraphs: [
//           "Verify mobile navigation, mega-menus, and dynamic routes under production-like builds.",
//         ],
//         ordered: [
//           "Validate 301 maps and metadata on staging.",
//           "Execute cutover during low-traffic window.",
//           "Monitor 404 logs and lead submissions for 14 days.",
//         ],
//       },
//     ],
//     conclusion:
//       "Disciplined sequencing turns a risky rebrand into an immediate trust upgrade.",
//     ctaHeading: "Planning a B2B rebrand or platform migration?",
//     contactTopic: "Questions About Rebranding Playbooks & Migration",
//     related: [
//       {
//         badge: "ARTICLE",
//         readTime: "6 min read",
//         title: "Brand Narrative as Growth Moat for B2B Enterprises",
//         excerpt: "Aligning positioning with your new visual and web architecture.",
//         href: "/services/perspective/articles/brand-narrative-moat",
//       },
//       {
//         badge: "ARTICLE",
//         readTime: "8 min read",
//         title: "The Psychology Behind Festive & Peak-Season Campaigns",
//         excerpt: "Launching campaigns cleanly after a brand refresh.",
//         href: "/services/perspective/articles/peak-season-campaigns",
//       },
//       {
//         badge: "RESOURCE",
//         readTime: "10 min read",
//         title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//         excerpt: "Pairing your new identity with executive video.",
//         href: "/services/perspective/articles/executive-broadcast-guide",
//       },
//     ],
//   },

//   "executive-broadcast-guide": {
//     slug: "executive-broadcast-guide",
//     badge: "PLAYBOOK",
//     section: "resources",
//     sectionLabel: "Guides & Resources",
//     category: "Media, Podcast & Production",
//     readTime: "10 min read",
//     title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
//     subtitle:
//       "Audio signal chains, multi-cam switching, and episode-to-brief syndication for founders and advisory teams.",
//     author: "DNPAS Studio Team",
//     authorInitials: "ST",
//     practice: "Media, Podcast & Production Desk",
//     date: "October 2026",
//     bannerTag: "Broadcast & Syndication Spec",
//     bannerTitle: "Executive Broadcasts Without Bloat",
//     bannerCaption: "Acoustics. Signal Chain. Repurposing.",
//     diagramNodes: ["Acoustics", "Capture", "Syndicate"],
//     takeaways: [
//       "Clean room acoustics and isolated mic gain outrank expensive camera swaps.",
//       "Batch-record episodes with locked lighting and loudness targets.",
//       "Turn every long-form session into written briefs, quotes, and short clips.",
//       "Host transcripts and key takeaways inside your owned perspective hub.",
//     ],
//     metrics: [
//       {
//         value: "6–8 Clips",
//         label: "Repurposed distribution assets per recording session",
//         accent: "text-[#417D7A]",
//       },
//       {
//         value: "-14 LUFS",
//         label: "Consistent loudness target for web and podcast feeds",
//         accent: "text-[#C85A32]",
//       },
//       {
//         value: "Multi-Cam",
//         label: "Clean switching between speaker and framing angles",
//         accent: "text-[#2B3E4A]",
//       },
//     ],
//     sections: [
//       {
//         heading: "Signal Chain & Room Discipline",
//         paragraphs: [
//           "Viewers forgive modest set dressing, but echoey audio or clipped dialogue ends retention immediately.",
//           "Test headphones, backup tracks, and framing 15 minutes before guests sit down.",
//         ],
//         bullets: [
//           "Eliminate HVAC hum and hard reflections first.",
//           "Record local ISO tracks as a safety net.",
//         ],
//       },
//       {
//         heading: "Syndication Workflow",
//         paragraphs: [
//           "Distribution should be planned in the brief—not improvised after export.",
//         ],
//         ordered: [
//           "Mark timestamps for top 3 insights during recording.",
//           "Publish the full brief with structured headings.",
//           "Share targeted clips with prospects and partners.",
//         ],
//       },
//     ],
//     conclusion:
//       "A disciplined studio workflow turns leadership conversations into durable equity.",
//     ctaHeading: "Want to launch a founder podcast or executive video desk?",
//     contactTopic: "Questions About Executive Broadcasts & Production",
//     related: [
//       {
//         badge: "ARTICLE",
//         readTime: "8 min read",
//         title: "The Psychology Behind Festive & Peak-Season Campaigns",
//         excerpt: "Using story-led video during high-intent seasons.",
//         href: "/services/perspective/articles/peak-season-campaigns",
//       },
//       {
//         badge: "ARTICLE",
//         readTime: "6 min read",
//         title: "Brand Narrative as Growth Moat for B2B Enterprises",
//         excerpt: "Structuring executive points of view for B2B buyers.",
//         href: "/services/perspective/articles/brand-narrative-moat",
//       },
//       {
//         badge: "PLAYBOOK",
//         readTime: "12 min read",
//         title: "The Complete B2B Rebranding Playbook",
//         excerpt: "Aligning media assets with your design system.",
//         href: "/services/perspective/articles/b2b-rebranding-playbook",
//       },
//     ],
//   },
// };

// function PerspectiveArticleContent() {
//   const params = useParams<{ slug?: string }>();
//   const slug = params?.slug ?? "peak-season-campaigns";
//   const article =
//     ARTICLES_BY_SLUG[slug] ?? ARTICLES_BY_SLUG["peak-season-campaigns"];
//   const [copied, setCopied] = useState(false);

//   const handleCopy = async () => {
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
//       className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] py-10 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
//       style={{
//         backgroundImage:
//           "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
//         backgroundSize: "48px 48px",
//       }}
//     >
//       <div className="max-w-5xl mx-auto space-y-8">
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
//           <span className="font-bold text-[#2B3E4A]">{article.title}</span>
//         </nav>

//         <Link
//           href="/services/perspective"
//           className="inline-flex items-center gap-1.5 text-xs font-bold text-[#417D7A] hover:text-[#C85A32]"
//         >
//           <ArrowLeft className="w-3.5 h-3.5" />
//           <span>Back to Perspective Hub</span>
//         </Link>

//         <header className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-10 space-y-6">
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

//           <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#2B3E4A]">
//             {article.title}
//           </h1>

//           <p className="text-base sm:text-lg text-[#2B3E4A]/80 leading-relaxed max-w-3xl">
//             {article.subtitle}
//           </p>

//           <div className="pt-4 border-t border-[#2B3E4A]/15 flex flex-wrap items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full bg-[#2B3E4A] text-[#EBE6DC] font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center">
//                 {article.authorInitials}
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
//               <span className="font-semibold">Share:</span>
//               <button
//                 type="button"
//                 onClick={handleCopy}
//                 className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B3E4A]/25 bg-[#EBE6DC]/70 hover:border-[#417D7A] font-bold cursor-pointer"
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
//         </header>

//         <div className="bg-[#2B3E4A] border border-[#2B3E4A] rounded-2xl p-6 sm:p-8 text-[#EBE6DC]">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
//             <div className="lg:col-span-7 space-y-2.5">
//               <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#C85A32]">
//                 {article.bannerTag}
//               </span>
//               <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
//                 {article.bannerTitle}
//               </h2>
//               <p className="text-sm text-[#EBE6DC]/80">
//                 {article.bannerCaption}
//               </p>
//             </div>
//             <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
//               {article.diagramNodes.map((node, i) => (
//                 <div
//                   key={node}
//                   className="bg-[#EBE6DC]/10 border border-[#EBE6DC]/25 rounded-xl p-3 text-center"
//                 >
//                   <p className="font-[family-name:var(--font-mono)] text-[10px] text-[#C85A32] font-bold">
//                     0{i + 1}
//                   </p>
//                   <p className="text-xs font-extrabold mt-1">{node}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <section className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-8 space-y-4">
//           <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#417D7A]">
//             <Sparkles className="w-4 h-4 text-[#C85A32]" />
//             <span>Executive Brief &amp; Key Takeaways</span>
//           </div>
//           <ul className="space-y-3">
//             {article.takeaways.map((pt) => (
//               <li
//                 key={pt}
//                 className="flex items-start gap-3 text-sm sm:text-base text-[#2B3E4A]/90"
//               >
//                 <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0 mt-1" />
//                 <span>{pt}</span>
//               </li>
//             ))}
//           </ul>
//         </section>

//         <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {article.metrics.map((m) => (
//             <div
//               key={m.value}
//               className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 space-y-2"
//             >
//               <p className={`text-2xl sm:text-3xl font-extrabold ${m.accent}`}>
//                 {m.value}
//               </p>
//               <p className="text-xs sm:text-sm text-[#2B3E4A]/75 leading-relaxed">
//                 {m.label}
//               </p>
//             </div>
//           ))}
//         </section>

//         <article className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#2B3E4A]/90 leading-relaxed">
//           {article.sections.map((sec, idx) => (
//             <section
//               key={sec.heading}
//               className={`space-y-3 ${
//                 idx > 0 ? "border-t border-[#2B3E4A]/15 pt-7" : ""
//               }`}
//             >
//               <h2 className="text-2xl font-extrabold text-[#2B3E4A]">
//                 {sec.heading}
//               </h2>
//               {sec.paragraphs.map((p) => (
//                 <p key={p}>{p}</p>
//               ))}
//               {sec.bullets && (
//                 <ul className="list-disc pl-5 space-y-1.5">
//                   {sec.bullets.map((b) => (
//                     <li key={b}>{b}</li>
//                   ))}
//                 </ul>
//               )}
//               {sec.ordered && (
//                 <ol className="list-decimal pl-5 space-y-1.5">
//                   {sec.ordered.map((o) => (
//                     <li key={o}>{o}</li>
//                   ))}
//                 </ol>
//               )}
//             </section>
//           ))}

//           <section className="border-t border-[#2B3E4A]/15 pt-6">
//             <p className="text-lg font-extrabold text-[#2B3E4A]">
//               {article.conclusion}
//             </p>
//           </section>
//         </article>

//         <section className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 flex items-start gap-4">
//           <div className="w-12 h-12 rounded-full bg-[#2B3E4A] text-[#EBE6DC] font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center shrink-0">
//             {article.authorInitials}
//           </div>
//           <div className="space-y-1">
//             <div className="flex flex-wrap items-center gap-2">
//               <h3 className="text-base font-extrabold text-[#2B3E4A]">
//                 {article.author}
//               </h3>
//               <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm border border-[#417D7A]/30 bg-[#417D7A]/10 text-[#417D7A]">
//                 AUTHOR
//               </span>
//             </div>
//             <p className="text-xs font-semibold text-[#417D7A]">
//               {article.practice} at {DNPAS_CONTACT.company}
//             </p>
//           </div>
//         </section>

//         <section className="bg-[#2B3E4A] text-[#EBE6DC] border border-[#2B3E4A] rounded-2xl p-7 sm:p-10 space-y-4">
//           <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#C85A32]">
//             Implementation Advisory
//           </span>
//           <h2 className="text-2xl sm:text-3xl font-extrabold">
//             {article.ctaHeading}
//           </h2>
//           <div className="flex flex-wrap gap-3 pt-1">
//             <Link
//               href="/contact"
//               className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-sm font-bold hover:bg-[#417D7A] transition-colors"
//             >
//               <span>Discuss Your Growth Requirements</span>
//               <ArrowRight className="w-4 h-4" />
//             </Link>
//             <a
//               href={DNPAS_CONTACT.whatsappHref}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#EBE6DC]/35 text-[#EBE6DC] text-sm font-bold hover:bg-[#417D7A] transition-colors"
//             >
//               <span>WhatsApp Desk</span>
//             </a>
//           </div>
//         </section>

//         <section className="space-y-4">
//           <div className="flex items-center justify-between">
//             <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B3E4A]">
//               Related Perspectives &amp; Frameworks
//             </h2>
//             <Link
//               href="/services/perspective"
//               className="inline-flex items-center gap-1 text-xs font-bold text-[#417D7A] hover:text-[#C85A32]"
//             >
//               <span>View All</span>
//               <ArrowRight className="w-3.5 h-3.5" />
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//             {article.related.map((item) => (
//               <Link
//                 key={item.title}
//                 href={item.href}
//                 className="bg-[#FAF8F5] border border-[#2B3E4A]/20 hover:border-[#417D7A] rounded-2xl p-5 flex flex-col justify-between transition-colors group"
//               >
//                 <div>
//                   <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-mono)] font-bold uppercase mb-3">
//                     <span className="px-2 py-0.5 rounded-sm bg-[#417D7A]/10 text-[#417D7A] border border-[#417D7A]/30">
//                       {item.badge}
//                     </span>
//                     <span className="text-[#2B3E4A]/60">{item.readTime}</span>
//                   </div>
//                   <h3 className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#C85A32] leading-snug">
//                     {item.title}
//                   </h3>
//                   <p className="mt-2 text-xs text-[#2B3E4A]/75 line-clamp-3">
//                     {item.excerpt}
//                   </p>
//                 </div>
//                 <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#417D7A]">
//                   <span>Explore</span>
//                   <ArrowRight className="w-3.5 h-3.5" />
//                 </span>
//               </Link>
//             ))}
//           </div>
//         </section>

//         <section className="bg-[#FAF8F5] border border-[#2B3E4A]/25 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//           <div className="space-y-2.5 max-w-2xl">
//             <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32]">
//               {article.contactTopic}
//             </p>
//             <h2 className="text-xl sm:text-2xl font-extrabold text-[#2B3E4A]">
//               Talk directly with {DNPAS_CONTACT.company}
//             </h2>
//             <p className="flex items-start gap-2 text-xs sm:text-sm text-[#2B3E4A]/80">
//               <MapPin className="w-4 h-4 text-[#417D7A] shrink-0 mt-0.5" />
//               <span>{DNPAS_CONTACT.address}</span>
//             </p>
//             <div className="flex flex-wrap gap-5 text-xs sm:text-sm font-semibold">
//               <a
//                 href={DNPAS_CONTACT.phoneHref}
//                 className="inline-flex items-center gap-1.5 hover:text-[#C85A32]"
//               >
//                 <Phone className="w-4 h-4 text-[#417D7A]" />
//                 <span>{DNPAS_CONTACT.phone}</span>
//               </a>
//               <a
//                 href={`mailto:${DNPAS_CONTACT.email}`}
//                 className="inline-flex items-center gap-1.5 hover:text-[#C85A32]"
//               >
//                 <Mail className="w-4 h-4 text-[#417D7A]" />
//                 <span>{DNPAS_CONTACT.email}</span>
//               </a>
//             </div>
//           </div>

//           <Link
//             href="/contact"
//             className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C85A32] text-[#EBE6DC] text-sm font-bold border border-[#2B3E4A] hover:bg-[#2B3E4A] transition-colors shrink-0 w-fit"
//           >
//             <span>Book a Free Consultation</span>
//             <ArrowRight className="w-4 h-4" />
//           </Link>
//         </section>
//       </div>
//     </main>
//   );
// }

// export default function PerspectiveArticlePage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="min-h-screen bg-[#EBE6DC] text-[#2B3E4A] py-12 px-4 sm:px-6 lg:px-10">
//           <div className="max-w-5xl mx-auto bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-8 text-sm font-semibold">
//             Loading article...
//           </div>
//         </main>
//       }
//     >
//       <PerspectiveArticleContent />
//     </Suspense>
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
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Share2,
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

const DNPAS_CONTACT = {
  company: "DNPAS Techno",
  address:
    "03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra",
  phone: "+91 81697 31592",
  phoneHref: "tel:+918169731592",
  whatsappHref: "https://wa.me/918169731592",
  email: "hello@dpastechno.com",
};

interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  ordered?: string[];
}

interface ArticleDoc {
  slug: string;
  badge: "ARTICLE" | "PLAYBOOK";
  section: "articles" | "guides" | "resources";
  sectionLabel: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  author: string;
  authorInitials: string;
  practice: string;
  date: string;
  bannerTag: string;
  bannerTitle: string;
  bannerCaption: string;
  diagramNodes: [string, string, string];
  takeaways: string[];
  metrics: { value: string; label: string; accent: string }[];
  sections: ArticleSection[];
  conclusion: string;
  ctaHeading: string;
  contactTopic: string;
  related: {
    badge: string;
    readTime: string;
    title: string;
    excerpt: string;
    href: string;
  }[];
}

const ARTICLES_BY_SLUG: Record<string, ArticleDoc> = {
  "peak-season-campaigns": {
    slug: "peak-season-campaigns",
    badge: "ARTICLE",
    section: "articles",
    sectionLabel: "Articles & Insights",
    category: "Brand Strategy & Narrative",
    readTime: "8 min read",
    title: "The Psychology Behind Festive & Peak-Season Campaigns",
    subtitle:
      "How emotions, storytelling, nostalgia, and authentic human connection drive festive advertising and high-intent buying decisions.",
    author: "DNPAS Brand Council",
    authorInitials: "BC",
    practice: "Brand Narrative & Consumer Psychology Practice",
    date: "November 2026",
    bannerTag: "Festive Narrative Architecture",
    bannerTitle: "The Psychology Behind Festive Campaigns",
    bannerCaption: "Emotions. Storytelling. Stronger Connections.",
    diagramNodes: ["Belonging", "Trust", "Intent"],
    takeaways: [
      "Peak purchase decisions are driven by belonging, appreciation, new beginnings, tradition, and kindness—not discounts alone.",
      "Emotional storytelling builds enduring recall; discount percentages fade as soon as the sale ends.",
      "B2B and startups win with founder stories, client appreciation, and community roots.",
      "Iconic campaigns succeed when the product enters naturally as part of a human moment.",
    ],
    metrics: [
      {
        value: "5 Core Emotions",
        label: "Belonging, Appreciation, New Beginnings, Tradition & Kindness",
        accent: "text-[#0077ff]",
      },
      {
        value: "3x Recall",
        label: "Higher memory retention for emotional narrative campaigns",
        accent: "text-[#00d2ff]",
      },
      {
        value: "6 Questions",
        label: "Pre-launch strategic checklist for festive execution",
        accent: "text-[#0b44b8]",
      },
    ],
    sections: [
      {
        heading: "The Ads You Remember vs. The Ads You Scroll Past",
        paragraphs: [
          "Every festive season, brands pour budgets into promotions and influencer tie-ups, yet only a few stay in memory. Recall rarely comes from media volume alone—it comes from recognizing how people actually feel.",
          "In B2B as well as consumer markets, audiences respond when a brand respects relationships rather than shouting a coupon code.",
        ],
        bullets: [
          "Belonging: Feeling close to family, colleagues, and community.",
          "Appreciation: Using gifts and notes to say thank you.",
          "New Beginnings: Treating seasonal shifts as a reason to upgrade.",
          "Tradition: Anchoring on familiar rituals without stereotyping.",
        ],
      },
      {
        heading: "A Simple Plan Before You Spend",
        paragraphs: [
          "Pair your creative hook with a clear post-click destination so interest converts into qualified conversations.",
        ],
        ordered: [
          "Define the exact audience and seasonal pressure they face.",
          "Pick one primary emotion to anchor the campaign.",
          "Ground the story in real customers, teams, or local partners.",
          "Give the product or service an honest, natural role.",
        ],
      },
    ],
    conclusion:
      "Will people remember what you discounted, or how you made them feel?",
    ctaHeading: "Ready to implement festive narrative into your growth plan?",
    contactTopic: "Questions About Festive Brand Psychology & Advertising",
    related: [
      {
        badge: "ARTICLE",
        readTime: "6 min read",
        title: "Brand Narrative as Growth Moat for B2B Enterprises",
        excerpt:
          "Packaging and pricing converge fast; editorial positioning compounds enterprise trust.",
        href: "/services/perspective/articles/brand-narrative-moat",
      },
      {
        badge: "PLAYBOOK",
        readTime: "12 min read",
        title: "The Complete B2B Rebranding Playbook",
        excerpt:
          "From visual system audits to board-level rollout without downtime.",
        href: "/services/perspective/articles/b2b-rebranding-playbook",
      },
      {
        badge: "RESOURCE",
        readTime: "10 min read",
        title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
        excerpt: "Audio signal chains, multi-cam switching, and syndication.",
        href: "/services/perspective/articles/executive-broadcast-guide",
      },
    ],
  },

  "brand-narrative-moat": {
    slug: "brand-narrative-moat",
    badge: "ARTICLE",
    section: "articles",
    sectionLabel: "Articles & Insights",
    category: "Brand Strategy & Narrative",
    readTime: "6 min read",
    title: "Brand Narrative as Growth Moat for B2B Enterprises",
    subtitle:
      "When features and pricing converge fast, editorial positioning and institutional clarity become your compounding advantage.",
    author: "DNPAS Brand Council",
    authorInitials: "BC",
    practice: "Enterprise Positioning & Narrative Desk",
    date: "October 2026",
    bannerTag: "Enterprise Positioning Ledger",
    bannerTitle: "Narrative as a Defensible Moat",
    bannerCaption: "Clarity. Proof. Boardroom Conviction.",
    diagramNodes: ["Thesis", "Proof", "Pipeline"],
    takeaways: [
      "Procurement committees stall on perceived execution risk more than missing feature checkboxes.",
      "A single narrative lexicon across web, sales decks, and case briefs shortens buying cycles.",
      "Category framing lets B2B firms defend pricing without endless discounting.",
      "Consistent editorial publishing compounds organic authority across every quarter.",
    ],
    metrics: [
      {
        value: "1 Lexicon",
        label: "Aligned messaging across web, decks, and outbound sales",
        accent: "text-[#0077ff]",
      },
      {
        value: "Shorter Cycles",
        label: "Faster stakeholder alignment during enterprise diligence",
        accent: "text-[#00d2ff]",
      },
      {
        value: "4 Pillars",
        label: "Thesis, proof points, architecture notes, and ROI math",
        accent: "text-[#0b44b8]",
      },
    ],
    sections: [
      {
        heading: "Why Feature Parity Erodes Margins",
        paragraphs: [
          "Competitors can copy landing page claims and pricing tiers in weeks. What takes years to replicate is an unmistakable point of view backed by verifiable delivery.",
          "Enterprise buyers look for signals that a partner understands governance, SLAs, and multi-department handoffs before signing.",
        ],
        bullets: [
          "Lead with operational outcomes instead of raw tool lists.",
          "Publish architecture trade-offs so technical buyers self-qualify.",
          "Anchor case studies on before/after cycle times and risk reduction.",
        ],
      },
      {
        heading: "Building Your B2B Narrative Stack",
        paragraphs: [
          "Treat your website and perspective hub as the source of truth for every sales conversation.",
        ],
        ordered: [
          "Audit the friction points prospects raise in discovery calls.",
          "Write a 3-sentence category thesis with zero jargon.",
          "Attach concrete proof artifacts to every service pillar.",
        ],
      },
    ],
    conclusion:
      "Packaging and pricing converge fast—editorial conviction is what compounds.",
    ctaHeading: "Need a sharper B2B narrative for your next launch?",
    contactTopic: "Questions About B2B Brand Narrative & Positioning",
    related: [
      {
        badge: "ARTICLE",
        readTime: "8 min read",
        title: "The Psychology Behind Festive & Peak-Season Campaigns",
        excerpt: "How emotions and storytelling drive high-intent buying decisions.",
        href: "/services/perspective/articles/peak-season-campaigns",
      },
      {
        badge: "PLAYBOOK",
        readTime: "12 min read",
        title: "The Complete B2B Rebranding Playbook",
        excerpt: "Zero-downtime identity migration and stakeholder rollout.",
        href: "/services/perspective/articles/b2b-rebranding-playbook",
      },
      {
        badge: "RESOURCE",
        readTime: "10 min read",
        title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
        excerpt: "Founder-led authority without bloated production overhead.",
        href: "/services/perspective/articles/executive-broadcast-guide",
      },
    ],
  },

  "b2b-rebranding-playbook": {
    slug: "b2b-rebranding-playbook",
    badge: "PLAYBOOK",
    section: "guides",
    sectionLabel: "Guides & Resources",
    category: "Brand Architecture & Rollout",
    readTime: "12 min read",
    title: "The Complete B2B Rebranding Playbook",
    subtitle:
      "From visual system audits and URL redirects to board-level rollout without downtime or SEO loss.",
    author: "DNPAS Brand Strategy Guild",
    authorInitials: "BS",
    practice: "Design Systems & Migration Practice",
    date: "October 2026",
    bannerTag: "Zero-Downtime Rollout Blueprint",
    bannerTitle: "The Complete B2B Rebranding Playbook",
    bannerCaption: "Audit. Freeze Tokens. Ship Cleanly.",
    diagramNodes: ["Audit", "Tokens", "Cutover"],
    takeaways: [
      "Freeze design tokens, typography, and border rules before refactoring routes.",
      "Map 301 redirects, canonicals, and sitemaps prior to DNS cutover.",
      "Brief internal teams and sales reps before public announcements go live.",
      "Run post-launch telemetry checks on inquiry forms and core routes.",
    ],
    metrics: [
      {
        value: "5 Phases",
        label: "Audit, positioning, design tokens, staging QA, rollout",
        accent: "text-[#00d2ff]",
      },
      {
        value: "0 Downtime",
        label: "Staged route verification before traffic switch",
        accent: "text-[#0077ff]",
      },
      {
        value: "100% Parity",
        label: "Redirect coverage for legacy service and hub URLs",
        accent: "text-[#0b44b8]",
      },
    ],
    sections: [
      {
        heading: "Phase 1–2: Audit & Token Freeze",
        paragraphs: [
          "Most rebrands slip during implementation because color roles, spacing scales, and component states are invented page by page.",
          "Document every existing route, form endpoint, and third-party embed before touching visual components.",
        ],
        bullets: [
          "Inventory legacy URLs, backlinks, and high-traffic landing pages.",
          "Lock surface, border, and accent tokens in one shared layer.",
        ],
      },
      {
        heading: "Phase 3–5: Staging, Cutover & Governance",
        paragraphs: [
          "Verify mobile navigation, mega-menus, and dynamic routes under production-like builds.",
        ],
        ordered: [
          "Validate 301 maps and metadata on staging.",
          "Execute cutover during low-traffic window.",
          "Monitor 404 logs and lead submissions for 14 days.",
        ],
      },
    ],
    conclusion:
      "Disciplined sequencing turns a risky rebrand into an immediate trust upgrade.",
    ctaHeading: "Planning a B2B rebrand or platform migration?",
    contactTopic: "Questions About Rebranding Playbooks & Migration",
    related: [
      {
        badge: "ARTICLE",
        readTime: "6 min read",
        title: "Brand Narrative as Growth Moat for B2B Enterprises",
        excerpt: "Aligning positioning with your new visual and web architecture.",
        href: "/services/perspective/articles/brand-narrative-moat",
      },
      {
        badge: "ARTICLE",
        readTime: "8 min read",
        title: "The Psychology Behind Festive & Peak-Season Campaigns",
        excerpt: "Launching campaigns cleanly after a brand refresh.",
        href: "/services/perspective/articles/peak-season-campaigns",
      },
      {
        badge: "RESOURCE",
        readTime: "10 min read",
        title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
        excerpt: "Pairing your new identity with executive video.",
        href: "/services/perspective/articles/executive-broadcast-guide",
      },
    ],
  },

  "executive-broadcast-guide": {
    slug: "executive-broadcast-guide",
    badge: "PLAYBOOK",
    section: "resources",
    sectionLabel: "Guides & Resources",
    category: "Media, Podcast & Production",
    readTime: "10 min read",
    title: "Studio-Grade Executive Broadcasts on a Disciplined Budget",
    subtitle:
      "Audio signal chains, multi-cam switching, and episode-to-brief syndication for founders and advisory teams.",
    author: "DNPAS Studio Team",
    authorInitials: "ST",
    practice: "Media, Podcast & Production Desk",
    date: "October 2026",
    bannerTag: "Broadcast & Syndication Spec",
    bannerTitle: "Executive Broadcasts Without Bloat",
    bannerCaption: "Acoustics. Signal Chain. Repurposing.",
    diagramNodes: ["Acoustics", "Capture", "Syndicate"],
    takeaways: [
      "Clean room acoustics and isolated mic gain outrank expensive camera swaps.",
      "Batch-record episodes with locked lighting and loudness targets.",
      "Turn every long-form session into written briefs, quotes, and short clips.",
      "Host transcripts and key takeaways inside your owned perspective hub.",
    ],
    metrics: [
      {
        value: "6–8 Clips",
        label: "Repurposed distribution assets per recording session",
        accent: "text-[#0077ff]",
      },
      {
        value: "-14 LUFS",
        label: "Consistent loudness target for web and podcast feeds",
        accent: "text-[#00d2ff]",
      },
      {
        value: "Multi-Cam",
        label: "Clean switching between speaker and framing angles",
        accent: "text-[#0b44b8]",
      },
    ],
    sections: [
      {
        heading: "Signal Chain & Room Discipline",
        paragraphs: [
          "Viewers forgive modest set dressing, but echoey audio or clipped dialogue ends retention immediately.",
          "Test headphones, backup tracks, and framing 15 minutes before guests sit down.",
        ],
        bullets: [
          "Eliminate HVAC hum and hard reflections first.",
          "Record local ISO tracks as a safety net.",
        ],
      },
      {
        heading: "Syndication Workflow",
        paragraphs: [
          "Distribution should be planned in the brief—not improvised after export.",
        ],
        ordered: [
          "Mark timestamps for top 3 insights during recording.",
          "Publish the full brief with structured headings.",
          "Share targeted clips with prospects and partners.",
        ],
      },
    ],
    conclusion:
      "A disciplined studio workflow turns leadership conversations into durable equity.",
    ctaHeading: "Want to launch a founder podcast or executive video desk?",
    contactTopic: "Questions About Executive Broadcasts & Production",
    related: [
      {
        badge: "ARTICLE",
        readTime: "8 min read",
        title: "The Psychology Behind Festive & Peak-Season Campaigns",
        excerpt: "Using story-led video during high-intent seasons.",
        href: "/services/perspective/articles/peak-season-campaigns",
      },
      {
        badge: "ARTICLE",
        readTime: "6 min read",
        title: "Brand Narrative as Growth Moat for B2B Enterprises",
        excerpt: "Structuring executive points of view for B2B buyers.",
        href: "/services/perspective/articles/brand-narrative-moat",
      },
      {
        badge: "PLAYBOOK",
        readTime: "12 min read",
        title: "The Complete B2B Rebranding Playbook",
        excerpt: "Aligning media assets with your design system.",
        href: "/services/perspective/articles/b2b-rebranding-playbook",
      },
    ],
  },
};

function PerspectiveArticleContent() {
  const params = useParams<{ slug?: string }>();
  const slug = params?.slug ?? "peak-season-campaigns";
  const article =
    ARTICLES_BY_SLUG[slug] ?? ARTICLES_BY_SLUG["peak-season-campaigns"];
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
      className={`min-h-screen bg-white text-[#0b101d] py-10 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#0b101d]/65"
        >
          <Link href="/" className="hover:text-[#0077ff]">
            Home
          </Link>
          <span>&gt;</span>
          <Link href="/services/perspective" className="hover:text-[#0077ff]">
            Perspective
          </Link>
          <span>&gt;</span>
          <Link
            href={`/services/perspective/${article.section}`}
            className="hover:text-[#0077ff]"
          >
            {article.sectionLabel}
          </Link>
          <span>&gt;</span>
          <span className="font-bold text-[#0b101d]">{article.title}</span>
        </nav>

        <Link
          href="/services/perspective"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077ff] hover:text-[#00d2ff]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Perspective Hub</span>
        </Link>

        {/* Header Card — white */}
        <header className="bg-white rounded-2xl p-6 sm:p-10 space-y-6 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-[#0077ff]/30 bg-[#0077ff]/10 text-[#0077ff]">
              {article.badge}
            </span>
            <span className="px-2.5 py-1 rounded-md border border-[#0b101d]/10 text-xs font-semibold text-[#0b101d]/75">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-xs text-[#0b101d]/60">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b101d 0%, #0b44b8 45%, #0077ff 75%, #00d2ff 100%)",
            }}
          >
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#0b101d]/75 leading-relaxed max-w-3xl">
            {article.subtitle}
          </p>

          <div className="pt-4 border-t border-[#0b101d]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full text-white font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                {article.authorInitials}
              </div>
              <div>
                <p className="text-sm font-bold text-[#0b101d]">
                  {article.author}
                </p>
                <p className="text-xs text-[#0b101d]/60">
                  {article.practice} · {article.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#0b101d]/70">
              <Share2 className="w-3.5 h-3.5 text-[#0077ff]" />
              <span className="font-semibold">Share:</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0b101d]/10 bg-[#f8f9fb] hover:border-[#0077ff]/50 hover:text-[#0077ff] font-bold cursor-pointer transition"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0077ff]" />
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
        </header>

        {/* Banner Card — dark navy + blue gradient */}
        <div
          className="rounded-2xl p-6 sm:p-8 text-white shadow-[0_20px_55px_rgba(11,16,29,0.22)]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 25%, rgba(0, 119, 255, 0.35), transparent 55%), radial-gradient(circle at 84% 78%, rgba(0, 210, 255, 0.28), transparent 55%), linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.18em] text-[#00d2ff]">
                {article.bannerTag}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {article.bannerTitle}
              </h2>
              <p className="text-sm text-white/80">{article.bannerCaption}</p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-2.5">
              {article.diagramNodes.map((node, i) => (
                <div
                  key={node}
                  className="bg-white/10 border border-white/20 rounded-xl p-3 text-center backdrop-blur-sm"
                >
                  <p className="font-[family-name:var(--font-mono)] text-[10px] text-[#33ffd1] font-bold">
                    0{i + 1}
                  </p>
                  <p className="text-xs font-extrabold mt-1 text-white">
                    {node}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Takeaways — white card */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 space-y-4 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]">
          <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#0077ff]">
            <Sparkles className="w-4 h-4 text-[#33ffd1]" />
            <span>Executive Brief &amp; Key Takeaways</span>
          </div>
          <ul className="space-y-3">
            {article.takeaways.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-3 text-sm sm:text-base text-[#0b101d]/85"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0077ff] shrink-0 mt-1" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Metrics — white cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {article.metrics.map((m) => (
            <div
              key={m.value}
              className="bg-white rounded-2xl p-6 space-y-2 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]"
            >
              <p
                className={`text-2xl sm:text-3xl font-extrabold ${m.accent}`}
              >
                {m.value}
              </p>
              <p className="text-xs sm:text-sm text-[#0b101d]/70 leading-relaxed">
                {m.label}
              </p>
            </div>
          ))}
        </section>

        {/* Article Body — white card */}
        <article className="bg-white rounded-2xl p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#0b101d]/85 leading-relaxed shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]">
          {article.sections.map((sec, idx) => (
            <section
              key={sec.heading}
              className={`space-y-3 ${
                idx > 0 ? "border-t border-[#0b101d]/10 pt-7" : ""
              }`}
            >
              <h2
                className="text-2xl font-extrabold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 marker:text-[#0077ff]">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.ordered && (
                <ol className="list-decimal pl-5 space-y-1.5 marker:text-[#0077ff] marker:font-bold">
                  {sec.ordered.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ol>
              )}
            </section>
          ))}

          <section className="border-t border-[#0b101d]/10 pt-6">
            <p className="text-lg font-extrabold text-[#0b101d]">
              {article.conclusion}
            </p>
          </section>
        </article>

        {/* Author Box — white */}
        <section className="bg-white rounded-2xl p-6 flex items-start gap-4 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]">
          <div
            className="w-12 h-12 rounded-full text-white font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center shrink-0"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            {article.authorInitials}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-extrabold text-[#0b101d]">
                {article.author}
              </h3>
              <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase px-2 py-0.5 rounded-md border border-[#0077ff]/30 bg-[#0077ff]/10 text-[#0077ff]">
                AUTHOR
              </span>
            </div>
            <p className="text-xs font-semibold text-[#0077ff]">
              {article.practice} at {DNPAS_CONTACT.company}
            </p>
          </div>
        </section>

        {/* CTA — dark blue gradient */}
        <section
          className="text-white rounded-2xl p-7 sm:p-10 space-y-4 shadow-[0_20px_55px_rgba(11,16,29,0.22)]"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #0b101d 0%, #0b44b8 55%, #0b101d 100%)",
          }}
        >
          <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#00d2ff]">
            Implementation Advisory
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {article.ctaHeading}
          </h2>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-white text-sm font-bold shadow-[0_10px_28px_rgba(0,119,255,0.4)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] transition"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0077ff, #00d2ff)",
              }}
            >
              <span>Discuss Your Growth Requirements</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={DNPAS_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 text-white text-sm font-bold hover:bg-white/10 transition"
            >
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </section>

        {/* Related — white cards */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b101d]">
              Related Perspectives &amp; Frameworks
            </h2>
            <Link
              href="/services/perspective"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0077ff] hover:text-[#00d2ff]"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {article.related.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative bg-white rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 overflow-hidden shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5"
              >
                {/* Hover gradient overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-mono)] font-bold uppercase mb-3">
                    <span className="px-2 py-0.5 rounded-md bg-[#0077ff]/10 text-[#0077ff] border border-[#0077ff]/30 group-hover:bg-white/20 group-hover:text-white group-hover:border-white/30 transition">
                      {item.badge}
                    </span>
                    <span className="text-[#0b101d]/55 group-hover:text-white/75">
                      {item.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0b101d] group-hover:text-white leading-snug transition">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#0b101d]/70 group-hover:text-white/85 line-clamp-3 transition">
                    {item.excerpt}
                  </p>
                </div>
                <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0077ff] group-hover:text-white transition">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact Strip — white */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)]">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077ff]">
              {article.contactTopic}
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b101d]">
              Talk directly with {DNPAS_CONTACT.company}
            </h2>
            <p className="flex items-start gap-2 text-xs sm:text-sm text-[#0b101d]/75">
              <MapPin className="w-4 h-4 text-[#0077ff] shrink-0 mt-0.5" />
              <span>{DNPAS_CONTACT.address}</span>
            </p>
            <div className="flex flex-wrap gap-5 text-xs sm:text-sm font-semibold">
              <a
                href={DNPAS_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#0b101d] hover:text-[#0077ff] transition"
              >
                <Phone className="w-4 h-4 text-[#0077ff]" />
                <span>{DNPAS_CONTACT.phone}</span>
              </a>
              <a
                href={`mailto:${DNPAS_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 text-[#0b101d] hover:text-[#0077ff] transition"
              >
                <Mail className="w-4 h-4 text-[#0077ff]" />
                <span>{DNPAS_CONTACT.email}</span>
              </a>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white text-sm font-bold shadow-[0_10px_28px_rgba(0,119,255,0.4)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] transition-colors shrink-0 w-fit"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
            }}
          >
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </main>
  );
}

export default function PerspectiveArticlePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-white text-[#0b101d] py-12 px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl p-8 text-sm font-semibold shadow-[0_14px_40px_rgba(11,16,29,0.10)]">
            Loading article...
          </div>
        </main>
      }
    >
      <PerspectiveArticleContent />
    </Suspense>
  );
}