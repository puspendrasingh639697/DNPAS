"use client";

import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    initials: "PN",
    name: "Priya Nair",
    role: "Marketing Head, Hospitality Group",
    tag: "Complete Brand System",
    quote:
      "We came for a logo and left with an actual brand system. Every vendor we work with now gets one folder and everything just matches.",
  },
  {
    initials: "RM",
    name: "Rohan Mehta",
    role: "Founder, FinStack India",
    tag: "Web & Funnel Engineering",
    quote:
      "DNPAS Techno rebuilt our landing architecture and lead flow in record time. Demo conversions climbed noticeably within three weeks.",
  },
  {
    initials: "AS",
    name: "Ananya Sharma",
    role: "COO, UrbanNest Realty",
    tag: "Growth Advisory",
    quote:
      "Finally one team that understands compliance, positioning, and performance campaigns together without handing us off in circles.",
  },
  {
    initials: "VK",
    name: "Vikram Kulkarni",
    role: "Director, Continental Freight",
    tag: "Digital Presence",
    quote:
      "Our freight corridors, inquiry workflows, and corporate identity now look enterprise-ready across domestic and overseas buyers.",
  },
  {
    initials: "DK",
    name: "Dr. Kavita Rao",
    role: "Founder, La Medix Clinic",
    tag: "Booking & Brand UI",
    quote:
      "Patients immediately trust the new clinic experience. Appointment bookings and WhatsApp consultations are far smoother.",
  },
  {
    initials: "SJ",
    name: "Siddharth Jain",
    role: "Co-Founder, D2C Goods",
    tag: "Performance Scale",
    quote:
      "Creative testing plus CRO discipline brought our CAC down while keeping repeat orders steady across peak campaigns.",
  },
  {
    initials: "NG",
    name: "Neha Gupta",
    role: "VP Growth, EdPulse",
    tag: "Content & Podcast",
    quote:
      "Turning founder conversations into structured episodes and clips gave our sales team warm outbound openers every single week.",
  },
  {
    initials: "AB",
    name: "Arjun Bansal",
    role: "MD, Apex Infra MSME",
    tag: "Governance & Setup",
    quote:
      "From documentation clarity to a sharper digital profile, they helped us close two institutional tenders with confidence.",
  },
  {
    initials: "MP",
    name: "Meera Pillai",
    role: "Brand Lead, Kaya Wellness",
    tag: "Identity Refresh",
    quote:
      "Warm, grounded, and fast. Every deck, social template, and web section feels unmistakably ours.",
  },
  {
    initials: "TR",
    name: "Tarun Rathore",
    role: "CEO, CloudLedger SaaS",
    tag: "Product UI & Launch",
    quote:
      "Their 7-phase rollout kept engineering, messaging, and launch collateral synced so we shipped without last-minute chaos.",
  },
  {
    initials: "PD",
    name: "Pooja Deshmukh",
    role: "Owner, SpiceRoute Foods",
    tag: "Local & D2C Growth",
    quote:
      "Repeat orders and local search visibility both moved up after they fixed our storefront hierarchy and offer pages.",
  },
  {
    initials: "HS",
    name: "Harshvardhan Singh",
    role: "Partner, Crest Advisory",
    tag: "Executive Positioning",
    quote:
      "Clear weekly checkpoints, sharp copy, and zero fluff. Easily the most dependable growth partner we have hired.",
  },
];

const ROW_ONE = TESTIMONIALS.slice(0, 6);
const ROW_TWO = TESTIMONIALS.slice(6, 12);

function TestimonialCard({ item }) {
  return (
    <article className="w-[330px] sm:w-[390px] shrink-0 rounded-3xl bg-white border border-[#2B3E4A]/12 hover:border-[#417D7A] p-6 sm:p-7 shadow-[0_12px_35px_rgba(43,62,74,0.1)] hover:shadow-[0_20px_46px_rgba(65,125,122,0.22)] transition duration-300 flex flex-col justify-between relative overflow-hidden">
      {/* Top Row: Rating + Tag */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#2B3E4A]/80">
              Rated 5 out of 5
            </span>
            <div className="flex items-center gap-0.5 text-[#C85A32]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
          </div>

          <span className="inline-flex items-center rounded-full bg-[#417D7A]/12 px-3 py-1 text-[11px] font-bold text-[#417D7A] shrink-0">
            {item.tag}
          </span>
        </div>

        {/* Quote */}
        <div className="relative mt-5">
          <Quote
            aria-hidden="true"
            className="w-10 h-10 text-[#2B3E4A]/[0.07] absolute -right-1 -top-1 pointer-events-none"
          />
          <p className="relative text-sm sm:text-[15px] italic text-[#2B3E4A]/90 leading-relaxed">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Footer: Avatar + Name */}
      <div className="mt-6 pt-4 border-t border-[#2B3E4A]/10 flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-full bg-[#C85A32] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
          {item.initials}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[#2B3E4A] truncate">
            {item.name}
          </h3>
          <p className="text-xs text-[#2B3E4A]/70 truncate">{item.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function ClientVoicesSection() {
  return (
    <section
      id="testimonials"
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-[#2B3E4A]/12 text-[11px] font-bold tracking-[0.22em] uppercase text-[#417D7A]">
            Client Voices
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#2B3E4A] leading-[1.12]">
            What Our{" "}
            <span className="text-[#C85A32]">Clients Say</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#2B3E4A]/80">
            12 verified teams across India &amp; global markets scaling with
            DNPAS Techno.
          </p>
        </div>
      </div>

      {/* Marquee Tracks */}
      <div className="mt-14 space-y-6 group/marquee">
        {/* Row 1: Left -> Right (6 cards duplicated for seamless loop) */}
        <div className="relative flex overflow-hidden">
          <div className="flex w-max gap-5 animate-marquee-ltr group-hover/marquee:[animation-play-state:paused]">
            {[...ROW_ONE, ...ROW_ONE].map((item, i) => (
              <TestimonialCard key={`r1-${item.name}-${i}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Right -> Left (6 cards duplicated for seamless loop) */}
        <div className="relative flex overflow-hidden">
          <div className="flex w-max gap-5 animate-marquee-rtl group-hover/marquee:[animation-play-state:paused]">
            {[...ROW_TWO, ...ROW_TWO].map((item, i) => (
              <TestimonialCard key={`r2-${item.name}-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marqueeLtr {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }
        @keyframes marqueeRtl {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-marquee-ltr {
          animation: marqueeLtr 38s linear infinite;
        }
        .animate-marquee-rtl {
          animation: marqueeRtl 38s linear infinite;
        }
      `}</style>
    </section>
  );
}