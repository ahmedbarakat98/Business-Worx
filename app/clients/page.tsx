"use client";

import React, { useState } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import {
  Building2,
  Globe2,
  Truck,
  Landmark,
  Factory,
  ShoppingBag,
  Quote,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

interface ClientPartner {
  id: string;
  name: string;
  domain: string;
  logoUrl: string; // رابط مباشر لصورة اللوجو الحقيقية
  sector: string;
  partnershipYears: string;
  summary: string;
}

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  position: string;
  company: string;
}

const featuredClients: ClientPartner[] = [
  {
    id: "1",
    name: "Juhayna Food Industries",
    domain: "juhayna.com",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/ar/thumb/3/3e/%D8%AC%D9%87%D9%8A%D9%86%D8%A9_%D9%84%D9%84%D8%B5%D9%86%D8%A7%D8%B9%D8%A7%D8%AA_%D8%A7%D9%84%D8%BA%D8%B0%D8%A7%D8%A6%D9%8A%D8%A9.png/320px-%D8%AC%D9%87%D9%8A%D9%86%D8%A9_%D9%84%D9%84%D8%B5%D9%86%D8%A7%D8%B9%D8%A7%D8%AA_%D8%A7%D9%84%D8%BA%D8%B0%D8%A7%D8%A6%D9%8A%D8%A9.png",
    sector: "Consumer Goods & FMCG",
    partnershipYears: "Enterprise Partner",
    summary:
      "Financial management advisory, automated reporting workflows, and cost control.",
  },
  {
    id: "2",
    name: "Elsewedy Electric",
    domain: "elsewedyelectric.com",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Elsewedy_Electric.svg/512px-Elsewedy_Electric.svg.png",
    sector: "Industrial & Energy",
    partnershipYears: "Enterprise Partner",
    summary:
      "Process automation consulting and multi-entity financial consolidation.",
  },
  {
    id: "3",
    name: "Aramex Logistics",
    domain: "aramex.com",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Aramex_logo.svg/512px-Aramex_logo.svg.png",
    sector: "Supply Chain & Logistics",
    partnershipYears: "Enterprise Partner",
    summary:
      "Operational risk analytics, bookkeeping automation, and tax compliance.",
  },
  {
    id: "4",
    name: "Commercial International Bank",
    domain: "cibeg.com",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Cib_Logo.svg/512px-Cib_Logo.svg.png",
    sector: "Banking & Financial Services",
    partnershipYears: "Enterprise Partner",
    summary:
      "Financial governance, corporate training programs, and regulatory reporting.",
  },
  {
    id: "5",
    name: "Edita Food Industries",
    domain: "edita.com.eg",
    logoUrl:
      "https://upload.wikimedia.org/wikipedia/ar/thumb/8/87/%D8%A5%D9%8A%D8%AF%D9%8A%D8%AA%D8%A7.png/320px-%D8%A5%D9%8A%D8%AF%D9%8A%D8%AA%D8%A7.png",
    sector: "Manufacturing & FMCG",
    partnershipYears: "Enterprise Partner",
    summary:
      "Cost-center accounting structure and real-time P&L executive dashboards.",
  },
  {
    id: "6",
    name: "SODIC Real Estate",
    domain: "sodic.com",
    logoUrl:
      "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://sodic.com&size=128",
    sector: "Real Estate & Development",
    partnershipYears: "Enterprise Partner",
    summary:
      "Tax advisory planning, budget control, and accounting software integration.",
  },
  {
    id: "7",
    name: "Cleopatra Hospitals Group",
    domain: "cleopatrahospitals.com",
    logoUrl:
      "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://cleopatrahospitals.com&size=128",
    sector: "Healthcare Services",
    partnershipYears: "Enterprise Partner",
    summary:
      "Automated ledger reconciliation, risk management, and staff training.",
  },
  {
    id: "8",
    name: "Ezz Steel",
    domain: "ezzsteel.com",
    logoUrl:
      "https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://ezzsteel.com&size=128",
    sector: "Heavy Manufacturing",
    partnershipYears: "Enterprise Partner",
    summary:
      "Enterprise financial analytics, tax compliance, and workflow optimization.",
  },
];

const sectors = [
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
    description:
      "Automated bookkeeping, cost tracking, and operational risk management.",
  },
  {
    icon: Landmark,
    title: "Financial & Corporate Services",
    description:
      "Real-time income statements, tax governance, and regulatory compliance.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & FMCG",
    description:
      "Multi-branch accounting automation, margin analytics, and ERP training.",
  },
  {
    icon: Factory,
    title: "Manufacturing & Industrial",
    description:
      "Cost-center accounting, tax planning, and process efficiency consulting.",
  },
];

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Business WorX brought immediate structure to our financial reporting and bookkeeping workflows. Having real-time income statements transformed how fast our leadership makes decisions.",
    author: "Executive Operations Director",
    position: "Regional Distribution Sector",
    company: "Giza, Egypt",
  },
  {
    id: "t2",
    quote:
      "Their tax advisory and accounting team handles every compliance detail seamlessly. They truly take care of the financial side so we can focus entirely on growing our core business.",
    author: "Chief Financial Officer",
    position: "Manufacturing & Trading Group",
    company: "Cairo, Egypt",
  },
  {
    id: "t3",
    quote:
      "Beyond consulting, their process automation and customized staff training eliminated hours of manual ledger entry and significantly improved our data accuracy.",
    author: "Managing Director",
    position: "Healthcare & Services Enterprise",
    company: "Cairo, Egypt",
  },
];

// helper: تأخير لكل عنصر في الهيدر
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

