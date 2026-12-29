"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowRight,
  Clock,
  Download,
  Mail,
  MapPin,
  Phone,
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

export type PerspectiveLane = "all" | "articles-insights" | "guides-resources";

export interface PerspectiveCardItem {
  id: string;
  lane: Exclude<PerspectiveLane, "all">;
  badge: "ARTICLE" | "INSIGHT" | "GUIDE" | "RESOURCE";
  metaLabel: string;
  isToolKit?: boolean;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  initials: string;
  takeaways: string[];
}

const DNPAS_CONTACT = {
  office:
    "03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra",
  phone: "+91 81697 31592",
  phoneHref: "tel:+918169731592",
  whatsappHref: "https://wa.me/918169731592",
  email: "hello@dpastechno.com",
};

const PERSPECTIVE_ITEMS: PerspectiveCardItem[] = [
  {
    id: "pub-01",
    lane: "articles-insights",
    badge: "ARTICLE",
    metaLabel: "8 min read",
    title: "The Psychology Behind Festive & Peak-Season Campaigns",
    excerpt:
      "During high-demand quarters, brands spend heavily on campaigns and promos—yet only clear narratives hold attention and build trust.",
    author: "DNPAS Brand Council",
    date: "November 2026",
    initials: "BC",
    takeaways: [
      "Lock narrative pillars 6 weeks ahead of peak demand windows.",
      "Anchor campaigns on delivery reliability rather than discount noise.",
    ],
  },
  {
    id: "pub-02",
    lane: "articles-insights",
    badge: "ARTICLE",
    metaLabel: "6 min read",
    title:
      "Brand Narrative as Growth Moat: Why B2B Companies Win With Emotion-Driven Storytelling",
    excerpt:
      "Features and pricing converge quickly. Unpack how enterprise buyers evaluate credibility and long-term partnership fit.",
    author: "DNPAS Brand Council",
    date: "October 12, 2026",
    initials: "BC",
    takeaways: [
      "Translate technical architecture into measurable boardroom outcomes.",
      "Keep sales decks, web copy, and leadership briefs aligned.",
    ],
  },
  {
    id: "pub-03",
    lane: "articles-insights",
    badge: "ARTICLE",
    metaLabel: "5 min read",
    title:
      "Cracking the 3-Second Hook: Retention Engineering for High-Conversion Campaigns",
    excerpt:
      "Editing cadence, sound design discipline, and opening framing used by our studio team to keep viewer drop-off low.",
    author: "DNPAS Production Unit",
    date: "September 28, 2026",
    initials: "PU",
    takeaways: [
      "Open with the core tension or proof point before brand intros.",
      "Standardize caption hierarchy for sound-off mobile feeds.",
    ],
  },
  {
    id: "pub-04",
    lane: "articles-insights",
    badge: "ARTICLE",
    metaLabel: "8 min read",
    title:
      "The Organic & Paid Flywheel: Synchronizing Search Intent, Content & Media Buying",
    excerpt:
      "Siloed teams waste budget bidding blindly. Aligning search intent with editorial assets compounds acquisition efficiency.",
    author: "DNPAS Technical Architecture",
    date: "September 15, 2026",
    initials: "TA",
    takeaways: [
      "Map high-intent queries to pillar pages before scaling paid spend.",
      "Recycle winning paid hooks into evergreen technical guides.",
    ],
  },
  {
    id: "pub-05",
    lane: "articles-insights",
    badge: "INSIGHT",
    metaLabel: "6 min read",
    title:
      "2026 Digital Media Spend Benchmark: Where High-Growth Brands Are Shifting Capital",
    excerpt:
      "Our annual benchmark shows capital moving away from generic display toward structured video, advisory content, and owned channels.",
    author: "DNPAS Analytics Desk",
    date: "October 20, 2026",
    initials: "AD",
    takeaways: [
      "Rebalance 20–30% of static ad budgets into high-retention formats.",
      "Track blended CAC and pipeline velocity over last-click ROAS.",
    ],
  },
  {
    id: "pub-06",
    lane: "articles-insights",
    badge: "INSIGHT",
    metaLabel: "5 min read",
    title:
      "Omnichannel Conversion Rates Across DTC, SaaS & Enterprise: State of CRO",
    excerpt:
      "Why generic landing pages underperform—and which interactive UX patterns improve qualified demo and inquiry rates.",
    author: "DNPAS CRO Practice",
    date: "October 05, 2026",
    initials: "CP",
    takeaways: [
      "Reduce form friction with progressive scope qualification.",
      "Pair every service module with clear SLA and deliverable proof.",
    ],
  },
  {
    id: "pub-07",
    lane: "articles-insights",
    badge: "INSIGHT",
    metaLabel: "6 min read",
    title:
      "The Unmeasured Pipeline: How Branded Podcasts Drive Enterprise Deals",
    excerpt:
      "Evaluating shows only on download counts misses executive influence. See how founder-led episodes shorten enterprise trust cycles.",
    author: "DNPAS Audio & Media Desk",
    date: "September 22, 2026",
    initials: "AM",
    takeaways: [
      "Invite target buyers, advisors, and operators as guests.",
      "Distribute indexed clips to account-based sales teams.",
    ],
  },
  {
    id: "pub-08",
    lane: "articles-insights",
    badge: "INSIGHT",
    metaLabel: "5 min read",
    title:
      "AI-Assisted Media & Human Art Direction: Scaling Output Without Dilution",
    excerpt:
      "Unchecked automation creates generic noise. Follow our hybrid review workflow for consistent brand typography and color.",
    author: "DNPAS Innovation Lab",
    date: "September 10, 2026",
    initials: "IL",
    takeaways: [
      "Lock color tokens, grids, and art direction before generation.",
      "Require human editorial sign-off on all external deliverables.",
    ],
  },
  {
    id: "pub-09",
    lane: "guides-resources",
    badge: "GUIDE",
    metaLabel: "12 min read",
    title:
      "The Complete B2B Rebranding Playbook: From Visual System to Rollout",
    excerpt:
      "Rebranding an established enterprise requires disciplined sequencing. Use this 5-phase blueprint for zero-downtime migration.",
    author: "DNPAS Brand Strategy Guild",
    date: "October 15, 2026",
    initials: "BS",
    takeaways: [
      "Audit legacy routes, 301 redirects, and DNS records prior to launch.",
      "Roll out internal guidelines ahead of public announcements.",
    ],
  },
  {
    id: "pub-10",
    lane: "guides-resources",
    badge: "GUIDE",
    metaLabel: "10 min read",
    title:
      "Studio Quality on a Disciplined Budget: Podcast Production Blueprint",
    excerpt:
      "Hardware checklists, acoustic treatment formulas, multi-cam switching, and guest prep workflows built for lean teams.",
    author: "DNPAS Studio Team",
    date: "October 01, 2026",
    initials: "ST",
    takeaways: [
      "Treat room reflections and mic gain staging as top priority.",
      "Batch-record episodes with uniform lighting and audio stems.",
    ],
  },
  {
    id: "pub-11",
    lane: "guides-resources",
    badge: "GUIDE",
    metaLabel: "9 min read",
    title:
      "Programmatic & Technical SEO: Scaling Organic Inbound Safely",
    excerpt:
      "How modern search engines index structured entities—and how to architect hub-and-spoke service pages without thin bloat.",
    author: "DNPAS Search Engineering",
    date: "September 18, 2026",
    initials: "SE",
    takeaways: [
      "Enforce clean canonicals, metadata, and internal hub linking.",
      "Prioritize page speed and Core Web Vitals across mobile views.",
    ],
  },
  {
    id: "pub-12",
    lane: "guides-resources",
    badge: "GUIDE",
    metaLabel: "8 min read",
    title:
      "Advertising Compliance & Digital Governance: Founder Defense Handbook",
    excerpt:
      "As campaigns scale, disclosures, claim substantiation, and data hygiene become critical to protect brand equity.",
    author: "DNPAS Legal & Governance Practice",
    date: "September 05, 2026",
    initials: "LG",
    takeaways: [
      "Document proof for performance claims before publishing.",
      "Maintain consent logs and retention policies across forms.",
    ],
  },
  {
    id: "pub-13",
    lane: "guides-resources",
    badge: "RESOURCE",
    metaLabel: "Tool Kit",
    isToolKit: true,
    title: "Marketing Budget Allocation & Media Mix Framework (Q1–Q4 Model)",
    excerpt:
      "Model blended efficiency, channel caps, and quarterly contingencies across performance, brand, and advisory initiatives.",
    author: "DNPAS Financial Strategy Desk",
    date: "October 16, 2026",
    initials: "FS",
    takeaways: [
      "Separate always-on demand capture from quarterly experiments.",
      "Review payback windows monthly with Finance & CFO leads.",
    ],
  },
  {
    id: "pub-14",
    lane: "guides-resources",
    badge: "RESOURCE",
    metaLabel: "Tool Kit",
    isToolKit: true,
    title: "Comprehensive Brand Messaging & Positioning Audit Checklist",
    excerpt:
      "Diagnostic scorecard to identify jargon traps, weak value propositions, and inconsistent pillar messaging.",
    author: "DNPAS Brand Council",
    date: "October 08, 2026",
    initials: "BC",
    takeaways: [
      "Score hero clarity, proof depth, and CTA specificity out of 100.",
      "Assign owners to top 3 conversion blockers per sprint.",
    ],
  },
  {
    id: "pub-15",
    lane: "guides-resources",
    badge: "RESOURCE",
    metaLabel: "Tool Kit",
    isToolKit: true,
    title: "High-Velocity Editorial & Social Planning Matrix",
    excerpt:
      "Coordinate multi-channel publishing calendars, hook variations, and approval SLAs without last-minute bottlenecks.",
    author: "DNPAS Social & Community Desk",
    date: "September 25, 2026",
    initials: "SC",
    takeaways: [
      "Group posts by pillar to keep monthly coverage balanced.",
      "Define clear draft, legal, and final-master checkpoints.",
    ],
  },
  {
    id: "pub-16",
    lane: "guides-resources",
    badge: "RESOURCE",
    metaLabel: "Tool Kit",
    isToolKit: true,
    title: "Creative Video Brief Template for Production Teams",
    excerpt:
      "Align deliverables, aspect ratios, shot lists, and revision limits upfront to prevent costly reshoots.",
    author: "DNPAS Production Unit",
    date: "September 12, 2026",
    initials: "PU",
    takeaways: [
      "Specify primary hook, target persona, and CTA before shooting.",
      "Lock audio/color specs and delivery formats in the brief.",
    ],
  },
];

