"use client";

import { Button, toast } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedWords } from "@/components/motion/AnimatedText";
import { DEFAULT_QR_STYLE, type QrStyle } from "@/components/qr/qr-style";
import { useLocale } from "@/contexts/LocaleContext";
import { useClientQr } from "@/hooks/useClientQr";

type QrPreviewProps = {
  text: string;
  style?: QrStyle;
  serverQrSrc?: string | null;
};

export function QrPreview({
  text,
  style = DEFAULT_QR_STYLE,
  serverQrSrc = null,
}: QrPreviewProps) {
  const { t, format } = useLocale();
  const trimmed = text.trim();
  const qrSrc = useClientQr(text, style, serverQrSrc);
  const reduceMotion = useReducedMotion();

  if (!trimmed) {
    return (
      <div className="flex flex-col items-center gap-5 py-4 text-center">
        <div className="flex h-52 w-52 items-center justify-center rounded-2xl border-2 border-dashed border-separator bg-surface-secondary">
          <svg
            aria-hidden
            className="h-16 w-16 text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 7h6V3H3v4zm0 14h6v-4H3v4zm12 0h6v-4h-6v4zm0-14v4h6V3h-6zM9 9h6v6H9V9z"
            />
          </svg>
        </div>
        <ol className="space-y-2 text-left text-sm text-muted">
          {t.preview.steps.map((step, i) => (
            <li key={step} className="flex items-start gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                {i + 1}
              </span>
              <AnimatedWords text={step} delay={0} />
            </li>
          ))}
        </ol>
      </div>
    );
  }

  function download() {
    if (!qrSrc) return;
    const link = document.createElement("a");
    link.href = qrSrc;
    link.download = "qr-code.png";
    link.click();
    toast.success(t.preview.toast.downloaded);
  }

  async function copyLink() {
    const url = `${window.location.origin}/?q=${encodeURIComponent(trimmed)}`;
    await navigator.clipboard.writeText(url);
    toast.success(t.preview.toast.linkCopied);
  }

  async function copyText() {
    await navigator.clipboard.writeText(trimmed);
    toast.success(t.preview.toast.contentCopied);
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <motion.div
        key={qrSrc ?? "loading"}
        className="rounded-2xl p-3 ring-1 ring-separator bg-surface"
        style={{ backgroundColor: style.backgroundColor }}
        initial={reduceMotion ? false : { opacity: 0.85, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
      >
        {qrSrc ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={qrSrc}
            alt={format(t.preview.qrAlt, { content: trimmed })}
            width={280}
            height={280}
            className="rounded-xl"
          />
        ) : (
          <div
            className="animate-pulse rounded-xl bg-default/20"
            style={{ width: 280, height: 280 }}
          />
        )}
      </motion.div>

      <div className="w-full max-w-[300px] rounded-xl border border-separator bg-surface-secondary px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
            {t.preview.encodedContent}
          </p>
          <span className="text-[10px] tabular-nums text-muted">
            {trimmed.length} {t.preview.chars}
          </span>
        </div>
        <p className="mt-1.5 max-h-24 overflow-y-auto break-all font-mono text-xs leading-relaxed text-foreground">
          {trimmed}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="primary" isDisabled={!qrSrc} onPress={download}>
          {t.preview.download}
        </Button>
        <Button variant="outline" onPress={copyText}>
          {t.preview.copyText}
        </Button>
        <Button variant="secondary" onPress={copyLink}>
          {t.preview.copyLink}
        </Button>
      </div>
    </div>
  );
}
