"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    initials: "PN",
    name: "Priya Nair",
    role: "Marketing Head, Hospitality Group",
    time: "2 years ago",
    quote:
      "We came for a logo and left with an actual brand system. Every vendor we work with now gets one folder and everything just matches.",
  },
  {
    initials: "RM",
    name: "Rohan Mehta",
    role: "Founder, FinStack India",
    time: "2 years ago",
    quote:
      "DNPAS Techno rebuilt our landing architecture and lead flow in record time. Demo conversions climbed noticeably within three weeks.",
  },
  {
    initials: "AS",
    name: "Ananya Sharma",
    role: "COO, UrbanNest Realty",
    time: "2 years ago",
    quote:
      "Finally one team that understands compliance, positioning, and performance campaigns together without handing us off in circles.",
  },
  {
    initials: "VK",
    name: "Vikram Kulkarni",
    role: "Director, Continental Freight",
    time: "1 year ago",
    quote:
      "Our freight corridors, inquiry workflows, and corporate identity now look enterprise-ready across domestic and overseas buyers.",
  },
  {
    initials: "DK",
    name: "Dr. Kavita Rao",
    role: "Founder, La Medix Clinic",
    time: "2 years ago",
    quote:
      "Patients immediately trust the new clinic experience. Appointment bookings and WhatsApp consultations are far smoother.",
  },
  {
    initials: "SJ",
    name: "Siddharth Jain",
    role: "Co-Founder, D2C Goods",
    time: "1 year ago",
    quote:
      "Creative testing plus CRO discipline brought our CAC down while keeping repeat orders steady across peak campaigns.",
  },
  {
    initials: "NG",
    name: "Neha Gupta",
    role: "VP Growth, EdPulse",
    time: "2 years ago",
    quote:
      "Turning founder conversations into structured episodes and clips gave our sales team warm outbound openers every single week.",
  },
  {
    initials: "AB",
    name: "Arjun Bansal",
    role: "MD, Apex Infra MSME",
    time: "3 years ago",
    quote:
      "From documentation clarity to a sharper digital profile, they helped us close two institutional tenders with confidence.",
  },
  {
    initials: "MP",
    name: "Meera Pillai",
    role: "Brand Lead, Kaya Wellness",
    time: "1 year ago",
    quote:
      "Warm, grounded, and fast. Every deck, social template, and web section feels unmistakably ours.",
  },
  {
    initials: "TR",
    name: "Tarun Rathore",
    role: "CEO, CloudLedger SaaS",
    time: "2 years ago",
    quote:
      "Their 7-phase rollout kept engineering, messaging, and launch collateral synced so we shipped without last-minute chaos.",
  },
  {
    initials: "PD",
    name: "Pooja Deshmukh",
    role: "Owner, SpiceRoute Foods",
    time: "1 year ago",
    quote:
      "Repeat orders and local search visibility both moved up after they fixed our storefront hierarchy and offer pages.",
  },
  {
    initials: "HS",
    name: "Harshvardhan Singh",
    role: "Partner, Crest Advisory",
    time: "2 years ago",
    quote:
      "Clear weekly checkpoints, sharp copy, and zero fluff. Easily the most dependable growth partner we have hired.",
  },
];

function ReviewCard({ item }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="rounded-2xl bg-[#f8f9fb] border border-[#0b101d]/10 p-5 sm:p-6 flex flex-col justify-between min-h-[260px] h-full hover:border-[#0077ff]/50 hover:shadow-[0_12px_30px_rgba(0,119,255,0.12)] transition">
      <div>
        {/* Top: Avatar + Name + Google logo */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full text-white font-extrabold text-sm flex items-center justify-center shrink-0"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              {item.initials}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-[#0b101d] truncate">
                {item.name}
              </h3>
              <p className="text-xs text-[#0b101d]/60 truncate">{item.time}</p>
            </div>
          </div>

          <Image
            src="/icons/google.png"
            alt="Google"
            width={24}
            height={24}
            className="w-6 h-6 object-contain shrink-0"
          />
        </div>

        {/* Stars + verified */}
        <div className="mt-4 flex items-center gap-1.5 text-[#f5a623]">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star key={idx} className="w-4 h-4 fill-current" />
          ))}
          <span className="ml-1 w-4 h-4 rounded-full bg-[#0077ff] text-white flex items-center justify-center text-[9px] font-bold">
            ✓
          </span>
        </div>

        {/* Review text */}
        <p
          className={`mt-3 text-sm text-[#0b101d]/80 leading-relaxed ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {item.quote}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-4 text-xs font-semibold text-[#0077ff] hover:text-[#00d2ff] transition text-left"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </article>
  );
}

export default function ClientVoicesSection() {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? Math.max(TESTIMONIALS.length - visibleCount, 0) : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= TESTIMONIALS.length ? 0 : prev + 1
    );
  };

  const visibleItems = TESTIMONIALS.slice(
    startIndex,
    startIndex + visibleCount
  );

  return (
    <section
      id="testimonials"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0077ff]">
            Client Voices
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0b101d]">
            Check What Our Clients Say About{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Us
            </span>
          </h2>
        </div>

        {/* Main Layout: Left summary + Right slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Summary */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="text-sm font-extrabold tracking-widest uppercase text-[#0b101d]">
              EXCELLENT
            </p>

            <div className="mt-2">
              <Image
                src="/icons/five-stars.png"
                alt="5 star rating"
                width={160}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </div>

            <p className="mt-2 text-sm text-[#0b101d]/70">
              Based on{" "}
              <span className="font-bold text-[#0077ff]">440 reviews</span>
            </p>

            <div className="mt-3">
              <Image
                src="/icons/google.png"
                alt="Google"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
            </div>
          </div>

          {/* Right Slider */}
          <div className="lg:col-span-9 relative">
            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {visibleItems.map((item) => (
                <ReviewCard key={item.name} item={item} />
              ))}
            </div>

            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 w-9 h-9 rounded-full text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,119,255,0.4)] z-10"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 w-9 h-9 rounded-full text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,119,255,0.4)] z-10"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
              }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}