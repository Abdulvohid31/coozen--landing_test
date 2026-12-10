import Image from "next/image";
import { useTranslations } from "next-intl";

import HeroPhone from "@/components/card/HeroPhone";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui-costom/container";
import { TrackedLink } from "@/components/ui-costom/TrackedLink";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const STORES = [
  {
    store: "ios",
    label: "App Store",
    href: siteConfig.appStoreUrl,
    badge: "/apple.svg",
    width: 151,
  },
  {
    store: "android",
    label: "Google Play",
    href: siteConfig.googlePlayUrl,
    badge: "/platstore.svg",
    width: 155,
  },
] as const;

export default function HeroSection() {
  const t = useTranslations("home.hero");
  const stores = STORES.flatMap(({ href, ...store }) =>
    href ? [{ ...store, href }] : [],
  );

  return (
    <section id="hero" aria-labelledby="hero-title">
      <Container className="py-6 md:py-12">
        <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-xl bg-secondary p-6 md:grid-cols-2 md:p-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
          />
          <div className="flex flex-col items-start gap-6 rise-in-sequence">
            <h1
              id="hero-title"
              className="font-days-one text-3xl text-foreground md:text-5xl"
            >
              {t("title")}
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              {t("description")}
            </p>
            <TrackedLink
              href="/download"
              event={{
                name: "cta_click",
                params: { cta: "download", location: "hero" },
              }}
              className={cn(buttonVariants(), "h-12 px-6")}
            >
              {t("cta")}
            </TrackedLink>
            {stores.length > 0 ? (
              <ul className="flex flex-wrap gap-4">
                {stores.map((store) => (
                  <li key={store.store}>
                    <TrackedLink
                      href={store.href}
                      event={{
                        name: "store_click",
                        params: { store: store.store, location: "hero" },
                      }}
                    >
                      <Image
                        src={store.badge}
                        alt={store.label}
                        width={store.width}
                        height={52}
                      />
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <HeroPhone />
        </div>
      </Container>
    </section>
  );
}
