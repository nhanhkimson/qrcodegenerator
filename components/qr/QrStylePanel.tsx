"use client";

import { Button, Disclosure, Label, Separator } from "@heroui/react";
import {
  applyThemePreset,
  CORNER_DOT_OPTIONS,
  CORNER_STYLE_OPTIONS,
  DEFAULT_QR_STYLE,
  DOT_STYLE_OPTIONS,
  QR_THEME_PRESETS,
  saveQrStyle,
  type QrStyle,
} from "@/components/qr/qr-style";
import { useLocale } from "@/contexts/LocaleContext";
import type { Messages } from "@/lib/i18n/types";

type QrStylePanelProps = {
  style: QrStyle;
  onChange: (style: QrStyle) => void;
};

const DOT_TYPE_KEYS: Record<string, keyof Messages["style"]["dotTypes"]> = {
  soft: "soft",
  rounded: "rounded",
  dot: "dot",
  "extra-rounded": "extraRounded",
  square: "square",
  "classy-rounded": "classyRounded",
};

const CORNER_TYPE_KEYS: Record<string, keyof Messages["style"]["cornerTypes"]> = {
  "extra-rounded": "extraRounded",
  dot: "dot",
  square: "square",
  classy: "classy",
};

const CORNER_DOT_TYPE_KEYS: Record<
  string,
  keyof Messages["style"]["cornerDotTypes"]
> = {
  dot: "dot",
  square: "square",
  "extra-rounded": "extraRounded",
};

const THEME_NAME_KEYS = {
  Classic: "classic",
  Ocean: "ocean",
  Violet: "violet",
  Forest: "forest",
  Rose: "rose",
  Midnight: "midnight",
} as const;

function ColorControl({
  label,
  value,
  onChange,
  colorPickerLabel,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  colorPickerLabel: string;
}) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-9 cursor-pointer rounded-lg border border-separator bg-transparent p-0.5"
          aria-label={colorPickerLabel}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-[5.5rem] rounded-lg border border-separator bg-surface px-2 py-1.5 font-mono text-xs uppercase text-foreground outline-none focus:ring-2 focus:ring-accent/30"
          spellCheck={false}
        />
      </div>
    </label>
  );
}

export function QrStylePanel({ style, onChange }: QrStylePanelProps) {
  const { t, format } = useLocale();

  function update(patch: Partial<QrStyle>) {
    const next = { ...style, ...patch };
    if (patch.matchCornerColor || patch.dotColor) {
      if (next.matchCornerColor) {
        next.cornerColor = next.dotColor;
      }
    }
    onChange(next);
    saveQrStyle(next);
  }

  function dotLabel(value: string) {
    const key = DOT_TYPE_KEYS[value];
    return key ? t.style.dotTypes[key] : value;
  }

  function cornerLabel(value: string) {
    const key = CORNER_TYPE_KEYS[value];
    return key ? t.style.cornerTypes[key] : value;
  }

  function cornerDotLabel(value: string) {
    const key = CORNER_DOT_TYPE_KEYS[value];
    return key ? t.style.cornerDotTypes[key] : value;
  }

  function themeLabel(name: string) {
    const key = THEME_NAME_KEYS[name as keyof typeof THEME_NAME_KEYS];
    return key
      ? t.style.themeNames[key as keyof typeof t.style.themeNames]
      : name;
  }

  return (
    <Disclosure
      defaultExpanded={false}
      className="border-t border-separator/60 pt-5"
    >
      <Disclosure.Heading>
        <Disclosure.Trigger className="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-2 text-left outline-none transition-colors hover:bg-surface-secondary/60 focus-visible:ring-2 focus-visible:ring-accent/30">
          <div>
            <p className="text-sm font-semibold text-foreground">{t.style.title}</p>
            <p className="mt-0.5 text-xs text-muted">{t.style.subtitle}</p>
          </div>
          <Disclosure.Indicator className="h-4 w-4 shrink-0 text-muted transition-transform" />
        </Disclosure.Trigger>
      </Disclosure.Heading>

      <Disclosure.Content>
        <Disclosure.Body className="flex flex-col gap-5 pt-4">
          <div className="flex flex-col gap-3">
            <ColorControl
              label={t.style.foreground}
              value={style.dotColor}
              colorPickerLabel={format(t.style.colorPicker, {
                label: t.style.foreground,
              })}
              onChange={(dotColor) =>
                update({
                  dotColor,
                  cornerColor: style.matchCornerColor
                    ? dotColor
                    : style.cornerColor,
                })
              }
            />
            <ColorControl
              label={t.style.background}
              value={style.backgroundColor}
              colorPickerLabel={format(t.style.colorPicker, {
                label: t.style.background,
              })}
              onChange={(backgroundColor) => update({ backgroundColor })}
            />
            {!style.matchCornerColor && (
              <ColorControl
                label={t.style.corners}
                value={style.cornerColor}
                colorPickerLabel={format(t.style.colorPicker, {
                  label: t.style.corners,
                })}
                onChange={(cornerColor) => update({ cornerColor })}
              />
            )}
            <label className="flex items-center justify-between gap-3">
              <span className="text-sm text-muted">{t.style.matchCornerColor}</span>
              <Button
                size="sm"
                variant={style.matchCornerColor ? "primary" : "secondary"}
                onPress={() =>
                  update({
                    matchCornerColor: !style.matchCornerColor,
                    cornerColor: style.dotColor,
                  })
                }
              >
                {style.matchCornerColor ? t.style.on : t.style.off}
              </Button>
            </label>
          </div>

          <div>
            <Label className="mb-2 block text-sm text-muted">{t.style.themes}</Label>
            <div className="flex flex-wrap gap-2">
              {QR_THEME_PRESETS.map((preset) => (
                <Button
                  key={preset.name}
                  size="sm"
                  variant="secondary"
                  onPress={() => update(applyThemePreset(preset, style))}
                  className="gap-2"
                >
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-separator"
                    style={{ backgroundColor: preset.dotColor }}
                  />
                  {themeLabel(preset.name)}
                </Button>
              ))}
            </div>
          </div>

          <Separator className="opacity-60" />

          <div>
            <Label className="mb-2 block text-sm text-muted">{t.style.dotStyle}</Label>
            <div className="flex flex-wrap gap-2">
              {DOT_STYLE_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  size="sm"
                  variant={style.dotType === option.value ? "primary" : "secondary"}
                  onPress={() => update({ dotType: option.value })}
                >
                  {dotLabel(option.value)}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-2 block text-sm text-muted">{t.style.cornerShape}</Label>
            <div className="flex flex-wrap gap-2">
              {CORNER_STYLE_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  size="sm"
                  variant={
                    style.cornerSquareType === option.value ? "primary" : "secondary"
                  }
                  onPress={() => update({ cornerSquareType: option.value })}
                >
                  {cornerLabel(option.value)}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label className="mb-2 block text-sm text-muted">{t.style.cornerCenter}</Label>
            <div className="flex flex-wrap gap-2">
              {CORNER_DOT_OPTIONS.map((option) => (
                <Button
                  key={option.value}
                  size="sm"
                  variant={
                    style.cornerDotType === option.value ? "primary" : "secondary"
                  }
                  onPress={() => update({ cornerDotType: option.value })}
                >
                  {cornerDotLabel(option.value)}
                </Button>
              ))}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="self-start"
            onPress={() => {
              onChange(DEFAULT_QR_STYLE);
              saveQrStyle(DEFAULT_QR_STYLE);
            }}
          >
            {t.style.reset}
          </Button>
        </Disclosure.Body>
      </Disclosure.Content>
    </Disclosure>
  );
}
