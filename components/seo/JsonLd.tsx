import { getMessages } from "@/lib/i18n";
import { getSiteUrl, siteConfig } from "@/lib/site";

export function JsonLd() {
  const siteUrl = getSiteUrl();
  const faqItems = getMessages("en").faq.items;

  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    url: siteUrl,
    description:
      "Free online QR code generator to create, customize, and download QR codes from text or URLs.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: siteConfig.languages,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: siteConfig.author,
      url: siteConfig.authorUrl,
    },
    creator: {
      "@type": "Person",
      name: siteConfig.author,
      url: siteConfig.authorUrl,
    },
    featureList: [
      "Instant QR preview",
      "PNG download",
      "Custom colors and styles",
      "Shareable links",
      "English and Khmer support",
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    inLanguage: siteConfig.languages,
    description:
      "Free QR code generator — create, customize, and download QR codes instantly.",
    publisher: {
      "@type": "Person",
      name: siteConfig.author,
      url: siteConfig.authorUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
