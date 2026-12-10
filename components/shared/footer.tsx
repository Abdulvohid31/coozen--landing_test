import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";

import { NAV_ITEMS, telHref } from "./nav-items";

const LEGAL_LINKS = [
  { key: "terms", href: "/terms" },
  { key: "privacy", href: "/privacy" },
] as const;

const LINK_CLASS =
  "rounded-md text-sm font-medium text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const { contactPhone, contactEmail, contactAddress, telegramUrl } =
    siteConfig;
  const stores = [
    { key: "appStore", url: siteConfig.appStoreUrl },
    { key: "googlePlay", url: siteConfig.googlePlayUrl },
  ] as const;
  const availableStores = stores.filter((store) => store.url);
  const hasContacts = Boolean(contactPhone || contactEmail || contactAddress);

  return (
    <footer className="w-full bg-muted py-12">
      <Container>
        <div className="flex flex-col gap-10 border-b border-border pb-10 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="w-fit rounded-md text-4xl font-semibold text-primary outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {siteConfig.name}
            </Link>
            {hasContacts && (
              <ul className="flex flex-col gap-3">
                {contactEmail && (
                  <li className="flex items-center gap-2">
                    <Mail aria-hidden className="size-5 text-primary" />
                    <span className="sr-only">{t("email")}</span>
                    <a href={`mailto:${contactEmail}`} className={LINK_CLASS}>
                      {contactEmail}
                    </a>
                  </li>
                )}
                {contactPhone && (
                  <li className="flex items-center gap-2">
                    <Phone aria-hidden className="size-5 text-primary" />
                    <span className="sr-only">{t("phone")}</span>
                    <a href={telHref(contactPhone)} className={LINK_CLASS}>
                      {contactPhone}
                    </a>
                  </li>
                )}
                {contactAddress && (
                  <li className="flex items-center gap-2 text-sm font-medium">
                    <MapPin aria-hidden className="size-5 text-primary" />
                    <span className="sr-only">{t("address")}</span>
                    {contactAddress}
                  </li>
                )}
              </ul>
            )}
            {telegramUrl && (
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("telegram")}
                className="inline-flex size-10 items-center justify-center rounded-md text-primary outline-none transition-colors hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Send aria-hidden className="size-5" />
              </a>
            )}
          </div>

          <nav aria-labelledby="footer-navigation-title">
            <h2
              id="footer-navigation-title"
              className="mb-4 text-lg font-bold text-foreground"
            >
              {t("navigation")}
            </h2>
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK_CLASS}>
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {availableStores.length > 0 && (
            <div>
              <h2 className="mb-4 text-lg font-bold text-foreground">
                {t("downloadApp")}
              </h2>
              <ul className="flex flex-col gap-3">
                {availableStores.map((store) => (
                  <li key={store.key}>
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={LINK_CLASS}
                    >
                      {t(store.key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <ul className="flex flex-col gap-3 pt-8 sm:flex-row sm:justify-end sm:gap-10">
          {LEGAL_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={LINK_CLASS}>
                {t(item.key)}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
