import { en } from "@/lib/i18n/en";
import { km } from "@/lib/i18n/km";
import type { Locale, Messages } from "@/lib/i18n/types";

export const messages: Record<Locale, Messages> = { en, km };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "km";
}

export function formatMessage(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? `{${key}}`),
  );
}
