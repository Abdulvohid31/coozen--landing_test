import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import OffersSection from "@/components/sections/OffersSection";
import OnboardingStepsSection from "@/components/sections/OnboardingStepsSection";
import PerformerApplicationSection from "@/components/sections/PerformerApplicationSection";
import PerformerHeroSection from "@/components/sections/PerformerHeroSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { isLocale, type LocaleParams } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({
    locale,
    namespace: "becomePerformer.meta",
  });
  return buildMetadata({
    locale,
    path: "/become-a-performer",
    title: t("title"),
    description: t("description"),
  });
}

export default async function BecomeAPerformerPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PerformerHeroSection />
        <OffersSection />
        <OnboardingStepsSection />
        <TestimonialsSection />
        <PerformerApplicationSection />
      </main>
      <Footer />
    </>
  );
}
