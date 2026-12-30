"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Send, Sparkles } from "lucide-react";

const HELP_OPTIONS = [
  "Logo & Brand Identity",
  "Web & App Development",
  "Content Production",
  "Viral Marketing",
  "Print & Branding",
  "AI Solutions",
];

export default function DeployFrameworkContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectDetails: "",
  });
  const [selectedServices, setSelectedServices] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact-enquiry"
      className="relative w-full py-10 lg:py-12 bg-white overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(11, 16, 29, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 16, 29, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0077ff]/10 border border-[#0077ff]/30 text-[11px] font-bold tracking-[0.22em] uppercase text-[#0077ff]">
            Get In Touch
          </span>

          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0b101d] leading-[1.12]">
            Let&apos;s Build Something{" "}
            <span
              className="block mt-1 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff, #33ffd1)",
              }}
            >
              Extraordinary Together
            </span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#0b101d]/75 leading-relaxed">
            Share your requirements and our growth architects will craft a
            tailored roadmap for your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Pitch Card */}
          <div className="lg:col-span-5 rounded-md bg-[#0b101d] text-white p-8 sm:p-10 shadow-[0_18px_48px_rgba(11,16,29,0.35)] flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#0077ff]/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-[#00d2ff]/25 blur-2xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-md bg-[#0077ff]/20 border border-[#0077ff]/40 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#00d2ff]">
                <Sparkles className="w-3.5 h-3.5 text-[#33ffd1]" />
                Ready To Scale?
              </span>

              <h1 className="mt-6 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12]">
                Deploy The DNPAS Techno Framework For Your{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0077ff, #00d2ff, #33ffd1)",
                  }}
                >
                  Brand
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
                Schedule a strategy consultation with our growth architects to
                build a customized roadmap for your business goals.
              </p>

              <div className="mt-8 space-y-3 text-xs sm:text-sm text-white/85">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff] shrink-0" />
                  <span>7-Phase execution from audit to multi-channel scale</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff] shrink-0" />
                  <span>Dedicated engineering, branding &amp; advisory pod</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00d2ff] shrink-0" />
                  <span>Response within 24 business hours</span>
                </div>
              </div>
            </div>

            <div className="relative mt-10 pt-6 border-t border-white/10">
              <a
                href="#enquiry-form"
                className="group w-full inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-4 text-sm sm:text-base font-bold text-white shadow-[0_12px_30px_rgba(0,119,255,0.4)] hover:shadow-[0_14px_36px_rgba(0,210,255,0.55)] transition duration-300"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                }}
              >
                <span>Start Your Growth Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div
            id="enquiry-form"
            className="lg:col-span-7 rounded-3xl bg-white border border-[#0b101d]/10 p-7 sm:p-10 shadow-[0_18px_48px_rgba(11,16,29,0.10)]"
          >
            {submitted ? (
              <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-2xl bg-[#0077ff]/10 text-[#0077ff] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[#0b101d]">
                  Enquiry Received by DNPAS Techno
                </h2>
                <p className="mt-3 max-w-md text-sm sm:text-base text-[#0b101d]/75 leading-relaxed">
                  Thank you,{" "}
                  <span className="font-bold text-[#0b101d]">
                    {formData.fullName || "Partner"}
                  </span>
                  . Our team will review your requirements and reach out shortly.
                </p>
                {selectedServices.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {selectedServices.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#0077ff]/10 px-3.5 py-1 text-xs font-bold text-[#0077ff]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      phone: "",
                      projectDetails: "",
                    });
                    setSelectedServices([]);
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#0b101d]/15 px-5 py-2.5 text-sm font-bold text-[#0b101d] transition"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[12px] font-semibold uppercase  text-[#0b101d]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    className="mt-2 w-full rounded-md border border-[#0b101d]/15 bg-[#f8f9fb] px-4 py-3.5 text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 focus:border-[#0077ff] focus:bg-white focus:outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[12px] font-semibold uppercase  text-[#0b101d]"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-md border border-[#0b101d]/15 bg-[#f8f9fb] px-4 py-3.5 text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 focus:border-[#0077ff] focus:bg-white focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[12px] font-semibold uppercase  text-[#0b101d]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 81697 31592"
                      className="mt-2 w-full rounded-md border border-[#0b101d]/15 bg-[#f8f9fb] px-4 py-3.5 text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 focus:border-[#0077ff] focus:bg-white focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Multi-select Services */}
                <div>
                  <span className="block text-[12px] font-semibold uppercase  text-[#0b101d]">
                    I Need Help With
                  </span>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {HELP_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={active}
                          className={`rounded-md border px-3.5 py-2.5 text-left text-xs sm:text-[13px] font-semibold transition duration-200 ${
                            active
                              ? "border-[#0077ff] bg-gradient-to-r from-[#0b44b8] via-[#0077ff] to-[#00d2ff] text-white shadow-[0_8px_18px_rgba(0,119,255,0.35)]"
                              : "border-[#0b101d]/15 bg-[#f8f9fb] text-[#0b101d]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDetails"
                    className="block text-[12px] font-semibold uppercase  text-[#0b101d]"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="projectDetails"
                    name="projectDetails"
                    rows={4}
                    required
                    value={formData.projectDetails}
                    onChange={handleChange}
                    placeholder="Describe what you are building, your timeline, or goals..."
                    className="mt-2 w-full rounded-xl border border-[#0b101d]/15 bg-[#f8f9fb] px-4 py-3.5 text-sm text-[#0b101d] placeholder:text-[#0b101d]/45 focus:border-[#0077ff] focus:bg-white focus:outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2.5 rounded-md px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_12px_30px_rgba(0,119,255,0.35)] hover:shadow-[0_14px_34px_rgba(0,210,255,0.55)] transition duration-300"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #0b44b8, #0077ff, #00d2ff)",
                  }}
                >
                  <span>Send My Enquiry</span>
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <p className="text-center text-xs text-[#0b101d]/60">
                  Your details will only be used to respond to your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}