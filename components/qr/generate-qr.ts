import { QRCodeStyling } from "@liquid-js/qr-code-styling";
import {
  buildStyledQrOptions,
  svgToDataUrl,
} from "@/components/qr/styled-qr-config";

export async function generateQrDataUrl(text: string): Promise<string | null> {
  const value = text.trim();
  if (!value) return null;

  const qr = new QRCodeStyling(buildStyledQrOptions(value));
  const svg = await qr.serialize();
  if (!svg) return null;

  return svgToDataUrl(svg);
}
