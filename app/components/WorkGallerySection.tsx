"use client";

import { useMemo, useState } from "react";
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
  iconKey:
    | "dining"
    | "automation"
    | "community"
    | "ecommerce"
    | "b2b"
    | "creative";
}

const FILTER_TABS: { id: CategoryId; label: string; count: number }[] = [
  { id: "all", label: "All", count: 10 },
  { id: "ecommerce", label: "E-Commerce", count: 3 },
  { id: "b2b", label: "B2B & Corporate", count: 3 },
  { id: "community", label: "Community & Councils", count: 2 },
  { id: "creative", label: "Creative & Culture", count: 2 },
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
    accentHex: "#C85A32",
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
    accentHex: "#417D7A",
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
    accentHex: "#2B3E4A",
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
    accentHex: "#C85A32",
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
    accentHex: "#417D7A",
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
    accentHex: "#2B3E4A",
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
    accentHex: "#417D7A",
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
    accentHex: "#C85A32",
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
    accentHex: "#2B3E4A",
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
    accentHex: "#417D7A",
    iconKey: "creative",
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
      className={`w-full bg-[#EBE6DC] text-[#2B3E4A] pb-16 px-4 sm:px-6 lg:px-10 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Category Filter Bar */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#FAF8F5] border border-[#2B3E4A]/20">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#2B3E4A] text-[#EBE6DC] border-[#2B3E4A]"
                      : "bg-transparent text-[#2B3E4A]/80 border-transparent hover:border-[#2B3E4A]/20 hover:bg-[#EBE6DC]/60"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[10px] px-1.5 py-0.5 rounded-sm ${
                      isActive
                        ? "bg-[#C85A32] text-[#EBE6DC]"
                        : "bg-[#2B3E4A]/10 text-[#2B3E4A]/70"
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
              className="group bg-[#FAF8F5] border border-[#2B3E4A]/20 hover:border-[#417D7A] rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer transition-colors"
            >
              {/* Top Visual Preview Frame (Flat Border-Only Wireframe) */}
              <div className="relative h-52 p-4 bg-[#2B3E4A] border-b border-[#2B3E4A]/15 flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm bg-[#FAF8F5] text-[#2B3E4A] border border-[#2B3E4A]/20">
                    {project.badge}
                  </span>
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#EBE6DC] border border-[#EBE6DC]/25 shrink-0"
                    style={{ backgroundColor: project.accentHex }}
                  >
                    <ProjectIcon iconKey={project.iconKey} />
                  </span>
                </div>

                {/* Inner Mock Browser Frame */}
                <div className="mt-3 rounded-xl bg-[#EBE6DC] text-[#2B3E4A] border border-[#EBE6DC]/30 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 pb-1.5 border-b border-[#2B3E4A]/15">
                    <span className="w-2 h-2 rounded-full bg-[#C85A32]" />
                    <span className="w-2 h-2 rounded-full bg-[#417D7A]" />
                    <span className="w-2 h-2 rounded-full bg-[#2B3E4A]/35" />
                    <span className="ml-auto font-[family-name:var(--font-mono)] text-[9px] text-[#2B3E4A]/60 uppercase">
                      Client Project
                    </span>
                  </div>
                  <p className="text-sm font-extrabold truncate">
                    {project.title}
                  </p>
                  <p className="text-[11px] text-[#2B3E4A]/70 line-clamp-1">
                    {project.tagline}
                  </p>
                </div>

                {/* Hover Overlay CTA */}
                <div className="absolute inset-0 bg-[#2B3E4A]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FAF8F5] text-[#2B3E4A] border border-[#2B3E4A] text-xs font-extrabold">
                    <Eye className="w-3.5 h-3.5 text-[#417D7A]" />
                    View Details
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl font-extrabold text-[#2B3E4A] group-hover:text-[#417D7A] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs font-bold text-[#C85A32]">
                    {project.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#2B3E4A]/75 leading-relaxed line-clamp-2 pt-1">
                    {project.summary}
                  </p>
                </div>

                {/* Feature Pills */}
                <div className="space-y-2 pt-2 border-t border-[#2B3E4A]/15">
                  {project.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#EBE6DC]/65 border border-[#2B3E4A]/15 text-xs font-semibold text-[#2B3E4A]"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#417D7A] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#2B3E4A]/70 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#EBE6DC] text-[#2B3E4A] border border-[#2B3E4A] rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#FAF8F5] border-b border-[#2B3E4A]/20">
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-widest text-[#417D7A]">
                {selectedProject.badge}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-1 text-[#2B3E4A] hover:text-[#C85A32] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2B3E4A]">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#C85A32]">
                  {selectedProject.tagline}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#2B3E4A]/85 leading-relaxed">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-4 flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#417D7A] shrink-0" />
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#2B3E4A]/60">
                      Delivery Timeline
                    </p>
                    <p className="font-bold text-[#2B3E4A]">
                      {selectedProject.timeline}
                    </p>
                  </div>
                </div>
                <div className="bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-xl p-4 flex items-center gap-3">
                  <Globe className="w-4 h-4 text-[#C85A32] shrink-0" />
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[#2B3E4A]/60">
                      Architecture
                    </p>
                    <p className="font-bold text-[#2B3E4A]">
                      Next.js &amp; Responsive UI
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-b border-[#2B3E4A]/20 py-4 space-y-2.5">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-widest text-[#417D7A]">
                  Key Deliverables
                </p>
                <ul className="space-y-2 text-sm text-[#2B3E4A]/90">
                  {selectedProject.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#C85A32] shrink-0 mt-1" />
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
                  className="px-4 py-2.5 rounded-lg border border-[#2B3E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#417D7A] hover:text-[#EBE6DC] transition-colors"
                >
                  WhatsApp Desk
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C85A32] text-[#EBE6DC] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] transition-colors"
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