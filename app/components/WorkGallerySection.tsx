"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowRight,
  Building2,
  Calendar,
  Cpu,
  Eye,
  Globe,
  Layers,
  Palette,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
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

type CategoryId =
  | "all"
  | "ecommerce"
  | "b2b"
  | "community"
  | "creative";

interface ProjectItem {
  id: string;
  category: Exclude<CategoryId, "all">;
  badge: string;
  title: string;
  tagline: string;
  summary: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  accentHex: string;
  image: string;
  iconKey:
    | "dining"
    | "automation"
    | "community"
    | "ecommerce"
    | "b2b"
    | "creative";
}

const FILTER_TABS: { id: CategoryId; label: string; count: number }[] = [
  { id: "all", label: "All", count: 18 },
  { id: "ecommerce", label: "E-Commerce", count: 5 },
  { id: "b2b", label: "B2B & Corporate", count: 5 },
  { id: "community", label: "Community & Councils", count: 4 },
  { id: "creative", label: "Creative & Culture", count: 4 },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "bombay-velvet",
    category: "ecommerce",
    badge: "RESTAURANT & DINING",
    title: "Bombay Velvet",
    tagline: "A Digital Experience for Authentic Indian Dining",
    summary:
      "A culinary journey brought to life digitally—featuring curated menus, table bookings, and warm hospitality flows.",
    features: ["Menu & Dining Experience", "Bookings & Online Orders"],
    deliverables: [
      "Bespoke Brand UI & Responsive Web App",
      "Interactive Menu & Category Filtering",
      "Table Reservation & Direct Order Flow",
    ],
    timeline: "6 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project.png",
    iconKey: "dining",
  },
  {
    id: "sparktech-automation",
    category: "b2b",
    badge: "INDUSTRIAL AUTOMATION",
    title: "Sparktech Automation",
    tagline: "Engineering Clarity into Complex Systems.",
    summary:
      "A structured B2B enterprise platform showcasing industrial automation lines, technical specs, and quotation workflows.",
    features: ["Product Catalogue", "Technical Product Pages"],
    deliverables: [
      "Structured B2B Product Architecture",
      "Spec Sheets & RFQ Inquiry Funnel",
      "Mobile-Ready Enterprise Navigation",
    ],
    timeline: "8 Weeks",
    accentHex: "#0b44b8",
    image: "/projectimage/project1.png",
    iconKey: "automation",
  },
  {
    id: "dlc-forums",
    category: "community",
    badge: "GLOBAL LEADERSHIP COMMUNITY",
    title: "DLC Forums",
    tagline: "A Global Forum Network, Connected Digitally.",
    summary:
      "A modern community platform showcasing global chapters, executive membership onboarding, and curated events.",
    features: ["Community & Membership", "Chapters & Events"],
    deliverables: [
      "Chapter Discovery & Event Calendar",
      "Member Onboarding & Application Flow",
      "Responsive Editorial Hub",
    ],
    timeline: "7 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project2.png",
    iconKey: "community",
  },
  {
    id: "velora-living",
    category: "ecommerce",
    badge: "LUXURY HOME & COMMERCE",
    title: "Velora Living",
    tagline: "Curated Homeware With Frictionless Checkout.",
    summary:
      "High-conversion storefront architecture with fast filtering, room-based discovery, and streamlined mobile checkout.",
    features: ["Curated Storefront", "Express Checkout Flow"],
    deliverables: [
      "Collection Grids & Variant Selectors",
      "Fast Cart Drawer & Upsell Logic",
      "Core Web Vitals Optimization",
    ],
    timeline: "6 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project5.png",
    iconKey: "ecommerce",
  },
  {
    id: "aura-botanicals",
    category: "ecommerce",
    badge: "D2C SKINCARE & WELLNESS",
    title: "Aura Botanicals",
    tagline: "Clean Rituals Built for Repeat Retention.",
    summary:
      "Ingredient-led D2C storefront combining editorial product guides, routine bundles, and subscription replenishment.",
    features: ["Routine Bundles", "Ingredient Library"],
    deliverables: [
      "Subscription & Bundle Builder",
      "Educational Product Pages",
      "Retention-Focused Mobile UX",
    ],
    timeline: "5 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project6.png",
    iconKey: "ecommerce",
  },
  {
    id: "meridian-freight",
    category: "b2b",
    badge: "LOGISTICS & SUPPLY CHAIN",
    title: "Meridian Freight Systems",
    tagline: "Global Trade Routes, Simplified Online.",
    summary:
      "Corporate logistics hub covering LCL, FCL, Air, Customs, and live cargo quotation workflows for B2B shippers.",
    features: ["Service Pillar Pages", "Shipment Quote Funnel"],
    deliverables: [
      "Multi-Mode Logistics Information Architecture",
      "Structured RFQ & Tracking UI",
      "SEO-Ready Service Templates",
    ],
    timeline: "8 Weeks",
    accentHex: "#0b44b8",
    image: "/projectimage/project8.png",
    iconKey: "b2b",
  },
  {
    id: "apex-advisory",
    category: "b2b",
    badge: "FINANCE & COMPLIANCE",
    title: "Apex CFO Advisory",
    tagline: "Institutional Clarity for Scaling Founders.",
    summary:
      "Executive advisory website highlighting virtual CFO services, MIS reporting, statutory readiness, and client trust.",
    features: ["Advisory Frameworks", "Diagnostic Booking"],
    deliverables: [
      "Executive Service Matrix",
      "Lead Qualification & Booking Flow",
      "Board-Ready Brand System",
    ],
    timeline: "5 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project9.png",
    iconKey: "b2b",
  },
  {
    id: "founders-roundtable",
    category: "community",
    badge: "EXECUTIVE COUNCIL",
    title: "Founders Roundtable India",
    tagline: "Peer Councils Built for Decision-Makers.",
    summary:
      "Private leadership network platform featuring cohort schedules, member directories, and summit registrations.",
    features: ["Cohort Directory", "Summit Registration"],
    deliverables: [
      "Event & Cohort Landing Architecture",
      "Speaker & Partner Showcases",
      "Mobile-First RSVP Experience",
    ],
    timeline: "6 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project10.png",
    iconKey: "community",
  },
  {
    id: "atelier-kora",
    category: "creative",
    badge: "CREATIVE ARTS STUDIO",
    title: "Atelier Kora",
    tagline: "Visual Identity & Spatial Storytelling.",
    summary:
      "Minimalist portfolio platform built for an architecture and visual arts studio, prioritizing crisp grids and fast media.",
    features: ["Exhibition Archive", "Project Case Views"],
    deliverables: [
      "Editorial Grid & Filterable Archive",
      "High-Resolution Gallery Frames",
      "Commission Inquiry Flow",
    ],
    timeline: "4 Weeks",
    accentHex: "#0b44b8",
    image: "/projectimage/project12.png",
    iconKey: "creative",
  },
  {
    id: "sonance-media",
    category: "creative",
    badge: "MEDIA & PODCAST HOUSE",
    title: "Sonance Media Lab",
    tagline: "Executive Podcasts & Branded Cinema.",
    summary:
      "Production house showcase highlighting 4K corporate films, studio capabilities, and episode distribution hubs.",
    features: ["Showreel Hub", "Production Booking"],
    deliverables: [
      "Media Showcase & Filterable Reels",
      "Studio Package Matrix",
      "Direct Brief Submission Flow",
    ],
    timeline: "5 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project13.png",
    iconKey: "creative",
  },
  {
    id: "verve-lifestyle",
    category: "ecommerce",
    badge: "FASHION & D2C",
    title: "Verve Lifestyle",
    tagline: "Fashion Storefront Built for Mobile Curation.",
    summary:
      "Modern apparel storefront with lookbook grids, size guidance, and quick-add cart experience.",
    features: ["Lookbook Grid", "Quick-Add Cart"],
    deliverables: [
      "Shopify-Headless Architecture",
      "Variant & Size Guide Flows",
      "Upsell & Cross-Sell Modules",
    ],
    timeline: "6 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project15.png",
    iconKey: "ecommerce",
  },
  {
    id: "northstar-industries",
    category: "b2b",
    badge: "MANUFACTURING",
    title: "Northstar Industries",
    tagline: "Heavy Engineering, Structured Online.",
    summary:
      "Manufacturing catalog and tender-ready corporate site with downloadable spec sheets.",
    features: ["Product Lines", "RFQ Workflows"],
    deliverables: [
      "Industrial Catalog Architecture",
      "Spec Download Center",
      "Distributor Inquiry Routing",
    ],
    timeline: "7 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project16.png",
    iconKey: "automation",
  },
  {
    id: "civic-forum",
    category: "community",
    badge: "PUBLIC AFFAIRS",
    title: "Civic Forum Network",
    tagline: "Stakeholder Engagement Made Simple.",
    summary:
      "Public-facing governance platform with event registration, dialogue archives, and member directories.",
    features: ["Event Registration", "Dialogue Archive"],
    deliverables: [
      "Public Agenda Landing Pages",
      "Speaker & Member Directory",
      "Newsletter & Updates Module",
    ],
    timeline: "6 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project19.png",
    iconKey: "community",
  },
  {
    id: "lumina-gallery",
    category: "creative",
    badge: "ART & DESIGN",
    title: "Lumina Gallery",
    tagline: "Showcasing Contemporary Visual Artists.",
    summary:
      "Curated online gallery experience with artist profiles, exhibition timelines, and inquiry forms.",
    features: ["Artist Profiles", "Exhibition Timeline"],
    deliverables: [
      "Curated Grid Experience",
      "Artist Portfolio Pages",
      "Collector Inquiry Funnel",
    ],
    timeline: "5 Weeks",
    accentHex: "#0b44b8",
    image: "/projectimage/project20.png",
    iconKey: "creative",
  },
  {
    id: "crescent-logistics",
    category: "b2b",
    badge: "FREIGHT & CUSTOMS",
    title: "Crescent Logistics",
    tagline: "Cross-Border Freight, Digitally Orchestrated.",
    summary:
      "Logistics platform showcasing multi-modal freight solutions, customs clearance, and real-time tracking.",
    features: ["Multi-Modal Freight", "Tracking Portal"],
    deliverables: [
      "Service Pillar Architecture",
      "Quote & Tracking Flows",
      "Enterprise SEO Templates",
    ],
    timeline: "8 Weeks",
    accentHex: "#0b44b8",
    image: "/projectimage/project21.png",
    iconKey: "b2b",
  },
  {
    id: "team-spirit-club",
    category: "community",
    badge: "SPORTS & MEMBERSHIP",
    title: "Team Spirit Club",
    tagline: "Memberships, Events & Community Built Online.",
    summary:
      "Sports club website with membership tiers, event calendar, and digital onboarding.",
    features: ["Membership Plans", "Event Calendar"],
    deliverables: [
      "Tiered Membership Portal",
      "Event Registration Flows",
      "Member Communication Hub",
    ],
    timeline: "5 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project23.png",
    iconKey: "community",
  },
  {
    id: "mirage-films",
    category: "creative",
    badge: "FILM & MEDIA",
    title: "Mirage Films",
    tagline: "Cinematic Reels & Production Capabilities.",
    summary:
      "Film production showcase with showreel reels, crew profiles, and project inquiry workflows.",
    features: ["Showreel Hub", "Crew Profiles"],
    deliverables: [
      "Video Portfolio Architecture",
      "Production Inquiry Flow",
      "Responsive Player UX",
    ],
    timeline: "4 Weeks",
    accentHex: "#00d2ff",
    image: "/projectimage/project24.png",
    iconKey: "creative",
  },
  {
    id: "bloom-cosmetics",
    category: "ecommerce",
    badge: "BEAUTY & SKINCARE",
    title: "Bloom Cosmetics",
    tagline: "Clean Beauty, Elevated Storefront.",
    summary:
      "Beauty D2C storefront with ingredient-first storytelling, routine bundles, and frictionless checkout.",
    features: ["Routine Bundles", "Ingredient Library"],
    deliverables: [
      "Editorial Product Pages",
      "Subscription & Bundle Flows",
      "Mobile-First Checkout UX",
    ],
    timeline: "6 Weeks",
    accentHex: "#0077ff",
    image: "/projectimage/project15.png",
    iconKey: "ecommerce",
  },
];

