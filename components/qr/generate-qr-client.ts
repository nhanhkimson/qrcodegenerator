import { browserUtils, QRCodeStyling } from "@liquid-js/qr-code-styling";
import type { QrStyle } from "@/components/qr/qr-style";
import { DEFAULT_QR_STYLE } from "@/components/qr/qr-style";
import {
  buildStyledQrOptions,
  QR_SIZE,
  svgToDataUrl,
} from "@/components/qr/styled-qr-config";

export async function generateQrClient(
  text: string,
  style: QrStyle = DEFAULT_QR_STYLE,
): Promise<string | null> {
  const value = text.trim();
  if (!value) return null;

  const qr = new QRCodeStyling(buildStyledQrOptions(value, style));

  if (browserUtils) {
    const result = browserUtils.drawToCanvas(qr, {
      width: QR_SIZE,
      height: QR_SIZE,
      margin: 12,
    });

    if (result?.canvas) {
      await result.canvasDrawingPromise;
      return result.canvas.toDataURL("image/png");
    }
  }

  const svg = await qr.serialize();
  return svg ? svgToDataUrl(svg) : null;
}
