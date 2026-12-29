"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Briefcase,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Video,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/#work" },
  { label: "DNPAS Perspective", href: "/#framework" },
  { label: "Integrated Services", href: "/#services" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "/contact" },
  { label: "HTML Sitemap", href: "/sitemap.xml" },
];

const SERVICE_PILLARS = [
  { label: "Brand, Marketing & PR", href: "/services#brand" },
  { label: "Media, Podcast & Production", href: "/services#podcast" },
  { label: "People, HR & Organisation", href: "/services#governance" },
  { label: "Finance, Accounting & CFO", href: "/services#advisory" },
  { label: "Legal, Compliance & IPO Readiness", href: "/services#compliance" },
  { label: "Technology, IT, AI & Cyber Security", href: "/services#technology" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative w-full border-t border-[#2B3E4A]/12 text-[#2B3E4A]"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C85A32] text-white font-black text-lg shadow-sm">
                D
              </span>
              <span className="text-2xl font-extrabold tracking-tight text-[#2B3E4A]">
                DNPAS <span className="text-[#C85A32]">Techno</span>
              </span>
            </Link>

            <p className="text-sm font-extrabold text-[#2B3E4A]">
              Where Stories Become Strategy
            </p>

            <p className="text-sm text-[#2B3E4A]/75 leading-relaxed max-w-sm">
              An integrated advisory and growth studio helping businesses,
              founders, and enterprises scale through smart technology,
              compliance, and bold brand thinking.
            </p>

            <div className="pt-2">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#417D7A]">
                Subscribe to Digital Insights
              </p>

              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-white border border-[#417D7A]/40 px-4 py-3 text-xs font-bold text-[#417D7A]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed! Watch your inbox for weekly insights.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex items-center rounded-full bg-white border border-[#2B3E4A]/15 p-1.5 shadow-[0_8px_24px_rgba(43,62,74,0.06)] focus-within:border-[#417D7A] transition max-w-sm"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email..."
                    className="w-full bg-transparent px-4 py-2 text-xs sm:text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A32] hover:bg-[#417D7A] px-4 py-2 text-xs font-bold text-white transition shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Join</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#2B3E4A]/80 hover:text-[#417D7A] transition"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C85A32] group-hover:bg-[#417D7A] transition" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]">
              Six Service Pillars
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_PILLARS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#2B3E4A]/80 hover:text-[#417D7A] transition"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C85A32] group-hover:bg-[#417D7A] transition shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]">
              Get in Touch
            </h3>

            <div className="space-y-3 text-sm text-[#2B3E4A]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#417D7A] mt-0.5 shrink-0" />
                <span>
                  03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD
                  Belapur, Navi Mumbai, Maharashtra
                </span>
              </div>

              <a
                href="tel:+918169731592"
                className="flex items-center gap-2.5 hover:text-[#417D7A] transition"
              >
                <Phone className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>+91 81697 31592</span>
              </a>

              <a
                href="mailto:hello@dpastechno.com"
                className="flex items-center gap-2.5 hover:text-[#417D7A] transition"
              >
                <Mail className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>hello@dpastechno.com</span>
              </a>

              <a
                href="https://wa.me/918169731592"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[#417D7A] transition"
              >
                <MessageCircle className="w-4 h-4 text-[#417D7A] shrink-0" />
                <span>WhatsApp: +91 81697 31592</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="text-xs font-extrabold text-[#2B3E4A]">
                Connect With Us
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {[
                  { Icon: Video, label: "YouTube", href: "#" },
                  { Icon: Briefcase, label: "LinkedIn", href: "#" },
                  { Icon: Share2, label: "Instagram", href: "#" },
                  { Icon: Globe, label: "Community", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-xl bg-white border border-[#2B3E4A]/15 text-[#2B3E4A] hover:bg-[#417D7A] hover:border-[#417D7A] hover:text-white flex items-center justify-center shadow-sm transition duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#2B3E4A]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#2B3E4A]/75">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© 2026 DNPAS Techno. All rights reserved.</span>
            <span>•</span>
            <Link href="/sitemap.xml" className="hover:text-[#417D7A]">
              HTML Sitemap
            </Link>
            <span>•</span>
            <span className="font-semibold text-[#2B3E4A]">
              dnpastechno.com | continentalfreightind.com
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#2B3E4A]/15 px-4 py-2 text-xs font-extrabold text-[#2B3E4A] hover:bg-[#417D7A] hover:border-[#417D7A] hover:text-white shadow-sm transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}