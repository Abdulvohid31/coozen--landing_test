import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import OurPerformersSection from "@/components/sections/OurPerformersSection";
import ServiceCatalogSection from "@/components/sections/ServiceCatalogSection";
import ServicesHeroSection from "@/components/sections/ServicesHeroSection";
import WhyCoozinSection from "@/components/sections/WhyCoozinSection";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { isLocale, type LocaleParams } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "services.hero" });
  return buildMetadata({
    locale,
    path: "/services",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ServicesPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <ServicesHeroSection />
        <WhyCoozinSection />
        <ServiceCatalogSection />
        <OurPerformersSection />
      </main>
      <Footer />
    </>
  );
}
