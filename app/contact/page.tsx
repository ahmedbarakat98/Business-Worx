"use client";

import React, { useState } from "react";
import Reveal from "@/components/Reveal";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  Loader2,
} from "lucide-react";

// helper: تأخير لكل عنصر في الهيدر
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

// ستايل مشترك للحقول (فاتح + دارك + حركة الـ focus)
const fieldBase =
  "w-full rounded-lg border border-gray-200 dark:border-white/10 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 bg-white dark:bg-[#0D1628] focus:outline-none focus:border-[#1B365D] dark:focus:border-blue-300 focus:ring-2 focus:ring-[#1B365D]/15 dark:focus:ring-blue-300/20 focus:shadow-md transition-all duration-200";

const labelBase =
  "block text-sm font-medium text-[#1B365D] dark:text-slate-200 mb-1.5 transition-colors duration-200 group-focus-within:text-[#2B547E] dark:group-focus-within:text-blue-300";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    service: "Financial Management",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // محاكاة إرسال البيانات (يمكنك ربطها بـ API Route أو خدمة بريد لاحقاً)
    await new Promise((resolve) => setTimeout(resolve, 900));

    setIsSubmitting(false);
    setSubmitted(true);
  };

  // كروت بيانات التواصل
  const contactCards = [
    {
      icon: MapPin,
      title: "Headquarters",
      body: (
        <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
          13 Wadi El Nile Street, El Mohandesin
          <br />
          12411, Giza, Egypt
        </p>
      ),
    },
    {
      icon: Mail,
      title: "Email Inquiries",
      body: (
        <>
          <a
            href="mailto:info@business-worx.com"
            className="text-sm text-[#2B547E] dark:text-blue-300 hover:underline mt-1 block"
          >
            info@business-worx.com
          </a>
          <span className="text-xs text-[#64748B] dark:text-slate-400">
            For financial advisory, tax &amp; consulting inquiries
          </span>
        </>
      ),
    },
    {
      icon: Phone,
      title: "Direct Phone",
      body: (
        <>
          <a
            href="tel:+201068006766"
            className="text-sm text-[#2B547E] dark:text-blue-300 hover:underline mt-1 block"
          >
            +(20) 106 800 6766
          </a>
          <span className="text-xs text-[#64748B] dark:text-slate-400">
            Sun – Thu, 9:00 AM – 6:00 PM
          </span>
        </>
      ),
    },
    {
      icon: Clock,
      title: "Business Hours",
      body: (
        <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
          Sunday – Thursday: 9:00 AM – 6:00 PM
          <br />
          Friday – Saturday: Closed
        </p>
      ),
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-[#0A1120] transition-colors duration-300">
      {/* ================= Header ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white dark:from-[#0D1628] dark:to-[#0A1120] border-b border-gray-100 dark:border-white/10 py-16 lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 size-96 rounded-full bg-[#1B365D]/5 dark:bg-blue-400/10 blur-3xl splash-float"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            style={d(0)}
            className="animate-fade-up inline-block px-3.5 py-1.5 rounded-full bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            Get In Touch
          </span>
          <h1
            style={d(150)}
            className="animate-fade-up text-3xl sm:text-5xl font-bold text-[#1B365D] dark:text-white tracking-tight mb-6"
          >
            Let&apos;s Discuss Your Business Goals
          </h1>
          <p
            style={d(300)}
            className="animate-fade-up max-w-2xl mx-auto text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed"
          >
            Whether you need accounting, bookkeeping, tax advisory, process
            automation, or managerial consulting, our team is ready to handle
            the business side so you can focus on what matters.
          </p>
        </div>
      </section>

      {/* ================= Contact Info + Form ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <h2 className="text-2xl font-bold text-[#1B365D] dark:text-white mb-3">
                Contact Information
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                Visit our office in El Mohandesin, reach out via phone or
                email, or fill out the consultation form and our specialists
                will respond promptly.
              </p>
            </Reveal>

            <div className="space-y-5">
              {contactCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <Reveal key={card.title} delay={100 + i * 110}>
                    <div className="group flex items-start gap-4 p-4 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 hover:shadow-md dark:hover:shadow-black/30 hover:translate-x-1.5 transition-all duration-300">
                      <div className="w-11 h-11 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center shrink-0 transition-all duration-300">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#1B365D] dark:text-white">
                          {card.title}
                        </h3>
                        {card.body}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <div className="bg-white dark:bg-[#111C30] rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-sm p-6 sm:p-10">
                {submitted ? (
                  <div className="animate-fade-up py-12 text-center space-y-4">
                    {/* أيقونة النجاح: بتنط وحواليها موجة */}
                    <div className="relative w-16 h-16 mx-auto">
                      <span className="absolute inset-0 rounded-full bg-emerald-400/30 splash-ripple" />
                      <div className="relative w-16 h-16 rounded-full bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-emerald-300 flex items-center justify-center splash-pop">
                        <CheckCircle2 className="size-8" />
                      </div>
                    </div>
                    <h3
                      style={d(350)}
                      className="animate-fade-up text-2xl font-bold text-[#1B365D] dark:text-white"
                    >
                      Message Received
                    </h3>
                    <p
                      style={d(500)}
                      className="animate-fade-up text-sm sm:text-base text-[#64748B] dark:text-slate-400 max-w-md mx-auto leading-relaxed"
                    >
                      Thank you,{" "}
                      <span className="font-semibold text-[#1B365D] dark:text-white">
                        {formData.fullName}
                      </span>
                      . Our consulting team has received your inquiry regarding{" "}
                      <span className="font-medium text-[#1B365D] dark:text-white">
                        {formData.service}
                      </span>{" "}
                      and will get back to you within one business day.
                    </p>
                    <div style={d(650)} className="animate-fade-up pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            fullName: "",
                            email: "",
                            company: "",
                            service: "Financial Management",
                            message: "",
                          });
                        }}
                        className="px-6 py-2.5 rounded-lg border border-gray-200 dark:border-white/15 text-sm font-medium text-[#1B365D] dark:text-slate-100 hover:bg-gray-50 dark:hover:bg-white/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="animate-fade-up space-y-6"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-[#1B365D] dark:text-white">
                        Request a Consultation
                      </h3>
                      <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1">
                        Select the service area you need support with and tell
                        us briefly about your business.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="group">
                        <label htmlFor="fullName" className={labelBase}>
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={`${fieldBase} px-4 py-2.5`}
                        />
                      </div>

                      {/* Work Email */}
                      <div className="group">
                        <label htmlFor="email" className={labelBase}>
                          Work Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className={`${fieldBase} px-4 py-2.5`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Company Name */}
                      <div className="group">
                        <label htmlFor="company" className={labelBase}>
                          Company / Organization
                        </label>
                        <div className="relative">
                          <input
                            id="company"
                            name="company"
                            type="text"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your Company Ltd."
                            className={`${fieldBase} pl-10 pr-4 py-2.5`}
                          />
                          <Building2 className="size-4 text-gray-400 dark:text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 group-focus-within:text-[#1B365D] dark:group-focus-within:text-blue-300" />
                        </div>
                      </div>

                      {/* Services */}
                      <div className="group">
                        <label htmlFor="service" className={labelBase}>
                          Service Needed
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className={`${fieldBase} px-4 py-2.5 dark:[color-scheme:dark]`}
                        >
                          <option value="Financial Management">
                            Financial Management
                          </option>
                          <option value="Managerial Consulting">
                            Managerial Consulting
                          </option>
                          <option value="Process Automation">
                            Process Automation
                          </option>
                          <option value="Bookkeeping">
                            Bookkeeping Solutions
                          </option>
                          <option value="Tax Advisory">
                            Tax Advisory &amp; Compliance
                          </option>
                          <option value="Business Analytics & Risk Management">
                            Business Analytics &amp; Risk Management
                          </option>
                          <option value="Corporate Training">
                            Corporate Training
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="group">
                      <label htmlFor="message" className={labelBase}>
                        How can we help you? *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your current financial, tax, or operational objectives..."
                        className={`${fieldBase} px-4 py-3 resize-none`}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1B365D] hover:bg-[#142947] dark:bg-blue-300 dark:hover:bg-blue-200 disabled:opacity-70 disabled:cursor-not-allowed text-white dark:text-[#0A1120] font-medium px-8 py-3.5 rounded-lg shadow-xs hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 text-sm sm:text-base cursor-pointer"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {isSubmitting ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Send className="size-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}