interface PerspectiveCardsGridProps {
  lane?: PerspectiveLane;
}

export default function PerspectiveCardsGrid({
  lane = "all",
}: PerspectiveCardsGridProps) {
  const [selectedItem, setSelectedItem] = useState<PerspectiveCardItem | null>(
    null
  );

  const items = useMemo(() => {
    if (lane === "all") return PERSPECTIVE_ITEMS;
    return PERSPECTIVE_ITEMS.filter((item) => item.lane === lane);
  }, [lane]);

  return (
    <section
      className={`w-full bg-[#EBE6DC] text-[#2B3E4A] py-8 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-xs text-[#2B3E4A]/75">
          <p>
            Showing{" "}
            <span className="font-extrabold text-[#2B3E4A]">{items.length}</span>{" "}
            publications
          </p>
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#417D7A]">
            DNPAS Techno Editorial Ledger
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const isGuideOrResource =
              item.badge === "GUIDE" || item.badge === "RESOURCE";

            return (
              <article
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="bg-[#FAF8F5] border border-[#2B3E4A]/20 hover:border-[#417D7A] rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-colors group"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border ${
                        isGuideOrResource
                          ? "bg-[#C85A32]/10 text-[#C85A32] border-[#C85A32]/30"
                          : "bg-[#417D7A]/10 text-[#417D7A] border-[#417D7A]/30"
                      }`}
                    >
                      {item.badge}
                    </span>

                    <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] text-[#2B3E4A]/65">
                      {item.isToolKit ? (
                        <Download className="w-3.5 h-3.5 text-[#417D7A]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-[#2B3E4A]/50" />
                      )}
                      <span>{item.metaLabel}</span>
                    </span>
                  </div>

                  {/* Title & Excerpt */}
                  <h2 className="text-lg font-extrabold text-[#2B3E4A] group-hover:text-[#C85A32] transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#2B3E4A]/75 leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>

                {/* Footer Row */}
                <div className="mt-6 pt-4 border-t border-[#2B3E4A]/15 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-[#2B3E4A] text-[#EBE6DC] font-[family-name:var(--font-mono)] text-[10px] font-bold flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#2B3E4A] truncate">
                        {item.author}
                      </p>
                      <p className="text-[11px] text-[#2B3E4A]/60 truncate">
                        {item.date}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#417D7A] group-hover:text-[#C85A32] shrink-0">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Publication Brief & DNPAS Techno Contact Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#2B3E4A]/65 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#EBE6DC] text-[#2B3E4A] border border-[#2B3E4A] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#2B3E4A]/20">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[#417D7A]">
                {selectedItem.badge} · {selectedItem.metaLabel}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close brief"
                className="p-1 text-[#2B3E4A] hover:text-[#C85A32] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold leading-snug text-[#2B3E4A]">
                  {selectedItem.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#2B3E4A]/85 leading-relaxed">
                  {selectedItem.excerpt}
                </p>
              </div>

              <div className="border-t border-b border-[#2B3E4A]/20 py-4 space-y-2">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#C85A32]">
                  Key Takeaways
                </p>
                <ul className="space-y-2 text-sm text-[#2B3E4A]/90">
                  {selectedItem.takeaways.map((point, idx) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="font-[family-name:var(--font-mono)] font-bold text-[#417D7A]">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* DNPAS Techno Contact Strip */}
              <div className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-4 space-y-2 text-xs text-[#2B3E4A]/85">
                <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest text-[#417D7A]">
                  DNPAS Techno Advisory Desk
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C85A32] shrink-0 mt-0.5" />
                  <span>{DNPAS_CONTACT.office}</span>
                </p>
                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={DNPAS_CONTACT.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold hover:text-[#C85A32]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#417D7A]" />
                    <span>{DNPAS_CONTACT.phone}</span>
                  </a>
                  <a
                    href={`mailto:${DNPAS_CONTACT.email}`}
                    className="inline-flex items-center gap-1.5 font-semibold hover:text-[#C85A32]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#417D7A]" />
                    <span>{DNPAS_CONTACT.email}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={DNPAS_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg border border-[#2B3E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#417D7A] hover:text-[#EBE6DC] transition-colors"
                >
                  WhatsApp Desk
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] transition-colors"
                >
                  <span>Book Consultation</span>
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