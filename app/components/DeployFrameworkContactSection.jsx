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
      className="relative w-full py-20 lg:py-28 border-t border-[#2B3E4A]/10 overflow-hidden"
      style={{
        backgroundColor: "#EBE6DC",
        backgroundImage:
          "linear-gradient(to right, rgba(43, 62, 74, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(43, 62, 74, 0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Pitch Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#2B3E4A] text-white p-8 sm:p-10 shadow-[0_18px_48px_rgba(43,62,74,0.18)] flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#417D7A]/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -bottom-16 w-56 h-56 rounded-full bg-[#C85A32]/25 blur-2xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#417D7A]/25 border border-[#417D7A]/50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EBE6DC]">
                <Sparkles className="w-3.5 h-3.5 text-[#C85A32]" />
                Ready To Scale?
              </span>

              <h1 className="mt-6 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12]">
                Deploy The DNPAS Techno Framework For Your{" "}
                <span className="text-[#C85A32]">Brand</span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
                Schedule a strategy consultation with our growth architects to
                build a customized roadmap for your business goals.
              </p>

              <div className="mt-8 space-y-3 text-xs sm:text-sm text-white/85">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0" />
                  <span>7-Phase execution from audit to multi-channel scale</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0" />
                  <span>Dedicated engineering, branding &amp; advisory pod</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#417D7A] shrink-0" />
                  <span>Response within 24 business hours</span>
                </div>
              </div>
            </div>

            <div className="relative mt-10 pt-6 border-t border-white/12">
              <a
                href="#enquiry-form"
                className="group w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#C85A32] hover:bg-[#417D7A] px-6 py-4 text-sm sm:text-base font-bold text-white shadow-[0_12px_30px_rgba(200,90,50,0.32)] transition duration-300"
              >
                <span>Start Your Growth Plan</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div
            id="enquiry-form"
            className="lg:col-span-7 rounded-3xl bg-white border border-[#2B3E4A]/12 p-7 sm:p-10 shadow-[0_18px_48px_rgba(43,62,74,0.12)]"
          >
            {submitted ? (
              <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-2xl bg-[#417D7A]/15 text-[#417D7A] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h2 className="mt-5 text-2xl sm:text-3xl font-extrabold text-[#2B3E4A]">
                  Enquiry Received by DNPAS Techno
                </h2>
                <p className="mt-3 max-w-md text-sm sm:text-base text-[#2B3E4A]/75 leading-relaxed">
                  Thank you,{" "}
                  <span className="font-bold text-[#2B3E4A]">
                    {formData.fullName || "Partner"}
                  </span>
                  . Our team will review your requirements and reach out shortly.
                </p>
                {selectedServices.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {selectedServices.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#EBE6DC] px-3.5 py-1 text-xs font-bold text-[#2B3E4A]"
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
                  className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#2B3E4A]/15 px-5 py-2.5 text-sm font-bold text-[#2B3E4A] hover:border-[#417D7A] hover:text-[#417D7A] transition"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]"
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
                    className="mt-2 w-full rounded-2xl border border-[#2B3E4A]/15 bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:border-[#417D7A] focus:bg-white focus:outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]"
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
                      className="mt-2 w-full rounded-2xl border border-[#2B3E4A]/15 bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:border-[#417D7A] focus:bg-white focus:outline-none transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]"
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
                      className="mt-2 w-full rounded-2xl border border-[#2B3E4A]/15 bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:border-[#417D7A] focus:bg-white focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Multi-select Services */}
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]">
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
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] font-semibold transition duration-200 ${
                            active
                              ? "border-[#417D7A] bg-[#417D7A] text-white shadow-[0_8px_18px_rgba(65,125,122,0.22)]"
                              : "border-[#2B3E4A]/15 bg-[#FAF8F5] text-[#2B3E4A] hover:border-[#417D7A]/60 hover:bg-white"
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
                    className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2B3E4A]"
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
                    className="mt-2 w-full rounded-2xl border border-[#2B3E4A]/15 bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#2B3E4A] placeholder:text-[#2B3E4A]/45 focus:border-[#417D7A] focus:bg-white focus:outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#C85A32] hover:bg-[#417D7A] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_12px_30px_rgba(200,90,50,0.28)] hover:shadow-[0_14px_34px_rgba(65,125,122,0.32)] transition duration-300"
                >
                  <span>Send My Enquiry</span>
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <p className="text-center text-xs text-[#2B3E4A]/60">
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