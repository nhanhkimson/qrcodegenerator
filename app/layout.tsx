import type { Metadata } from "next";
import { Geist_Mono, Kantumruy_Pro, Noto_Sans_Khmer, Work_Sans } from "next/font/google";
import { LOCALE_STORAGE_KEY } from "@/lib/i18n/types";
import { createSiteMetadata } from "@/lib/seo/metadata";
import { Providers } from "./providers";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-english",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const kantumruyPro = Kantumruy_Pro({
  variable: "--font-khmer",
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansKhmer = Noto_Sans_Khmer({
  variable: "--font-khmer-fallback",
  subsets: ["khmer"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createSiteMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-locale="en"
      className={`${workSans.variable} ${kantumruyPro.variable} ${notoSansKhmer.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(l==="km"||l==="en"){document.documentElement.lang=l;document.documentElement.dataset.locale=l;}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="relative flex min-h-full flex-col font-sans text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
