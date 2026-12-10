import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import AboutContentSection from "@/components/sections/AboutContentSection";
import AboutHeroSection from "@/components/sections/AboutHeroSection";
import AboutPartnersSection from "@/components/sections/AboutPartnersSection";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { isLocale, type LocaleParams } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "about.meta" });
  return {
    ...buildMetadata({
      locale,
      path: "/about",
      title: t("title"),
      description: t("description"),
    }),
    robots: { index: false },
  };
}

export default async function AboutPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <AboutHeroSection />
        <AboutContentSection />
        <AboutPartnersSection />
      </main>
      <Footer />
    </>
  );
}
