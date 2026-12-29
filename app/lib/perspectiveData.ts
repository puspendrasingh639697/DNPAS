export type PerspectiveSectionKey =
  | "articles"
  | "insights"
  | "guides"
  | "resources";

export interface PerspectivePublication {
  slug: string;
  code: string;
  section: PerspectiveSectionKey;
  badge: "ARTICLE" | "INSIGHT" | "GUIDE" | "RESOURCE";
  sectionLabel: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  excerpt: string;
  author: string;
  practice: string;
  date: string;
  initials: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const DNPAS_DESK = {
  company: "DNPAS Techno",
  office:
    "03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD Belapur, Navi Mumbai, Maharashtra",
  phone: "+91 81697 31592",
  phoneHref: "tel:+918169731592",
  whatsappHref: "https://wa.me/918169731592",
  email: "hello@dpastechno.com",
};

export const PERSPECTIVE_SECTIONS: Record<
  PerspectiveSectionKey,
  {
    label: string;
    heading: string;
    description: string;
    accentHex: string;
  }
> = {
  articles: {
    label: "Articles & Insights",
    heading: "Strategy Articles",
    description:
      "Long-form essays on positioning, narrative moats, and high-intent demand architecture.",
    accentHex: "#417D7A",
  },
  insights: {
    label: "Industry Insights",
    heading: "Market Benchmarks",
    description:
      "Spend allocations, conversion diagnostics, and operational signals across mid-market teams.",
    accentHex: "#417D7A",
  },
  guides: {
    label: "Guides & Resources",
    heading: "Execution Playbooks",
    description:
      "Step-by-step migration blueprints, studio checklists, and governance handbooks.",
    accentHex: "#C85A32",
  },
  resources: {
    label: "Resources & Kits",
    heading: "Guides & Resources Playbooks",
    description:
      "Actionable blueprints, budgets, audits, and templates built for founders and advisory desks.",
    accentHex: "#C85A32",
  },
};

export const PERSPECTIVE_PUBLICATIONS: PerspectivePublication[] = [
  {
    slug: "peak-season-campaigns",
    code: "ART-01",
    section: "articles",
    badge: "ARTICLE",
    sectionLabel: "Articles & Insights",
    category: "Brand Strategy & Narrative",
    readTime: "8 min read",
    title: "The Psychology Behind Festive & Peak-Season Campaigns",
    subtitle:
      "How emotions, storytelling, nostalgia, and structured narrative cadence drive high-intent festive buying decisions.",
    excerpt:
      "During high-demand quarters, brands spend heavily on campaigns and promos—yet only clear narratives hold attention and build trust.",
    author: "DNPAS Brand Council",
    practice: "Brand Narrative & Consumer Psychology Practice",
    date: "November 2026",
    initials: "BC",
    paragraphs: [
      "Peak commercial windows compress buyer attention. When every competitor increases bid density and pushes short-term discounts, price promotions lose differentiation within hours.",
      "High-retention campaigns anchor on familiarity, proof of delivery, and a single unmistakable promise before media spend scales.",
      "Aligning creative hooks with post-click landing architecture protects margin while keeping acquisition costs predictable.",
    ],
    keyTakeaways: [
      "Lock narrative pillars at least 6 weeks before peak media auctions.",
      "Pair founder-led proof with transparent SLA and fulfillment details.",
      "Retarget by intent tier rather than serving one generic promo.",
    ],
  },
  {
    slug: "brand-narrative-moat",
    code: "ART-02",
    section: "articles",
    badge: "ARTICLE",
    sectionLabel: "Articles & Insights",
    category: "Brand Strategy & Narrative",
    readTime: "6 min read",
    title:
      "Brand Narrative as Growth Moat: Why B2B Companies Win With Emotion-Driven Storytelling",
    subtitle:
      "Features and pricing converge quickly; board-level clarity and institutional trust remain the primary conversion lever.",
    excerpt:
      "Features and pricing are commoditized in weeks. Unpack why enterprise buyers commit to disciplined narratives.",
    author: "DNPAS Brand Council",
    practice: "Enterprise Positioning Desk",
    date: "October 12, 2026",
    initials: "BC",
    paragraphs: [
      "Technical parity across SaaS, advisory, and logistics stacks is faster than ever. Procurement committees rarely reject a vendor on missing checkboxes alone—they stall on perceived execution risk.",
      "A coherent narrative connects architecture decisions directly to revenue protection, compliance readiness, and team velocity.",
    ],
    keyTakeaways: [
      "Lead hero messaging with operational outcomes, not raw feature lists.",
      "Keep sales decks, case briefs, and navigation copy on one lexicon.",
    ],
  },
  {
    slug: "ai-spend-benchmark-2026",
    code: "INS-03",
    section: "insights",
    badge: "INSIGHT",
    sectionLabel: "Industry Insights",
    category: "Performance & AI",
    readTime: "6 min read",
    title:
      "2026 Digital Media Spend Benchmark: Where High-Growth Brands Are Shifting Capital",
    subtitle:
      "Capital migration from generic display toward structured video, owned hubs, and advisory workflows.",
    excerpt:
      "Annual benchmark tracking how scaling organizations balance paid capture with editorial compounding.",
    author: "DNPAS Analytics Desk",
    practice: "Capital & Media Efficiency Practice",
    date: "October 20, 2026",
    initials: "AD",
    paragraphs: [
      "Teams that treat paid acquisition and editorial publishing as separate silos face rising blended CAC.",
      "Reallocating a disciplined slice of budget into modular video and search-intent hubs lowers long-term dependency on auction spikes.",
    ],
    keyTakeaways: [
      "Measure blended payback alongside channel-level ROAS.",
      "Standardize UTM and inquiry attribution before scaling spend.",
    ],
  },
  {
    slug: "b2b-rebranding-playbook",
    code: "GDE-04",
    section: "guides",
    badge: "GUIDE",
    sectionLabel: "Guides & Resources",
    category: "Brand Strategy & Narrative",
    readTime: "12 min read",
    title:
      "The Complete B2B Rebranding Playbook: From Visual System to Rollout",
    subtitle:
      "A zero-downtime migration sequence covering IA, tokens, redirects, and stakeholder alignment.",
    excerpt:
      "Rebranding an established enterprise requires disciplined sequencing across engineering and brand teams.",
    author: "DNPAS Brand Strategy Guild",
    practice: "Identity & Design Systems Practice",
    date: "October 15, 2026",
    initials: "BS",
    paragraphs: [
      "Visual refreshes fail when typography, borders, and route structures are decided after component coding begins.",
      "Freeze semantic color and spacing tokens first, map 301 redirects early, and stage internal previews before DNS cutover.",
    ],
    keyTakeaways: [
      "Audit all legacy URLs, sitemaps, and social handles prior to launch.",
      "Ship a single header/footer shell across hubs to prevent state drift.",
    ],
  },
  {
    slug: "executive-broadcast-guide",
    code: "RES-05",
    section: "resources",
    badge: "RESOURCE",
    sectionLabel: "Resources & Kits",
    category: "Video & Podcasts",
    readTime: "Tool Kit",
    title:
      "Studio Quality on a Disciplined Budget: Podcast Production Blueprint",
    subtitle:
      "Signal chains, acoustic discipline, multi-cam switching, and syndication templates.",
    excerpt:
      "Avoid overspending on unused gear with a repeatable recording and mastering checklist.",
    author: "DNPAS Studio Team",
    practice: "Media, Podcast & Production Desk",
    date: "October 01, 2026",
    initials: "ST",
    paragraphs: [
      "Clean room acoustics and isolated microphone gain staging outperform camera upgrades in executive retention.",
      "Batching episodes with pre-defined chapter markers turns one studio day into months of distribution assets.",
    ],
    keyTakeaways: [
      "Lock audio loudness and stem exports before editing clips.",
      "Pair every episode with a written brief and key takeaways.",
    ],
  },
];

export function getPublicationBySlug(slug: string): PerspectivePublication {
  return (
    PERSPECTIVE_PUBLICATIONS.find((item) => item.slug === slug) ??
    PERSPECTIVE_PUBLICATIONS[0]
  );
}

export function getPublicationsBySection(
  section: string
): PerspectivePublication[] {
  if (
    section === "articles" ||
    section === "insights" ||
    section === "guides" ||
    section === "resources"
  ) {
    const exact = PERSPECTIVE_PUBLICATIONS.filter(
      (item) => item.section === section
    );
    return exact.length > 0 ? exact : PERSPECTIVE_PUBLICATIONS;
  }
  return PERSPECTIVE_PUBLICATIONS;
}