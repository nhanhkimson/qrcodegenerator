"use client";

import { useEffect, useState } from "react";
import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import { useLocale } from "@/contexts/LocaleContext";
import type { Locale } from "@/lib/i18n/types";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-9 w-[88px] rounded-full bg-default/50" />;
  }

  return (
    <ToggleButtonGroup
      isDetached
      size="sm"
      selectionMode="single"
      selectedKeys={new Set([locale])}
      onSelectionChange={(keys) => {
        const next = [...keys][0] as Locale | undefined;
        if (next) setLocale(next);
      }}
      aria-label={t.language.label}
    >
      <ToggleButton id="en" aria-label={t.language.en}>
        EN
      </ToggleButton>
      <ToggleButton id="km" aria-label={t.language.km}>
        ខ្មែរ
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
