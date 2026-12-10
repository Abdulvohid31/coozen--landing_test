import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import LegalDocumentSection from "@/components/sections/LegalDocumentSection";
import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import { isLocale, type LocaleParams } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "privacy.meta" });
  return {
    ...buildMetadata({ locale, path: "/privacy", title: t("title") }),
    robots: { index: false },
  };
}

export default async function PrivacyPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <LegalDocumentSection namespace="privacy" />
      </main>
      <Footer />
    </>
  );
}