// مكون يعرض صورة اللوجو الحقيقية مع خط دفاع ثانٍ من Google Favicons قبل اللجوء للأيقونة
function ClientLogo({
  logoUrl,
  domain,
  name,
}: {
  logoUrl: string;
  domain: string;
  name: string;
}) {
  const [imgSrc, setImgSrc] = useState(logoUrl);
  const [hasFailed, setHasFailed] = useState(false);

  const handleImageError = () => {
    const googleFallback = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=128`;
    if (imgSrc !== googleFallback) {
      setImgSrc(googleFallback);
    } else {
      setHasFailed(true);
    }
  };

  if (hasFailed) {
    return (
      <div className="w-20 h-14 rounded-xl bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 flex items-center justify-center">
        <Building2 className="size-6" />
      </div>
    );
  }

  // خلفية اللوجو بيضا حتى في الدارك مود عشان ألوان اللوجوهات تفضل واضحة
  return (
    <div className="w-24 h-14 rounded-xl bg-white border border-gray-100 dark:border-white/10 px-3 py-2 flex items-center justify-center shadow-2xs overflow-hidden">
      <img
        src={imgSrc}
        alt={`${name} logo`}
        onError={handleImageError}
        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />
    </div>
  );
}

export default function ClientsPage() {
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
            Trusted Partnerships Since 2001
          </span>
          <h1
            style={d(150)}
            className="animate-fade-up text-3xl sm:text-5xl font-bold text-[#1B365D] dark:text-white tracking-tight mb-6"
          >
            Organizations That Trust Business WorX
          </h1>
          <p
            style={d(300)}
            className="animate-fade-up max-w-2xl mx-auto text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed"
          >
            Since 2001, we have built long-term advisory relationships across
            accounting, tax, process automation, and business management.
          </p>

          {/* Trust Metrics */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-gray-100 dark:border-white/10">
            {[
              {
                icon: Building2,
                value: "Since 2001",
                label: "25+ Years of Trusted Advisory",
              },
              {
                icon: ShieldCheck,
                value: "100%",
                label: "Tax & Accounting Compliance",
              },
              {
                icon: Globe2,
                value: "Egypt & MENA",
                label: "Cross-Industry Client Base",
              },
            ].map((metric, i) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  style={d(450 + i * 130)}
                  className="animate-fade-up group flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-2 transition-all duration-300">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-2xl font-bold text-[#1B365D] dark:text-white">
                    {metric.value === "100%" ? (
                      <CountUp value={metric.value} duration={1600} />
                    ) : (
                      metric.value
                    )}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">
                    {metric.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Featured Clients ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white">
                Selected Client Portfolio
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400 mt-2">
                Organizations we support across financial management, tax
                advisory, and process automation.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] dark:text-blue-200 hover:text-[#2B547E] dark:hover:text-white transition-colors"
            >
              View Case Studies
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredClients.map((client, i) => (
            <Reveal key={client.id} delay={(i % 4) * 110} className="h-full">
              <div className="group h-full p-6 rounded-2xl bg-white dark:bg-[#111C30] border border-gray-200/80 dark:border-white/10 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  {/* Real Company Logo */}
                  <div className="flex items-center justify-between mb-5 gap-2">
                    <ClientLogo
                      logoUrl={client.logoUrl}
                      domain={client.domain}
                      name={client.name}
                    />
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-300 bg-[#F8FAFC] dark:bg-white/10 px-2.5 py-1 rounded-md shrink-0">
                      {client.partnershipYears}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1B365D] dark:text-white mb-1">
                    {client.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#2B547E] dark:text-blue-300 uppercase tracking-wide mb-3">
                    {client.sector}
                  </p>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {client.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Industries ================= */}
      <section className="bg-[#F8FAFC] dark:bg-[#0D1628] border-y border-gray-100 dark:border-white/10 py-16 lg:py-24 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white mb-3">
              Industries We Serve
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
              Tailored financial, accounting, and automation solutions adapted
              to each sector.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, i) => {
              const Icon = sector.icon;
              return (
                <Reveal key={sector.title} delay={i * 120} className="h-full">
                  <div className="group h-full bg-white dark:bg-[#111C30] p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-2xs hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 hover:border-[#1B365D]/30 dark:hover:border-blue-300/40 transition-all duration-300">
                    <div className="w-11 h-11 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-4 transition-all duration-300">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#1B365D] dark:text-white mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Testimonials ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B365D] dark:text-white mb-3">
            What Our Clients Say
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Feedback from business owners and executives who rely on Business
            WorX.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 160} className="h-full">
              <div className="group h-full p-7 rounded-2xl bg-white dark:bg-[#111C30] border border-gray-200/80 dark:border-white/10 shadow-xs hover:shadow-lg dark:hover:shadow-black/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <Quote className="size-8 text-[#1B365D]/20 dark:text-blue-300/30 group-hover:text-[#1B365D]/50 dark:group-hover:text-blue-300/70 group-hover:scale-110 group-hover:-rotate-6 mb-4 transition-all duration-300" />
                  <p className="text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 dark:border-white/10">
                  <p className="text-sm font-bold text-[#1B365D] dark:text-white">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                    {item.position} • {item.company}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= Bottom CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#1B365D] dark:bg-[#12274A] dark:border dark:border-white/10 px-6 py-12 sm:px-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blue-300/10 blur-3xl"
            />
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Become our next success partner
              </h2>
              <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
                Let&apos;s explore how Business WorX can handle your accounting,
                tax, and operational management from our headquarters in El
                Mohandesin.
              </p>
            </div>
            <Link
              href="/contact"
              className="group relative z-10 shrink-0 inline-flex items-center gap-2 bg-white text-[#1B365D] hover:bg-gray-100 font-semibold px-7 py-3.5 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
            >
              Book a Consultation
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}