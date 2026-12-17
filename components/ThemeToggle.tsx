"use client";

import React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={`group relative inline-flex size-10 items-center justify-center overflow-hidden rounded-lg border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 text-[#1B365D] dark:text-blue-200 hover:bg-[#EBF1F6] dark:hover:bg-white/10 hover:-translate-y-0.5 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]/30 dark:focus-visible:ring-blue-300/40 transition-all duration-200 cursor-pointer ${className}`}
    >
      {/* الشمس: ظاهرة في الفاتح، بتلف وتختفي في الدارك */}
      <Sun className="absolute size-5 rotate-0 scale-100 transition-all duration-500 ease-out dark:-rotate-90 dark:scale-0 group-hover:rotate-45" />
      {/* القمر: العكس */}
      <Moon className="absolute size-5 rotate-90 scale-0 transition-all duration-500 ease-out dark:rotate-0 dark:scale-100 dark:group-hover:-rotate-12" />
    </button>
  );
}