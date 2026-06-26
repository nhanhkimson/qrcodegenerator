"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useLocale } from "@/contexts/LocaleContext";

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25M12 18.75V21M4.219 4.219l1.591 1.591M18.19 18.19l1.591 1.591M3 12h2.25M18.75 12H21M4.219 19.781l1.591-1.591M18.19 5.81l1.591-1.591M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
      />
    </svg>
  );
}

function SystemIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.75}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-2.25V4.5A2.25 2.25 0 0 0 18.75 2.25H5.25A2.25 2.25 0 0 0 3 4.5v10.5A2.25 2.25 0 0 0 5.25 17.25h13.5A2.25 2.25 0 0 0 21 15V15z"
      />
    </svg>
  );
}

type ThemeOption = "light" | "dark" | "system";

export function ThemeToggle() {
  const { t } = useLocale();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-9 w-[108px] rounded-full bg-default/50" />;
  }

  const selected = (theme ?? "system") as ThemeOption;

  return (
    <ToggleButtonGroup
      isDetached
      size="sm"
      selectionMode="single"
      selectedKeys={new Set([selected])}
      onSelectionChange={(keys) => {
        const next = [...keys][0] as ThemeOption | undefined;
        if (next) setTheme(next);
      }}
      aria-label={t.theme.label}
    >
      <ToggleButton id="light" isIconOnly aria-label={t.theme.light}>
        <SunIcon className="h-4 w-4" />
      </ToggleButton>
      <ToggleButton id="dark" isIconOnly aria-label={t.theme.dark}>
        <MoonIcon className="h-4 w-4" />
      </ToggleButton>
      <ToggleButton id="system" isIconOnly aria-label={t.theme.system}>
        <SystemIcon className="h-4 w-4" />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
