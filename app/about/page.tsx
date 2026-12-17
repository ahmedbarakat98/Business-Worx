// app/about/page.tsx
import React from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import {
  Target,
  Eye,
  Calculator,
  Briefcase,
  Cpu,
  BookOpen,
  FileCheck2,
  BarChart3,
  GraduationCap,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
} from "lucide-react";

const realServices = [
  {
    icon: Calculator,
    title: "Financial Management",
    description:
      "Real-time income statements, automated bookkeeping workflows, and accurate financial reporting to support executive decisions.",
  },
  {
    icon: Briefcase,
    title: "Managerial Consulting",
    description:
      "Tailored management and business advisory designed to improve operational efficiency, governance, and sustainable growth.",
  },
  {
    icon: Cpu,
    title: "Process Automation",
    description:
      "Streamlining repetitive business workflows to reduce manual effort, eliminate human error, and elevate data accuracy.",
  },
  {
    icon: BookOpen,
    title: "Bookkeeping Solutions",
    description:
      "End-to-end accounting software setup and daily bookkeeping support tailored to keep your operational records audit-ready.",
  },
  {
    icon: FileCheck2,
    title: "Tax Advisory",
    description:
      "Proactive tax planning, regulatory compliance, and structured advisory to legally optimize and minimize tax liabilities.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics & Risk Management",
    description:
      "Data-driven performance analysis and proactive risk identification to safeguard business continuity.",
  },
  {
    icon: GraduationCap,
    title: "Corporate Training",
    description:
      "Customized training programs empowering your teams in financial management, process automation, and modern software tools.",
  },
];

const methodologySteps = [
  {
    step: "01",
    title: "Financial & Operational Audit",
    description:
      "Assessing your current accounting records, tax posture, and daily workflows to uncover bottlenecks and compliance gaps.",
  },
  {
    step: "02",
    title: "Tailored Advisory Roadmap",
    description:
      "Designing a customized financial and managerial plan aligned with your company's size, industry, and growth targets.",
  },
  {
    step: "03",
    title: "Automation & Implementation",
    description:
      "Deploying modern accounting tools, automating manual processes, and training your internal staff on best practices.",
  },
  {
    step: "04",
    title: "Ongoing Governance & Reporting",
    description:
      "Providing continuous bookkeeping, tax compliance, and real-time financial insights so you can focus on scaling your business.",
  },
];

const highlights = [
  "25+ Years of Market Heritage (Est. 2001)",
  "Real-Time Financial & Tax Governance",
  "Automated Bookkeeping & ERP Tools",
  "Hands-On Team Training & Advisory",
];

