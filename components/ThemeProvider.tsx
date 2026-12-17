"use client";

import React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextThemesProvider
      attribute="class" // بيضيف class="dark" على <html>
      defaultTheme="light" // غيّرها لـ "system" لو عايزه يتبع إعداد الجهاز
      enableSystem={false} // خليها true مع defaultTheme="system"
    >
      {children}
    </NextThemesProvider>
  );
}