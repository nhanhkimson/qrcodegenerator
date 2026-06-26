import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

const defaultTitle =
  "Free QR Code Generator — Create & Download QR Codes Instantly";
const defaultDescription =
  "Free online QR code generator. Create custom QR codes from text, URLs, and links. Download PNG, customize colors and styles. English & Khmer. No signup.";

export function createSiteMetadata(overrides?: Metadata): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: defaultDescription,
    keywords: [...siteConfig.keywords],
    authors: [{ name: siteConfig.author, url: siteConfig.authorUrl }],
    creator: siteConfig.author,
    publisher: siteConfig.author,
    applicationName: siteConfig.name,
    category: "technology",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: siteUrl,
      languages: {
        en: siteUrl,
        km: siteUrl,
        "x-default": siteUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      alternateLocale: ["km_KH"],
      url: siteUrl,
      siteName: siteConfig.name,
      title: defaultTitle,
      description: defaultDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: defaultDescription,
      creator: siteConfig.twitterHandle,
    },
    ...overrides,
  };
}

export function createSharedQrMetadata(content: string): Metadata {
  const preview =
    content.length > 50 ? `${content.slice(0, 50).trim()}…` : content;

  return {
    title: `QR Code — ${preview}`,
    description: `View and download a QR code for: ${content.slice(0, 160)}`,
    robots: {
      index: false,
      follow: true,
    },
    openGraph: {
      title: `QR Code — ${preview}`,
      description: `Scannable QR code generated for shared content.`,
    },
  };
}
