"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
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

const SERVICE_OPTIONS = [
  "Web Architecture & Development",
  "Brand Strategy & Identity",
  "Digital Growth & Performance",
  "Corporate Advisory & Systems",
  "Media, Podcast & Production",
  "Custom Project / Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main
      className={`min-h-screen bg-[#EBE6DC] text-[#2B3E4A] pb-20 ${jakarta.variable} ${mono.variable} font-[family-name:var(--font-jakarta)]`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2B3E4A]/75 hover:text-[#417D7A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Center Hero Masthead */}
        <header className="max-w-3xl mx-auto text-center space-y-5">
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#FAF8F5] border border-[#2B3E4A]/20 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
              <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
              Start the Conversation
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08] text-[#2B3E4A]">
            Let&apos;s Grow Your Business{" "}
            <span className="text-[#417D7A]">To</span>
            <span className="text-[#C85A32]">gether</span>
          </h1>

          <p className="text-base sm:text-lg text-[#2B3E4A]/80 max-w-2xl mx-auto leading-relaxed">
            Tell us what you are building. You get a free consultation and a
            custom growth plan — no obligation, no jargon.
          </p>
        </header>

        {/* 2-Column Contact Form + Direct Access */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#417D7A]/15 border border-[#417D7A]/35 text-[#417D7A] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#2B3E4A]">
                  Inquiry Received
                </h2>
                <p className="text-sm text-[#2B3E4A]/75 max-w-md mx-auto">
                  Thank you, {formData.fullName || "there"}. Our team at{" "}
                  {DNPAS_CONTACT.company} will review your brief and reach out
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#2B3E4A] text-xs font-bold uppercase tracking-wider hover:bg-[#2B3E4A] hover:text-[#EBE6DC] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="fullName"
                    className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                  >
                    Full Name <span className="text-[#C85A32]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none focus:border-[#417D7A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                    >
                      Email Address <span className="text-[#C85A32]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none focus:border-[#417D7A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                    >
                      Phone Number <span className="text-[#C85A32]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none focus:border-[#417D7A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="company"
                      className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Your company name"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none focus:border-[#417D7A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="service"
                      className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                    >
                      Focus Area
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] focus:outline-none focus:border-[#417D7A]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="block font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#2B3E4A]"
                  >
                    Project Brief / Goals{" "}
                    <span className="text-[#C85A32]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Share your goals, timeline, or current bottlenecks..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#EBE6DC]/55 border border-[#2B3E4A]/20 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:outline-none focus:border-[#417D7A] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C85A32] hover:bg-[#2B3E4A] text-[#EBE6DC] text-sm font-bold border border-[#2B3E4A] transition-colors cursor-pointer"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Access / Contact Details Card */}
          <aside className="lg:col-span-5 bg-[#FAF8F5] border border-[#2B3E4A]/20 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#EBE6DC] border border-[#2B3E4A]/20 font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#417D7A]">
                <Sparkles className="w-3 h-3 text-[#C85A32]" />
                Direct Access
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B3E4A]">
                Contact Details
              </h2>
              <p className="text-sm text-[#2B3E4A]/75 leading-relaxed">
                Reach our leadership and execution architects directly via
                phone, email, or WhatsApp.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-[#2B3E4A]/15">
              <a
                href={DNPAS_CONTACT.phoneHref}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EBE6DC]/65 border border-[#2B3E4A]/15 hover:border-[#417D7A] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#2B3E4A]/20 flex items-center justify-center text-[#417D7A] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#2B3E4A]/60">
                    Phone Desk
                  </p>
                  <p className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#C85A32] mt-0.5">
                    {DNPAS_CONTACT.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${DNPAS_CONTACT.email}`}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EBE6DC]/65 border border-[#2B3E4A]/15 hover:border-[#417D7A] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#2B3E4A]/20 flex items-center justify-center text-[#C85A32] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#2B3E4A]/60">
                    Email
                  </p>
                  <p className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#417D7A] mt-0.5">
                    {DNPAS_CONTACT.email}
                  </p>
                </div>
              </a>

              <a
                href={DNPAS_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EBE6DC]/65 border border-[#2B3E4A]/15 hover:border-[#417D7A] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#2B3E4A]/20 flex items-center justify-center text-[#417D7A] shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#2B3E4A]/60">
                    WhatsApp
                  </p>
                  <p className="text-sm font-extrabold text-[#2B3E4A] group-hover:text-[#C85A32] mt-0.5">
                    Chat with {DNPAS_CONTACT.company}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#EBE6DC]/65 border border-[#2B3E4A]/15">
                <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#2B3E4A]/20 flex items-center justify-center text-[#2B3E4A] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-bold uppercase tracking-wider text-[#2B3E4A]/60">
                    Office Address
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#2B3E4A]/90 mt-0.5 leading-relaxed">
                    {DNPAS_CONTACT.address}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}