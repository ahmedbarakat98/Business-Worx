// app/team/page.tsx
import React from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ceo from "../../public/ceo.jpg";
import cto from "../../public/cto.jpg";
import {
  Mail,
  ArrowUpRight,
  Award,
  Users,
  Briefcase,
  Cpu,
  Calculator,
  UserCheck,
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  experienceBadge: string;
  bio: string;
  image: string;
  icon: React.ElementType;
  linkedin?: string;
  email: string;
}

const teamMembers: TeamMember[] = [
  {
    id: "hossam-elkhashab",
    name: "Hossam Elkhashab",
    role: "Chief Executive Officer (CEO)",
    department: "Executive Leadership",
    experienceBadge: "CEO Since 2001 • 25+ Yrs",
    bio: "Results-driven project and program management executive leading Business WorX since its founding in May 2001. Holds a Master's degree in Public Administration from Ain Shams University with deep expertise in multi-site operations and organizational growth.",
    image: ceo.src,
    icon: Briefcase,
    linkedin: "https://www.linkedin.com/in/hossam-elkhashab-80260b1",
    email: "info@business-worx.com",
  },
  {
    id: "mahmoud-elkhateeb",
    name: "Mahmoud Elkhateeb",
    role: "Chief Technology Officer (CTO)",
    department: "Technology & Automation",
    experienceBadge: "20+ Years IT & Cloud",
    bio: "Seasoned technology leader with over 20 years of experience in enterprise IT infrastructure, Microsoft Azure cloud solutions, cybersecurity, and digital transformation—aligning technology strategies with business growth and process automation.",
    image: cto.src,
    icon: Cpu,
    linkedin: "https://www.linkedin.com/in/mahmoud-elkhateeb-4bb617a2",
    email: "elkhateeb.mahmoud@gmail.com",
  },
  {
    id: "rola-amin",
    name: "Rola Amin",
    role: "Human Resources & Administration Manager",
    department: "HR & Operations",
    experienceBadge: "15+ Years HR & Finance",
    bio: "Accomplished HR and administration leader with strong background in financial control, budget management, and strategic talent development. B.B.A. graduate from Ain Shams University, driving operational efficiency and team enablement.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    icon: UserCheck,
    linkedin: "https://www.linkedin.com/in/rola-amin-383545a2",
    email: "info@business-worx.com",
  },
  {
    id: "mohamed-hashem",
    name: "Mohamed Hashem",
    role: "Accounting Manager",
    department: "Financial Management & Tax",
    experienceBadge: "Financial & Tax Lead",
    bio: "Leads financial management, automated bookkeeping workflows, real-time income statement reporting, and tax advisory compliance to ensure accurate, audit-ready financial operations for our clients.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    icon: Calculator,
    email: "info@business-worx.com",
  },
];

const highlights = [
  {
    icon: Briefcase,
    value: "Since 2001",
    label: "25+ Years of Executive Leadership",
  },
  {
    icon: Users,
    value: "20+ Years",
    label: "IT & Digital Transformation Expertise",
  },
  {
    icon: Award,
    value: "El Mohandesin",
    label: "13 Wadi El Nile St., Giza",
  },
];

// أيقونة LinkedIn (SVG مدمج عشان مكتبة lucide الجديدة شالت أيقونات البراندات)
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// helper: تأخير لكل عنصر في الهيدر
const d = (ms: number) => ({ "--delay": `${ms}ms` } as React.CSSProperties);

