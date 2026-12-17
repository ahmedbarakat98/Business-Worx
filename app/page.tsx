// app/page.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";
import hero from "@/public/Hero.jpg";
import Reveal from "@/components/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Calculator,
  Briefcase,
  Cpu,
  BookOpen,
  FileCheck2,
  BarChart3,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Financial Management",
    description:
      "Real-time income statements, automated bookkeeping workflows, and accurate financial reporting.",
  },
  {
    icon: Briefcase,
    title: "Consulting",
    description:
      "Tailored managerial and business advisory built to improve operational efficiency and growth.",
  },
  {
    icon: Cpu,
    title: "Process Automation",
    description:
      "Streamlining workflows to minimize manual effort and elevate data accuracy across departments.",
  },
  {
    icon: BookOpen,
    title: "Bookkeeping",
    description:
      "Modern accounting software solutions and daily bookkeeping support for seamless operations.",
  },
  {
    icon: FileCheck2,
    title: "Tax Advisory",
    description:
      "Strategic tax planning and regulatory compliance to legally optimize tax liabilities.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics & Risk Management",
    description:
      "Data-driven business analysis and proactive risk mitigation to safeguard continuity.",
  },
  {
    icon: GraduationCap,
    title: "Training",
    description:
      "Customized corporate training in financial management, process automation, and software tools.",
  },
];

const reasons = [
  {
    title: "Real-Time Financial Visibility",
    desc: "Up-to-date income statements and automated bookkeeping records whenever you need them.",
  },
  {
    title: "Proactive Tax & Risk Protection",
    desc: "Structured tax planning and risk analysis that keep your business compliant and resilient.",
  },
  {
    title: "Empowered Internal Teams",
    desc: "Customized training programs so your staff masters modern accounting and automation tools.",
  },
];

// helper: تأخير لكل عنصر في الـ hero
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0A1120] transition-colors duration-300">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden pb-18 lg:pt-10 lg:pb-36 border-b border-gray-100 dark:border-white/10 min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src={hero}
            alt="Business WorX Office - El Mohandesin"
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover object-center animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2342]/90 via-[#1B365D]/75 to-[#1B365D]/25 dark:from-[#050B16]/95 dark:via-[#0B1B33]/85 dark:to-[#0B1B33]/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <div
              style={d(100)}
              className="animate-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-xs text-blue-100 text-xs font-semibold tracking-wider uppercase mb-6 border border-white/10"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Business WorX • Trusted Since 2001
            </div>

            <h1
              style={d(250)}
              className="animate-fade-up text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.15] tracking-tight mb-6"
            >
              Your Partner in{" "}
              <span className="text-shimmer">Business Management</span>
            </h1>

            <p
              style={d(420)}
              className="animate-fade-up text-base sm:text-lg text-blue-100/90 leading-relaxed mb-8 max-w-2xl mx-auto"
            >
              Since 2001, Business WorX has been a trusted partner in achieving
              financial success. We handle accounting, bookkeeping, tax
              advisory, and managerial consulting-so you can focus on what
              matters.
            </p>

            <div
              style={d(580)}
              className="animate-fade-up flex flex-wrap items-center justify-center gap-4 mb-10"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#1B365D] font-semibold px-7 py-3.5 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm sm:text-base cursor-pointer"
              >
                Get in touch
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium px-7 py-3.5 rounded-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm sm:text-base backdrop-blur-xs cursor-pointer"
              >
                Explore Our Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-blue-100/80 pt-6 border-t border-white/10 w-full">
              {[
                "25+ Years Experience",
                "Tax & Accounting Compliance",
                "Automated Workflows",
              ].map((text, i) => (
                <div
                  key={text}
                  style={d(760 + i * 140)}
                  className="animate-fade-up flex items-center gap-2"
                >
                  <CheckCircle2 className="size-4 text-emerald-400" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 border-b border-gray-100 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-bold tracking-wider uppercase text-[#2B547E] dark:text-blue-300">
              About Business WorX
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1B365D] dark:text-white mt-2 leading-tight">
              We Handle the Business Side , So You Can Focus on Growth
            </h2>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7 space-y-5">
            <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
              We provide a comprehensive suite of services , including
              accounting, bookkeeping, tax advisory, process automation, and
              managerial consulting , tailored to meet the unique needs of each
              organization.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2 text-sm font-medium text-[#1B365D] dark:text-slate-200">
                <MapPin className="size-4 text-[#2B547E] dark:text-blue-300" />
                <span>13 Wadi El Nile Street, El Mohandesin, Giza</span>
              </div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] dark:text-blue-200 hover:text-[#2B547E] dark:hover:text-white transition-colors"
              >
                Learn more about us
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-20 lg:py-28 bg-[#F8FAFC] dark:bg-[#0D1628] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 text-xs font-semibold tracking-wider uppercase mb-3">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B365D] dark:text-white mb-4">
              Our Core Consulting &amp; Financial Services
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
              End-to-end solutions built to bring financial clarity, tax
              compliance, and automated efficiency to your operations.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal
                  key={service.title}
                  delay={(i % 3) * 120}
                  className="h-full"
                >
                  <div className="group h-full bg-white dark:bg-[#111C30] p-7 rounded-2xl border border-gray-200/80 dark:border-white/10 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-5 transition-all duration-300">
                        <Icon className="size-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1B365D] dark:text-white mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-50 dark:border-white/5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B547E] dark:text-blue-300 group-hover:text-[#1B365D] dark:group-hover:text-white transition-colors"
                      >
                        Inquire about service
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <Reveal className="space-y-6">
            <span className="text-xs font-bold tracking-wider uppercase text-[#2B547E] dark:text-blue-300">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1B365D] dark:text-white leading-tight">
              Financial Precision Meets Operational Automation
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
              Instead of managing disconnected accountants, tax advisors, and IT
              vendors, Business WorX unifies your financial governance and
              business workflows under one experienced roof.
            </p>
          </Reveal>

          <div className="space-y-6 pt-4">
            {reasons.map((item, i) => (
              <Reveal key={item.title} delay={i * 150}>
                <div className="group flex flex-col items-center text-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-400/20 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-all duration-300">
                    <CheckCircle2 className="size-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1B365D] dark:text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#64748B] dark:text-slate-400 mt-1 max-w-md mx-auto">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <Reveal>
          <div className="rounded-2xl bg-[#1B365D] dark:bg-[#12274A] dark:border dark:border-white/10 px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 relative overflow-hidden">
            {/* توهج خفيف في الخلفية */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blue-300/10 blur-3xl"
            />

            <div className="max-w-xl space-y-4 relative z-10">
              <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                Ready to streamline your financial &amp; business operations?
              </h2>
              <p className="text-blue-100/85 text-sm sm:text-base leading-relaxed">
                Connect with our consultants in El Mohandesin or schedule an
                advisory session today.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-blue-100">
                <a
                  href="tel:+201068006766"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="size-4" />
                  <span>+(20) 106 800 6766</span>
                </a>
                <a
                  href="mailto:info@business-worx.com"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="size-4" />
                  <span>info@business-worx.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0 relative z-10">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium px-6 py-3.5 rounded-lg hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base cursor-pointer"
              >
                Case Studies
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-white text-[#1B365D] hover:bg-gray-100 font-semibold px-7 py-3.5 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm sm:text-base cursor-pointer"
              >
                Get in touch
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}