// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SplashScreen from "@/app/loading";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Business WorX",
  description: "Your partner in business management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning لازم عشان next-themes بيضيف class="dark" قبل الـ hydration
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased bg-white text-slate-900 dark:bg-[#0A1120] dark:text-slate-100 transition-colors duration-300">
        <ThemeProvider>
          <SplashScreen>
            <Navbar />
            {children}
          </SplashScreen>
        </ThemeProvider>
      </body>
    </html>
  );
}