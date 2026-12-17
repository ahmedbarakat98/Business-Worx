"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import {
  ArrowUpRight,
  TrendingUp,
  BarChart3,
  Layers,
  CheckCircle2,
} from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry:
    | "Financial Management"
    | "Process Automation"
    | "Tax Advisory"
    | "Analytics & Risk";
  duration: string;
  challenge: string;
  solution: string;
  metrics: {
    value: string;
    label: string;
  }[];
  image: string;
}

const caseStudiesData: CaseStudy[] = [
  {
    id: "automated-bookkeeping-transformation",
    title: "Automated Bookkeeping & Real-Time Income Reporting",
    client: "Regional Distribution Enterprise (Giza)",
    industry: "Process Automation",
    duration: "4 Months",
    challenge:
      "Manual spreadsheet bookkeeping across multiple branches delayed monthly income statements and caused reconciliation errors.",
    solution:
      "Deployed integrated accounting software, automated daily ledger entries, and trained internal staff on real-time financial reporting workflows.",
    metrics: [
      { value: "-65%", label: "Manual Closing Time" },
      { value: "99.8%", label: "Ledger Accuracy" },
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "tax-compliance-restructuring",
    title: "Corporate Tax Planning & Regulatory Compliance Overhaul",
    client: "Commercial Trading Group (Cairo)",
    industry: "Tax Advisory",
    duration: "6 Months",
    challenge:
      "Complex multi-entity tax filings and unoptimized tax structures creating recurring compliance exposure and cash-flow strain.",
    solution:
      "Conducted a full tax audit, restructured statutory filings, and established proactive quarterly tax planning aligned with Egyptian tax regulations.",
    metrics: [
      { value: "-24%", label: "Tax Liability Optimization" },
      { value: "100%", label: "On-Time Filings" },
    ],
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "financial-governance-scaling",
    title: "Executive Financial Management & Cost Control Framework",
    client: "Industrial Manufacturing Partner",
    industry: "Financial Management",
    duration: "5 Months",
    challenge:
      "Lack of departmental cost-center visibility and delayed cash-flow forecasting hindered expansion decisions.",
    solution:
      "Built structured cost-center accounting, live P&L dashboards, and monthly executive advisory reviews to guide capital allocation.",
    metrics: [
      { value: "+18%", label: "Net Operating Margin" },
      { value: "Real-Time", label: "P&L Visibility" },
    ],
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: "operational-risk-analytics",
    title: "Business Analytics & Operational Risk Mitigation",
    client: "Healthcare & Pharmaceutical Supplier",
    industry: "Analytics & Risk",
    duration: "5 Months",
    challenge:
      "High receivables aging and unmonitored operational risks threatening working capital continuity.",
    solution:
      "Implemented credit-risk scoring analytics, automated receivables tracking, and internal financial control policies.",
    metrics: [
      { value: "-35%", label: "Overdue Receivables" },
      { value: "+29%", label: "Working Capital Speed" },
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
  },
];

const categories = [
  "All",
  "Financial Management",
  "Process Automation",
  "Tax Advisory",
  "Analytics & Risk",
] as const;

// الأرقام اللي في الشريط: اللي فيها رقم بتعد، والباقي بيتعرض عادي
const heritageStats = [
  { value: "Since 2001", label: "Market Heritage" },
  { value: "7 Core", label: "Advisory & Tech Services" },
  { value: "100%", label: "Tailored Solutions" },
  { value: "Real-Time", label: "Financial Reporting" },
];

// helper: تأخير لكل عنصر في الهيدر
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

export default function CaseStudiesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredStudies =
    selectedCategory === "All"
      ? caseStudiesData
      : caseStudiesData.filter((study) => study.industry === selectedCategory);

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
            Proven Track Record Since 2001
          </span>
          <h1
            style={d(150)}
            className="animate-fade-up text-3xl sm:text-5xl font-bold text-[#1B365D] dark:text-white tracking-tight mb-6"
          >
            Client Case Studies
          </h1>
          <p
            style={d(300)}
            className="animate-fade-up max-w-2xl mx-auto text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed"
          >
            Discover how Business WorX helps organizations achieve financial
            clarity, tax compliance, and automated operational efficiency.
          </p>

          {/* Summary Heritage & Practice Strip */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-gray-100 dark:border-white/10">
            {heritageStats.map((stat, i) => (
              <div
                key={stat.label}
                style={d(450 + i * 120)}
                className="animate-fade-up"
              >
                <p className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white">
                  {/* "Since 2001" و"Real-Time" بتتعرض زي ما هي، "7 Core" و"100%" بتعد */}
                  {stat.value === "Since 2001" ? (
                    stat.value
                  ) : (
                    <CountUp value={stat.value} duration={1600} />
                  )}
                </p>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Filter + Grid ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Practice Area Filter Buttons */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer active:scale-95 ${
                    isActive
                      ? "bg-[#1B365D] dark:bg-blue-300 text-white dark:text-[#0A1120] shadow-md -translate-y-0.5"
                      : "bg-[#F8FAFC] dark:bg-white/5 text-[#64748B] dark:text-slate-400 hover:bg-[#EBF1F6] dark:hover:bg-white/10 hover:text-[#1B365D] dark:hover:text-white hover:-translate-y-0.5"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredStudies.map((study, i) => (
            // الـ key فيه الفلتر عشان الكروت تعمل أنيميشن من جديد لما تغيّر التصنيف
            <Reveal
              key={`${selectedCategory}-${study.id}`}
              delay={(i % 2) * 150}
              className="h-full"
            >
              <article className="group h-full bg-white dark:bg-[#111C30] rounded-2xl border border-gray-200/80 dark:border-white/10 overflow-hidden shadow-xs hover:shadow-xl dark:hover:shadow-black/30 hover:-translate-y-1.5 hover:border-[#1B365D]/25 dark:hover:border-blue-300/40 transition-all duration-300 flex flex-col">
                {/* Image Header */}
                <div className="relative h-60 w-full overflow-hidden bg-gray-100 dark:bg-[#0D1628]">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2342]/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-white/95 dark:bg-[#0A1120]/80 backdrop-blur-xs text-[#1B365D] dark:text-blue-100 text-xs font-semibold">
                      {study.industry}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-medium text-blue-100">
                      Sector: {study.client}
                    </span>
                    <span className="text-xs bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded">
                      {study.duration}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D] dark:text-white group-hover:text-[#2B547E] dark:group-hover:text-blue-200 transition-colors mb-5">
                      {study.title}
                    </h2>

                    <div className="space-y-4 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                      <div className="flex items-start gap-2.5">
                        <Layers className="size-4 text-[#1B365D] dark:text-blue-300 shrink-0 mt-1" />
                        <p>
                          <strong className="text-[#1B365D] dark:text-slate-100">
                            The Challenge:
                          </strong>{" "}
                          {study.challenge}
                        </p>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="size-4 text-[#2B547E] dark:text-emerald-400 shrink-0 mt-1" />
                        <p>
                          <strong className="text-[#1B365D] dark:text-slate-100">
                            Our Solution:
                          </strong>{" "}
                          {study.solution}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics Footer */}
                  <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      {study.metrics.map((metric, idx) => (
                        <div key={idx} className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 flex items-center justify-center shrink-0 transition-all duration-300">
                            {idx === 0 ? (
                              <TrendingUp className="size-4" />
                            ) : (
                              <BarChart3 className="size-4" />
                            )}
                          </div>
                          <div>
                            {/* الأرقام بتعد من صفر لما الكارت يظهر */}
                            <p className="text-lg font-bold text-[#1B365D] dark:text-white leading-none">
                              <CountUp value={metric.value} />
                            </p>
                            <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                              {metric.label}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#1B365D] dark:text-blue-200 hover:text-[#2B547E] dark:hover:text-white transition-colors shrink-0"
                    >
                      Request Consultation
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Bottom CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#F8FAFC] dark:bg-[#111C30] border border-gray-200/80 dark:border-white/10 px-6 py-12 sm:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#1B365D]/5 dark:bg-blue-300/10 blur-3xl"
            />
            <div className="relative max-w-xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white mb-2">
                Need tailored accounting, tax, or automation support?
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
                Connect with our consultants in El Mohandesin to evaluate your
                financial workflows and growth opportunities.
              </p>
            </div>
            <Link
              href="/contact"
              className="group relative shrink-0 inline-flex items-center gap-2 bg-[#1B365D] hover:bg-[#142947] dark:bg-blue-300 dark:hover:bg-blue-200 text-white dark:text-[#0A1120] font-medium px-7 py-3.5 rounded-lg shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base"
            >
              Get in touch
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}