function ProjectIcon({ iconKey }: { iconKey: ProjectItem["iconKey"] }) {
  switch (iconKey) {
    case "dining":
      return <UtensilsCrossed className="w-5 h-5" />;
    case "automation":
      return <Cpu className="w-5 h-5" />;
    case "community":
      return <Users className="w-5 h-5" />;
    case "ecommerce":
      return <ShoppingBag className="w-5 h-5" />;
    case "b2b":
      return <Building2 className="w-5 h-5" />;
    case "creative":
      return <Palette className="w-5 h-5" />;
  }
}

export default function WorkGallerySection() {
  const [activeTab, setActiveTab] = useState<CategoryId>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (activeTab === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeTab);
  }, [activeTab]);

  return (
    <section
      className={`w-full bg-white text-[#0b101d] pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Category Filter Bar */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#f8f9fb] border border-[#0b101d]/10 shadow-[0_10px_30px_rgba(11,16,29,0.08)]">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0077ff] text-white border-[#0077ff] shadow-[0_6px_18px_rgba(0,119,255,0.35)]"
                      : "bg-white text-[#0b101d]/75 border-transparent hover:border-[#0077ff]/40 hover:text-[#0077ff]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[10px] px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-[#0077ff]/10 text-[#0077ff]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-white rounded-md overflow-hidden flex flex-col justify-between cursor-pointer transition-all duration-300 shadow-[0_14px_40px_rgba(11,16,29,0.10),0_4px_12px_rgba(11,16,29,0.05)] hover:shadow-[0_24px_55px_rgba(0,119,255,0.22),0_8px_18px_rgba(0,210,255,0.15)] hover:-translate-y-1.5"
            >
              {/* Top Image Preview */}
              <div className="relative h-52 w-full overflow-hidden bg-[#0b101d]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle dark overlay at bottom for badge visibility */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b101d]/85 to-transparent" />

                {/* Top badges */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/95 text-[#0b101d] shadow-sm">
                    {project.badge}
                  </span>
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0"
                    style={{ backgroundColor: project.accentHex }}
                  >
                    <ProjectIcon iconKey={project.iconKey} />
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#0077ff]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#0077ff] text-xs font-extrabold shadow-lg">
                    <Eye className="w-3.5 h-3.5" />
                    View Details
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl font-extrabold text-[#0b101d] group-hover:text-[#0077ff] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs font-bold text-[#0077ff]">
                    {project.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#0b101d]/70 leading-relaxed line-clamp-2 pt-1">
                    {project.summary}
                  </p>
                </div>

                {/* Feature Pills */}
                <div className="space-y-2 pt-2 border-t border-[#0b101d]/10">
                  {project.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f8f9fb] border border-[#0b101d]/10 text-xs font-semibold text-[#0b101d]"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#0077ff] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal — white */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0b101d]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-white text-[#0b101d] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto shadow-[0_24px_65px_rgba(11,16,29,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with image strip */}
            <div className="relative h-40 w-full overflow-hidden bg-[#0b101d]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="640px"
                className="object-cover object-center opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-[#0b101d]/40 to-transparent" />
              <div className="absolute inset-x-6 bottom-4 flex items-center justify-between gap-2">
                <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#0077ff] text-white">
                  {selectedProject.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded-lg bg-white/95 text-[#0b101d] hover:bg-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b101d]">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#0077ff]">
                  {selectedProject.tagline}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#0b101d]/75 leading-relaxed">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#f8f9fb] border border-[#0b101d]/10 rounded-xl p-4 flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#0077ff] shrink-0" />
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#0b101d]/55">
                      Delivery Timeline
                    </p>
                    <p className="font-bold text-[#0b101d]">
                      {selectedProject.timeline}
                    </p>
                  </div>
                </div>
                <div className="bg-[#f8f9fb] border border-[#0b101d]/10 rounded-xl p-4 flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#00d2ff] shrink-0" />
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#0b101d]/55">
                      Architecture
                    </p>
                    <p className="font-bold text-[#0b101d]">
                      Next.js &amp; Responsive UI
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-b border-[#0b101d]/10 py-4 space-y-2.5">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#0077ff]">
                  Key Deliverables
                </p>
                <ul className="space-y-2 text-sm text-[#0b101d]/80">
                  {selectedProject.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#00d2ff] shrink-0 mt-1" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://wa.me/918169731592"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-lg border border-[#0b101d]/20 text-xs font-bold uppercase tracking-wider text-[#0b101d] hover:bg-[#0077ff] hover:text-white hover:border-[#0077ff] transition-colors"
                >
                  WhatsApp Desk
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_8px_24px_rgba(0,119,255,0.35)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                  }}
                >
                  <span>Build Similar Project</span>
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