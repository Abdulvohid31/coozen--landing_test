import {
  Apple,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Play,
  Send,
} from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { IconTile } from "@/components/ui-costom/IconTile";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";

import { NAV_ITEMS, telHref } from "./nav-items";

const LEGAL_LINKS = [
  { key: "terms", href: "/terms" },
  { key: "privacy", href: "/privacy" },
] as const;

const LINK_CLASS =
  "rounded-md text-sm font-medium text-foreground outline-none transition-colors hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50";

const STORE_CLASS =
  "inline-flex h-12 w-full items-center gap-3 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground outline-none transition-[border-color,box-shadow] hover:border-primary hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring/50";

const SOCIAL_CLASS =
  "rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const {
    contactPhone,
    contactEmail,
    contactAddress,
    telegramUrl,
    instagramUrl,
  } = siteConfig;
  const socials = [
    { key: "instagram", url: instagramUrl, icon: <Instagram /> },
    { key: "telegram", url: telegramUrl, icon: <Send /> },
  ] as const;
  const availableSocials = socials.filter((social) => social.url);
  const stores = [
    { key: "appStore", url: siteConfig.appStoreUrl, icon: <Apple /> },
    { key: "googlePlay", url: siteConfig.googlePlayUrl, icon: <Play /> },
  ] as const;
  const availableStores = stores.filter((store) => store.url);
  const hasContacts = Boolean(contactPhone || contactEmail || contactAddress);

  return (
    <footer className="relative isolate w-full overflow-hidden bg-muted py-12 md:py-16">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
      />
      <div
        aria-hidden="true"
        className="absolute -right-1/6 -bottom-1/2 -z-10 aspect-square w-1/2 bg-glow-primary"
      />
      <Container>
        <div className="grid gap-10 border-b border-border pb-10 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col gap-5">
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
            {availableSocials.length > 0 && (
              <ul className="flex gap-3">
                {availableSocials.map((social) => (
                  <li key={social.key}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(social.key)}
                      data-icon-host
                      className={SOCIAL_CLASS}
                    >
                      <IconTile
                        className="tile-light flex size-11 items-center justify-center"
                        iconClassName="*:size-5 text-primary"
                      >
                        {social.icon}
                      </IconTile>
                    </a>
                  </li>
                ))}
              </ul>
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
              <ul className="flex max-w-60 flex-col gap-3">
                {availableStores.map((store) => (
                  <li key={store.key}>
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-icon-host
                      className={STORE_CLASS}
                    >
                      <IconTile
                        className="tile-accent flex size-8 shrink-0 items-center justify-center"
                        iconClassName="*:size-4"
                      >
                        {store.icon}
                      </IconTile>
                      {t(store.key)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-10">
            {LEGAL_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={LINK_CLASS}>
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
