import type { Metadata } from "next";
import { PageBackground } from "@/components/PageBackground";
import { HeroSection } from "@/components/HeroSection";
import { HomeFaq } from "@/components/seo/HomeFaq";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { QrWorkspace } from "@/components/qr/QrWorkspace";
import { generateQrDataUrl } from "@/components/qr/generate-qr";
import {
  createSharedQrMetadata,
} from "@/lib/seo/metadata";

type HomePageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  const trimmed = q.trim();

  if (trimmed) {
    return createSharedQrMetadata(trimmed);
  }

  return {};
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { q = "" } = await searchParams;
  const qrSrc = q ? await generateQrDataUrl(q) : null;

  return (
    <>
      <JsonLd />
      <div className="relative flex min-h-screen flex-col">
        <PageBackground />

        <SiteHeader />

        <main
          id="main-content"
          className="relative z-10 flex-1 px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="mx-auto w-full max-w-5xl">
            <HeroSection />
            <QrWorkspace initialValue={q} qrSrc={qrSrc} />
            <HomeFaq />
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