// helper: تأخير لكل عنصر في الهيدر
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0A1120] transition-colors duration-300">
      {/* ================= Header ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white dark:from-[#0D1628] dark:to-[#0A1120] border-b border-gray-100 dark:border-white/10 py-16 lg:py-24">
        {/* توهج خفيف في الخلفية */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 size-96 rounded-full bg-[#1B365D]/5 dark:bg-blue-400/10 blur-3xl splash-float"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            style={d(0)}
            className="animate-fade-up inline-block px-3.5 py-1.5 rounded-full bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 text-xs font-semibold tracking-wider uppercase mb-4"
          >
            Trusted Since 2001
          </span>
          <h1
            style={d(150)}
            className="animate-fade-up text-3xl sm:text-5xl font-bold text-[#1B365D] dark:text-white tracking-tight mb-6 max-w-4xl mx-auto leading-[1.15]"
          >
            Your Partner in Business Management &amp; Financial Success
          </h1>
          <p
            style={d(320)}
            className="animate-fade-up max-w-2xl mx-auto text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed"
          >
            Since 2001, Business WorX has been a trusted partner in achieving
            financial success—handling the financial, tax, and operational side
            of your business so you can focus on what matters most.
          </p>
        </div>
      </section>

      {/* ================= Our Story ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image */}
          <Reveal className="lg:col-span-6">
            <div className="group relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-white/10 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80"
                alt="Business WorX Financial and Management Consulting"
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1B365D]/30 to-transparent dark:from-[#050B16]/50" />
              <Link
                href="https://maps.app.goo.gl/ZCTc2mtNcLBvDULi6"
                className="absolute inset-0"
              >
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#0A1120]/90 backdrop-blur-xs px-4 py-3 rounded-xl border border-gray-100 dark:border-white/10 flex items-center gap-2.5 text-xs sm:text-sm text-[#1B365D] dark:text-slate-100 font-medium transition-transform duration-300 group-hover:-translate-y-1">
                  <MapPin className="size-4 shrink-0 text-[#2B547E] dark:text-blue-300" />
                  <span>
                    Headquartered in El Mohandesin, Giza - Serving Enterprises
                    Since 2001
                  </span>
                </div>
              </Link>
            </div>
          </Reveal>

          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal delay={100} className="space-y-6">
              <span className="text-xs font-bold tracking-wider uppercase text-[#2B547E] dark:text-blue-300">
                Who We Are
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#1B365D] dark:text-white leading-tight">
                Over Two Decades of Financial &amp; Managerial Excellence
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                Founded in 2001, Business WorX provides a comprehensive suite of
                services including accounting, bookkeeping, tax advisory,
                process automation, and managerial consulting each tailored to
                meet the unique operational needs of our clients.
              </p>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                From our headquarters in El Mohandesin, Giza, we partner with
                business owners and executives to transform manual accounting
                into automated, real-time financial intelligence while ensuring
                full tax compliance and risk control.
              </p>
            </Reveal>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((point, i) => (
                <Reveal key={point} delay={250 + i * 120}>
                  <div className="group flex items-center gap-2.5">
                    <CheckCircle2 className="size-4 text-[#1B365D] dark:text-blue-300 shrink-0 transition-all duration-300 group-hover:scale-125 group-hover:text-emerald-500" />
                    <span className="text-sm font-medium text-[#1B365D] dark:text-slate-200">
                      {point}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= Mission & Vision ================= */}
      <section className="bg-[#F8FAFC] dark:bg-[#0D1628] border-y border-gray-100 dark:border-white/10 py-16 lg:py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To handle the financial, accounting, tax, and operational complexities of modern businesses through tailored consulting and smart automation allowing leaders to focus wholeheartedly on growth and innovation.",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To remain the benchmark partner in business management and financial advisory, empowering organizations with clarity, compliance, and sustainable profitability.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 150} className="h-full">
                  <div className="group h-full bg-white dark:bg-[#111C30] p-8 sm:p-10 rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-xs hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-6 transition-all duration-300">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1B365D] dark:text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Services ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-wider uppercase text-[#2B547E] dark:text-blue-300">
            What We Do
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white mt-2 mb-3">
            Our Comprehensive Suite of Services
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Integrated financial, tax, and operational solutions designed to
            support every stage of your business.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {realServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.title}
                delay={(i % 3) * 120}
                className="h-full"
              >
                <div className="group h-full p-6 rounded-2xl bg-white dark:bg-[#111C30] border border-gray-200/80 dark:border-white/10 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 transition-all duration-300">
                  <div className="w-11 h-11 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-5 transition-all duration-300">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1B365D] dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= Methodology ================= */}
      <section className="bg-[#F8FAFC] dark:bg-[#0D1628] border-t border-gray-100 dark:border-white/10 py-16 lg:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-wider uppercase text-[#2B547E] dark:text-blue-300">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white mt-2 mb-3">
              Our Four-Stage Engagement Process
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
              A structured approach combining financial rigor, process
              automation, and continuous executive support.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {methodologySteps.map((item, i) => (
              // الخطوات بتظهر ورا بعض بالترتيب عشان توضح إنها مراحل متتابعة
              <Reveal key={item.step} delay={i * 180} className="h-full">
                <div className="group h-full bg-white dark:bg-[#111C30] p-6 rounded-2xl border border-gray-200/80 dark:border-white/10 relative overflow-hidden hover:-translate-y-1.5 hover:shadow-lg dark:hover:shadow-black/30 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 transition-all duration-300">
                  {/* خط بيتملي من الشمال لليمين وقت الـ hover */}
                  <span
                    aria-hidden
                    className="absolute top-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-[#1B365D] to-emerald-400 dark:from-blue-300 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="inline-block text-xs font-extrabold tracking-widest text-[#1B365D] dark:text-blue-200 bg-[#EBF1F6] dark:bg-white/10 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] px-3 py-1 rounded-md mb-4 transition-colors duration-300">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#1B365D] dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Bottom CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#1B365D] dark:bg-[#12274A] dark:border dark:border-white/10 px-6 py-12 sm:px-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blue-300/10 blur-3xl"
            />
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Let us handle the business side so you can focus on what matters
              </h2>
              <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
                Reach out to our team at 13 Wadi El Nile St., El Mohandesin, or
                book a consultation online.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium px-6 py-3.5 rounded-lg hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
              >
                Our Team
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-white text-[#1B365D] hover:bg-gray-100 font-semibold px-6 py-3.5 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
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