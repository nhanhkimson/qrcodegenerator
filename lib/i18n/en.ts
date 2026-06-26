import type { Messages } from "@/lib/i18n/types";

export const en: Messages = {
  meta: {
    title: "Free QR Code Generator — Create & Download Instantly",
    description:
      "Free online QR code generator. Create custom QR codes from text, URLs, and links. Download PNG, customize colors and styles. English & Khmer. No signup.",
  },
  header: {
    title: "QR Generator",
  },
  hero: {
    badge: "Free & instant",
    title: "QR Generator",
    description:
      "Turn any text or URL into a scannable QR code. Share the link to let others open the same code instantly.",
    steps: ["Enter text or URL", "Scan the code", "Download or share"],
  },
  form: {
    content: "Content",
    placeholder: "https://example.com or any text...",
    description: "Preview updates instantly as you type",
    characters: " characters",
    clear: "Clear",
    presets: {
      url: "URL",
      github: "GitHub",
      hello: "Hello",
    },
  },
  workspace: {
    preview: "Preview",
    ready: "Ready to scan",
    empty: "Enter content to generate",
  },
  preview: {
    steps: [
      "Enter text or a URL",
      "Scan the generated code",
      "Download or share the link",
    ],
    encodedContent: "Encoded content",
    chars: "chars",
    download: "Download PNG",
    copyText: "Copy text",
    copyLink: "Copy link",
    qrAlt: "QR code for {content}",
    toast: {
      downloaded: "QR code downloaded",
      linkCopied: "Share link copied",
      contentCopied: "Content copied",
    },
  },
  style: {
    title: "Customize QR",
    subtitle: "Colors, themes, and dot styles",
    foreground: "Foreground",
    background: "Background",
    corners: "Corners",
    matchCornerColor: "Match corner color",
    on: "On",
    off: "Off",
    themes: "Themes",
    dotStyle: "Dot style",
    cornerShape: "Corner shape",
    cornerCenter: "Corner center",
    reset: "Reset to default",
    colorPicker: "{label} color picker",
    themeNames: {
      classic: "Classic",
      ocean: "Ocean",
      violet: "Violet",
      forest: "Forest",
      rose: "Rose",
      midnight: "Midnight",
    },
    dotTypes: {
      soft: "Soft",
      rounded: "Rounded",
      dot: "Dots",
      extraRounded: "Extra round",
      square: "Square",
      classyRounded: "Classy",
    },
    cornerTypes: {
      extraRounded: "Round",
      dot: "Dot",
      square: "Square",
      classy: "Classy",
    },
    cornerDotTypes: {
      dot: "Dot",
      square: "Square",
      extraRounded: "Round",
    },
  },
  footer: {
    madeBy: "Made by",
    authorName: "Nhanh Kimson",
    authorUrl: "https://nhanhkimson.vercel.app",
  },
  theme: {
    label: "Theme",
    light: "Light mode",
    dark: "Dark mode",
    system: "System theme",
  },
  language: {
    label: "Language",
    en: "English",
    km: "Khmer",
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Quick answers about our free QR code generator.",
    items: [
      {
        question: "Is this QR code generator free?",
        answer:
          "Yes. QR Generator is completely free with no signup, no watermarks, and unlimited QR code creation.",
      },
      {
        question: "What can I encode in a QR code?",
        answer:
          "You can encode any text, website URLs, links, contact details, or messages. The preview updates instantly as you type.",
      },
      {
        question: "Can I download my QR code?",
        answer:
          "Yes. Download your QR code as a high-quality PNG file with one click, ready to print or share.",
      },
      {
        question: "Does it support Khmer language?",
        answer:
          "Yes. The app supports English and Khmer (ខ្មែរ), including Kantumruy Pro typography for Khmer text.",
      },
    ],
  },
  a11y: {
    skipToMain: "Skip to main content",
  },
};
