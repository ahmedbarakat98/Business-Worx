"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Calculator, BarChart3, FileCheck2, Briefcase } from "lucide-react";
import logo from "@/public/Business worx Logo.png";

/** مدة التحميل بالمللي ثانية */
const DURATION = 3000;
/** خليها true لو عايز الـ splash تظهر مرة واحدة بس في الـ session */
const SHOW_ONCE_PER_SESSION = false;

const TAGLINE = "Your Partner in Business Management".split(" ");

// أيقونات بتدور حوالين اللوجو (مرتبطة بمجال الشركة)
const orbitIcons = [
  { Icon: Calculator, pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
  { Icon: BarChart3, pos: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
  { Icon: FileCheck2, pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
  { Icon: Briefcase, pos: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
];

// جزيئات طايرة لفوق (قيم ثابتة عشان نتجنب hydration mismatch)
const particles = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  size: 3 + (i % 3) * 2,
  delay: (i % 8) * 0.55,
  duration: 5 + (i % 5),
}));

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function SplashScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = document.documentElement;

    if (SHOW_ONCE_PER_SESSION && sessionStorage.getItem("splash-seen")) {
      setIsLoading(false);
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 800 : DURATION;

    // بيوقف أنيميشن الصفحة لحد ما الـ splash تخلص
    root.classList.add("splash-active");
    document.body.style.overflow = "hidden";

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(Math.round(easeInOut(t) * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timers.push(
          setTimeout(() => {
            setExiting(true);
            root.classList.remove("splash-active");
            document.body.style.overflow = "";
          }, 300)
        );
        timers.push(
          setTimeout(() => {
            setIsLoading(false);
            if (SHOW_ONCE_PER_SESSION) sessionStorage.setItem("splash-seen", "1");
          }, 1200)
        );
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.classList.remove("splash-active");
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {isLoading && (
        <div
          role="status"
          aria-label="Loading"
          className={`fixed inset-0 z-[9999] overflow-hidden bg-[#1B365D] text-white transition-all duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            exiting ? "-translate-y-full rounded-b-[50%]" : "translate-y-0"
          }`}
        >
          {/* ===== الخلفية ===== */}
          <div className="absolute inset-0 splash-grid opacity-40" />
          <div className="absolute -top-32 -left-32 size-96 rounded-full bg-blue-400/20 blur-3xl splash-float" />
          <div
            className="absolute -bottom-40 -right-24 size-[28rem] rounded-full bg-emerald-400/10 blur-3xl splash-float"
            style={{ animationDelay: "-4s" }}
          />

          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute -bottom-3 rounded-full bg-blue-200/70 splash-rise"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`,
              }}
            />
          ))}

          {/* ===== المحتوى ===== */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
            <div className="relative size-36 lg:size-44 flex items-center justify-center">
              {/* موجات منتشرة */}
              {[0, 0.8, 1.6].map((d) => (
                <span
                  key={d}
                  className="absolute inset-0 rounded-full border border-blue-300/40 splash-ripple"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}

              {/* الحلقة الأساسية */}
              <div className="absolute inset-0 rounded-full border-4 border-[#EBF1F6]/15 border-t-[#93C5FD] animate-spin" />
              {/* حلقة عكسية */}
              <div className="absolute inset-3 rounded-full border-2 border-transparent border-b-emerald-400/70 splash-spin-reverse" />
              {/* حلقة منقطة */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-blue-200/30 splash-spin-slow" />

              {/* أيقونات بتدور */}
              <div className="absolute -inset-14 splash-orbit">
                {orbitIcons.map(({ Icon, pos }, i) => (
                  <div key={i} className={`absolute ${pos}`}>
                    <span className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-blue-200 backdrop-blur-xs splash-orbit-reverse">
                      <Icon className="size-4" />
                    </span>
                  </div>
                ))}
              </div>

              {/* اللوجو */}
              <div className="relative flex size-28 lg:size-36 items-center justify-center overflow-hidden rounded-full bg-white p-3 shadow-[0_0_60px_rgba(147,197,253,0.35)] splash-pop">
                <Image
                  src={logo}
                  alt="Business WorX Logo"
                  className="h-auto w-full object-contain"
                  priority
                />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#93C5FD]/60 to-transparent splash-shine" />
              </div>
            </div>

            {/* الشعار كلمة كلمة */}
            <p className="mt-16 flex flex-wrap justify-center gap-x-2.5 text-center text-sm sm:text-base font-semibold tracking-[0.2em] uppercase text-[#ced5db]">
              {TAGLINE.map((word, i) => (
                <span
                  key={word}
                  className="splash-word"
                  style={{ animationDelay: `${0.9 + i * 0.18}s` }}
                >
                  {word}
                </span>
              ))}
            </p>

            {/* شريط التقدم */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#93C5FD] to-emerald-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 text-center text-xs font-medium tabular-nums text-blue-100/70">
                {progress}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* محتوى الموقع */}
      {children}
    </>
  );
}