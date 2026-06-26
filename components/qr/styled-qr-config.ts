import type { RecursivePartial } from "@liquid-js/qr-code-styling";
import type { Options } from "@liquid-js/qr-code-styling";
import { QR_CENTER_LOGO } from "@/components/qr/qr-center-logo";
import {
  DEFAULT_QR_STYLE,
  type QrStyle,
} from "@/components/qr/qr-style";

export const QR_SIZE = 280;

export function buildStyledQrOptions(
  data: string,
  style: QrStyle = DEFAULT_QR_STYLE,
): RecursivePartial<Options> {
  const cornerColor = style.matchCornerColor
    ? style.dotColor
    : style.cornerColor;

  return {
    width: QR_SIZE,
    height: QR_SIZE,
    data,
    image: QR_CENTER_LOGO,
    imageOptions: {
      imageSize: 0.28,
      margin: 4,
      fill: {
        color: style.backgroundColor,
      },
    },
    dotsOptions: {
      type: style.dotType,
      color: style.dotColor,
    },
    cornersSquareOptions: {
      type: style.cornerSquareType,
      color: cornerColor,
    },
    cornersDotOptions: {
      type: style.cornerDotType,
      color: cornerColor,
    },
    backgroundOptions: {
      color: style.backgroundColor,
      margin: 0.5,
    },
    qrOptions: {
      errorCorrectionLevel: "H",
    },
  };
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
