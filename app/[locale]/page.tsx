import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import AboutTeaserSection from "@/components/sections/AboutTeaserSection";
import DirectionsSection from "@/components/sections/DirectionsSection";
import EduSection from "@/components/sections/EduSection";
import FeedbackSection from "@/components/sections/FeedbackSection";
import HeroSection from "@/components/sections/HeroSection";
import PartnersSection from "@/components/sections/PartnersSection";
import PopularServicesSection from "@/components/sections/PopularServicesSection";
import StatsSection from "@/components/sections/StatsSection";
import VideosSection from "@/components/sections/VideosSection";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { isLocale, type LocaleParams } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "home.meta" });
  return buildMetadata({ locale, path: "/", description: t("description") });
}

export default async function HomePage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <DirectionsSection />
        <PopularServicesSection />
        <StatsSection />
        <VideosSection />
        <EduSection />
        <AboutTeaserSection />
        <PartnersSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
