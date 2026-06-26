"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function SkipLink() {
  const { t } = useLocale();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground focus:outline-none"
    >
      {t.a11y.skipToMain}
    </a>
  );
}
