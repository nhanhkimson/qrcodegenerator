"use client";

import { useEffect, useMemo, useState } from "react";
import { generateQrClient } from "@/components/qr/generate-qr-client";
import type { QrStyle } from "@/components/qr/qr-style";
import { DEFAULT_QR_STYLE } from "@/components/qr/qr-style";

export function useClientQr(
  text: string,
  style: QrStyle = DEFAULT_QR_STYLE,
  fallback: string | null = null,
) {
  const trimmed = text.trim();
  const styleKey = useMemo(() => JSON.stringify(style), [style]);
  const [qrSrc, setQrSrc] = useState<string | null>(
    trimmed ? fallback : null,
  );

  useEffect(() => {
    if (!trimmed) {
      setQrSrc(null);
      return;
    }

    let cancelled = false;
    const parsedStyle = JSON.parse(styleKey) as QrStyle;

    void generateQrClient(trimmed, parsedStyle).then((url) => {
      if (!cancelled) setQrSrc(url);
    });

    return () => {
      cancelled = true;
    };
  }, [trimmed, styleKey]);

  return qrSrc;
}
