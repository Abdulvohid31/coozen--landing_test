import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { LanguageSwitcher } from "@/components/ui-costom/LanguageSwitcher";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";

import { DownloadAppButton } from "./DownloadAppButton";
import { MobileMenu } from "./MobileMenu";
import { NAV_ITEMS, telHref } from "./nav-items";
import { NavLinks } from "./NavLinks";

export default function Navbar() {
  const t = useTranslations("nav");
  const items = NAV_ITEMS.map((item) => ({
    href: item.href,
    label: t(item.key),
  }));
  const phone = siteConfig.contactPhone
    ? {
        label: t("callCenter"),
        number: siteConfig.contactPhone,
        href: telHref(siteConfig.contactPhone),
      }
    : undefined;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background py-4">
      <Container className="flex items-center gap-4 xl:gap-6">
        <Link
          href="/"
          className="mr-auto rounded-md text-2xl font-semibold text-primary outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:mr-0"
        >
          {siteConfig.name}
        </Link>
        <nav aria-label={t("label")} className="mx-auto hidden lg:block">
          <NavLinks items={items} className="flex items-center gap-6" />
        </nav>
        <LanguageSwitcher />
        {phone && (
          <a
            href={phone.href}
            aria-label={`${phone.label}: ${phone.number}`}
            className="hidden items-center gap-2 rounded-md text-sm font-semibold text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 xl:inline-flex"
          >
            <Phone aria-hidden className="size-5 text-primary" />
            {phone.number}
          </a>
        )}
        <DownloadAppButton
          label={t("downloadApp")}
          location="header"
          className="hidden lg:inline-flex"
        />
        <MobileMenu
          items={items}
          navLabel={t("label")}
          title={t("menu")}
          openLabel={t("openMenu")}
          closeLabel={t("closeMenu")}
          downloadLabel={t("downloadApp")}
          phone={phone}
        />
      </Container>
    </header>
  );
}
