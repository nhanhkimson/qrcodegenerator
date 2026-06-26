"use client";

import { ThemeProvider } from "next-themes";
import { Toast } from "@heroui/react";
import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { SkipLink } from "@/components/SkipLink";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LocaleProvider>
        <SkipLink />
        <ParticlesProvider init={loadSlim}>
          {children}
          <Toast.Provider placement="bottom" />
        </ParticlesProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
