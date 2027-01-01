"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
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

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "/image/facebook.png",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "/image/linkedin.png",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918169731592",
    icon: "/image/whatsapp.png",
  },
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
      className="relative w-full bg-white text-[#0b101d] overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* Top gradient accent line */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand + Subscribe */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative block w-40 h-12 sm:w-48 sm:h-14 overflow-hidden rounded-md">
                <Image
                  src="/image/logo2.png"
                  alt="DNPAS Techno Logo"
                  fill
                  sizes="192px"
                  unoptimized
                  className="object-cover"
                />
              </span>
            </Link>

            <p className="text-sm font-bold text-[#5f4ccc]">
              Where Stories Become Strategy
            </p>

            <p className="text-sm text-[#0b101d]/70 leading-relaxed max-w-sm">
              An integrated advisory and growth studio helping businesses,
              founders, and enterprises scale through smart technology,
              compliance, and bold brand thinking.
            </p>

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase  text-[#0077ff]">
                Subscribe to Digital Insights
              </p>

              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#0077ff]/10 border border-[#0077ff]/40 px-4 py-3 text-xs font-bold text-[#0077ff]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Subscribed! Watch your inbox for weekly insights.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex items-center rounded-md bg-[#f8f9fb] border border-[#0b101d]/15 p-1.5 focus-within:border-[#0077ff] transition max-w-sm"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email..."
                    className="w-full bg-transparent px-4 py-2 text-xs sm:text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white transition shrink-0 shadow-[0_6px_18px_rgba(0,119,255,0.35)]"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                    }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Join</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-md font-semibold  text-[#0b101d]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#0b101d]/70 hover:text-[#0077ff] hover:underline underline-offset-4 transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Pillars */}
          <div className="lg:col-span-3">
            <h3 className="text-md font-semibold  text-[#0b101d]">
              Six Service Pillars
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_PILLARS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#0b101d]/70 hover:text-[#0077ff] hover:underline underline-offset-4 transition block truncate"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Social Icons */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-md font-semibold  text-[#0b101d]">
              Get in Touch
            </h3>

            <div className="space-y-3 text-sm text-[#0b101d]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0077ff] mt-0.5 shrink-0" />
                <span>
                  03 C, Shree Nand Dham, Near HDFC Bank, Sector 11, CBD
                  Belapur, Navi Mumbai, Maharashtra
                </span>
              </div>

              <a
                href="tel:+918169731592"
                className="flex items-center gap-2.5 hover:text-[#0077ff] transition"
              >
                <Phone className="w-4 h-4 text-[#0077ff] shrink-0" />
                <span>+91 81697 31592</span>
              </a>

              <a
                href="mailto:hello@dpastechno.com"
                className="flex items-center gap-2.5 hover:text-[#0077ff] transition"
              >
                <Mail className="w-4 h-4 text-[#0077ff] shrink-0" />
                <span>hello@dpastechno.com</span>
              </a>

              <a
                href="https://wa.me/918169731592"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-[#0077ff] transition"
              >
                <MessageCircle className="w-4 h-4 text-[#0077ff] shrink-0" />
                <span>WhatsApp: +91 81697 31592</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="text-sm font-semibold text-[#0b101d]">
                Connect With Us
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                {SOCIALS.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="group relative w-16 h-16  flex items-center justify-center s transition duration-200 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#0077ff] focus-visible:ring-offset-2"
                  >
                    {/* Active hover gradient */}
                    <span
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #0b44b8, #0077ff, #00d2ff)",
                      }}
                    />
                    <Image
                      src={icon}
                      alt={label}
                      width={22}
                      height={22}
                      className="relative z-10 w-5 h-5 object-contain transition group-hover:brightness-0 group-hover:invert"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-[#0b101d]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#0b101d]/65">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© 2026 DNPAS Techno. All rights reserved.</span>
            <span>•</span>
            <Link href="/sitemap.xml" className="hover:text-[#0077ff]">
              HTML Sitemap
            </Link>
            <span>•</span>
            <span className="font-semibold text-[#0b101d]">
              dnpastechno.com 
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}