export default function TeamPage() {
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
            Our Leadership Team
          </span>
          <h1
            style={d(150)}
            className="animate-fade-up text-3xl sm:text-5xl font-bold text-[#1B365D] dark:text-white tracking-tight mb-6"
          >
            Meet the Leaders Behind Business WorX
          </h1>
          <p
            style={d(300)}
            className="animate-fade-up max-w-2xl mx-auto text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed"
          >
            Guided by seasoned executives across business management,
            enterprise technology, financial accounting, and human
            capital—serving clients since 2001.
          </p>

          {/* Quick Highlights */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-gray-100 dark:border-white/10">
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={d(450 + i * 130)}
                  className="animate-fade-up group flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EBF1F6] dark:bg-white/10 text-[#1B365D] dark:text-blue-200 group-hover:bg-[#1B365D] dark:group-hover:bg-blue-300 group-hover:text-white dark:group-hover:text-[#0A1120] group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-2 transition-all duration-300">
                    <Icon className="size-5" />
                  </div>
                  <span className="text-2xl font-bold text-[#1B365D] dark:text-white">
                    {item.value}
                  </span>
                  <span className="text-xs text-[#64748B] dark:text-slate-400">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= Team Grid ================= */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamMembers.map((member, i) => {
            const Icon = member.icon;
            return (
              <Reveal
                key={member.id}
                delay={(i % 2) * 160}
                className="h-full"
              >
                <div className="group h-full bg-white dark:bg-[#111C30] rounded-2xl border border-gray-200/80 dark:border-white/10 overflow-hidden shadow-xs hover:shadow-xl dark:hover:shadow-black/30 hover:-translate-y-1.5 hover:border-[#1B365D]/25 dark:hover:border-blue-300/40 transition-all duration-300 flex flex-col sm:flex-row">
                  {/* Member Photo */}
                  <div className="relative sm:w-56 h-72 sm:h-auto shrink-0 overflow-hidden bg-gray-100 dark:bg-[#0D1628]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2342]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/95 dark:bg-[#0A1120]/80 backdrop-blur-xs text-[#1B365D] dark:text-blue-100 text-xs font-semibold shadow-2xs">
                        <Icon className="size-3.5 text-[#2B547E] dark:text-blue-300" />
                        {member.department}
                      </span>
                    </div>
                  </div>

                  {/* Member Info */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#2B547E] dark:text-blue-200 bg-[#EBF1F6] dark:bg-white/10 px-2.5 py-0.5 rounded mb-2">
                        {member.experienceBadge}
                      </span>
                      <h2 className="text-xl font-bold text-[#1B365D] dark:text-white group-hover:text-[#2B547E] dark:group-hover:text-blue-200 transition-colors">
                        {member.name}
                      </h2>
                      <p className="text-sm font-medium text-[#2B547E] dark:text-blue-300 mt-0.5 mb-3">
                        {member.role}
                      </p>
                      <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    {/* Social & Contact Links */}
                    <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {member.linkedin && (
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} LinkedIn`}
                            className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-white/5 text-[#64748B] dark:text-slate-400 hover:bg-[#0A66C2]/10 hover:text-[#0A66C2] dark:hover:text-sky-400 hover:-translate-y-0.5 transition-all duration-200"
                          >
                            <LinkedInIcon className="size-4" />
                          </a>
                        )}
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.name}`}
                          className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-white/5 text-[#64748B] dark:text-slate-400 hover:bg-[#EBF1F6] dark:hover:bg-white/10 hover:text-[#1B365D] dark:hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                        >
                          <Mail className="size-4" />
                        </a>
                      </div>

                      <Link
                        href="/contact"
                        className="group/link text-xs font-semibold text-[#1B365D] dark:text-blue-200 hover:text-[#2B547E] dark:hover:text-white transition-colors flex items-center gap-1"
                      >
                        Get in touch{" "}
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#1B365D] dark:bg-[#12274A] dark:border dark:border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-blue-300/10 blur-3xl"
            />
            <div className="relative z-10 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Partner with our leadership &amp; advisory team
              </h2>
              <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
                Connect with our specialists at 13 Wadi El Nile Street, El
                Mohandesin, or reach out online to discuss your business needs.
              </p>
            </div>
            <Link
              href="/contact"
              className="group relative z-10 shrink-0 inline-flex items-center gap-2 bg-white text-[#1B365D] hover:bg-gray-100 font-semibold px-7 py-3.5 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm sm:text-base"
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