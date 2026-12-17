"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Tabs, TabItem } from "@/components/ui/tabs";
import ThemeToggle from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";
import logo from "@/public/Business worx Logo.png";
import logoDark from "@/public/Business worx Logo dark.png";
import Image from "next/image";

const navItems: TabItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "clients", label: "Clients", href: "/clients" },
  { id: "case-studies", label: "Case Studies", href: "/case-studies" },
  { id: "team", label: "Team", href: "/team" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // عشان لون مؤشر التاب واللوجو يتغيروا مع الدارك من غير hydration mismatch
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  const activeHref =
    navItems.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    )?.href || "/";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#0A1120]/90 backdrop-blur-sm border-b border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 rounded-lg transition-all duration-300"
        >
          <Image
            src={isDark ? logoDark : logo}
            alt="Business WorX Logo"
            className="h-12 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center">
          <Tabs
            items={navItems}
            value={activeHref}
            variant="ghost"
            indicatorColor={isDark ? "#1E3050" : "#EBF1F6"}
            className="w-auto gap-1 dark:text-slate-200 dark:[&_a]:text-slate-200 dark:[&_a:hover]:text-white dark:[&_a[aria-current='page']]:text-white dark:[&_a[data-active='true']]:text-white dark:[&_a[data-state='active']]:text-white dark:[&_button]:text-slate-200 dark:[&_button:hover]:text-white dark:[&_button[data-active='true']]:text-white dark:[&_button[data-state='active']]:text-white"
          />
        </nav>

        {/* Right side: Theme toggle + Mobile menu button */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative size-10 inline-flex items-center justify-center rounded-md text-[#1B365D] dark:text-slate-100 hover:bg-gray-100 dark:hover:bg-white/10 dark:hover:text-white active:scale-90 focus:outline-none transition-all duration-200"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu
              className={`absolute size-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? "rotate-90 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              className={`absolute size-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-0 opacity-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Navigation with Smooth Slow Transition */}
      <div
        className={`md:hidden grid transition-all duration-500 ease-in-out ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100 border-b border-gray-100 dark:border-white/10"
            : "grid-rows-[0fr] opacity-0 border-b-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden bg-white dark:bg-[#0A1120] transition-colors duration-300">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#EBF1F6] dark:bg-white/15 text-[#1B365D] dark:!text-white font-semibold"
                      : "text-[#777777] dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/10 hover:text-[#1B365D] dark:hover:text-white hover:translate-x-1"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}