import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import Footer from "@/components/shared/footer";
import Navbar from "@/components/shared/navbar";
import Container from "@/components/ui-costom/container";
import type { LocaleParams } from "@/i18n/routing";
import { detectMobilePlatform } from "@/lib/detect-platform";
import { siteConfig } from "@/lib/site-config";

const STORES = [
  {
    label: "App Store",
    href: siteConfig.appStoreUrl,
    badge: "/apple.svg",
    width: 151,
  },
  {
    label: "Google Play",
    href: siteConfig.googlePlayUrl,
    badge: "/platstore.svg",
    width: 155,
  },
] as const;

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "download" });
  return { title: t("title"), robots: { index: false } };
}

export default async function DownloadPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  const platform = detectMobilePlatform((await headers()).get("user-agent"));
  const storeUrl =
    platform === "ios"
      ? siteConfig.appStoreUrl
      : platform === "android"
        ? siteConfig.googlePlayUrl
        : undefined;
  if (storeUrl) redirect(storeUrl);

  const t = await getTranslations("download");
  const stores = STORES.filter((store) => store.href);

  return (
    <>
      <Navbar />
      <main>
        <Container className="flex flex-col items-center gap-4 py-24 text-center">
          <h1 className="text-3xl font-semibold text-foreground">
            {t("title")}
          </h1>
          <p className="max-w-md text-muted-foreground">{t("description")}</p>
          {stores.length > 0 && (
            <ul className="mt-4 flex flex-wrap justify-center gap-4">
              {stores.map((store) => (
                <li key={store.label}>
                  <a href={store.href} rel="noopener noreferrer">
                    <Image
                      src={store.badge}
                      alt={store.label}
                      width={store.width}
                      height={52}
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
