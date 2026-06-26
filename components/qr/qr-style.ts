import type { CornerDotType, CornerSquareType, DotType } from "@liquid-js/qr-code-styling";

export type QrDotType = `${DotType}`;
export type QrCornerSquareType = `${CornerSquareType}`;
export type QrCornerDotType = `${CornerDotType}`;

export type QrStyle = {
  dotColor: string;
  backgroundColor: string;
  cornerColor: string;
  matchCornerColor: boolean;
  dotType: QrDotType;
  cornerSquareType: QrCornerSquareType;
  cornerDotType: QrCornerDotType;
};

export const DEFAULT_QR_STYLE: QrStyle = {
  dotColor: "#111111",
  backgroundColor: "#ffffff",
  cornerColor: "#111111",
  matchCornerColor: true,
  dotType: "square",
  cornerSquareType: "square",
  cornerDotType: "square",
};

export const QR_STYLE_STORAGE_KEY = "qr-generator-style";

export const DOT_STYLE_OPTIONS: { label: string; value: QrDotType }[] = [
  { label: "Soft", value: "soft" },
  { label: "Rounded", value: "rounded" },
  { label: "Dots", value: "dot" },
  { label: "Extra round", value: "extra-rounded" },
  { label: "Square", value: "square" },
  { label: "Classy", value: "classy-rounded" },
];

export const CORNER_STYLE_OPTIONS: { label: string; value: QrCornerSquareType }[] = [
  { label: "Round", value: "extra-rounded" },
  { label: "Dot", value: "dot" },
  { label: "Square", value: "square" },
  { label: "Classy", value: "classy" },
];

export const CORNER_DOT_OPTIONS: { label: string; value: QrCornerDotType }[] = [
  { label: "Dot", value: "dot" },
  { label: "Square", value: "square" },
  { label: "Round", value: "extra-rounded" },
];

export type QrThemePreset = {
  name: string;
  dotColor: string;
  backgroundColor: string;
};

export const QR_THEME_PRESETS: QrThemePreset[] = [
  { name: "Classic", dotColor: "#111111", backgroundColor: "#ffffff" },
  { name: "Ocean", dotColor: "#1d4ed8", backgroundColor: "#eff6ff" },
  { name: "Violet", dotColor: "#6d28d9", backgroundColor: "#f5f3ff" },
  { name: "Forest", dotColor: "#15803d", backgroundColor: "#f0fdf4" },
  { name: "Rose", dotColor: "#be123c", backgroundColor: "#fff1f2" },
  { name: "Midnight", dotColor: "#e2e8f0", backgroundColor: "#0f172a" },
];

export function loadStoredQrStyle(): QrStyle {
  if (typeof window === "undefined") return DEFAULT_QR_STYLE;

  try {
    const raw = localStorage.getItem(QR_STYLE_STORAGE_KEY);
    if (!raw) return DEFAULT_QR_STYLE;
    return { ...DEFAULT_QR_STYLE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_QR_STYLE;
  }
}

export function saveQrStyle(style: QrStyle) {
  if (typeof window === "undefined") return;
  localStorage.setItem(QR_STYLE_STORAGE_KEY, JSON.stringify(style));
}

export function applyThemePreset(
  preset: QrThemePreset,
  current: QrStyle,
): QrStyle {
  return {
    ...current,
    dotColor: preset.dotColor,
    backgroundColor: preset.backgroundColor,
    cornerColor: preset.dotColor,
    matchCornerColor: true,
  };
}
