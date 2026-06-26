export const siteConfig = {
  name: "QR Generator",
  shortName: "QR Gen",
  author: "Nhanh Kimson",
  authorUrl: "https://nhanhkimson.vercel.app",
  twitterHandle: "@nhanhkimson",
  locale: "en_US",
  languages: ["en", "km"] as const,
  keywords: [
    "QR code generator",
    "free QR code",
    "QR code maker",
    "create QR code",
    "URL to QR code",
    "QR code download",
    "custom QR code",
    "online QR generator",
    "QR code creator",
    "generate QR code",
    "QR generator Khmer",
    "កម្មវិធីបង្កើត QR",
    "បង្កើត QR code",
  ],
} as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  const vercel = process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
