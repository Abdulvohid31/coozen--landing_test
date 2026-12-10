import {
  BadgeCheck,
  CalendarClock,
  GraduationCap,
  Headset,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";

import type { FloatingTile } from "@/components/card/FloatingTiles";
import PageHero from "@/components/card/PageHero";
import { buttonVariants } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/ui-costom/Breadcrumbs";
import Container from "@/components/ui-costom/container";
import { cn } from "@/lib/utils";

const TILES: readonly FloatingTile[] = [
  {
    icon: <BadgeCheck />,
    tone: "accent",
    x: 0.32,
    y: 0.3,
    size: 0.32,
    tilt: -8,
  },
  { icon: <Wallet />, tone: "light", x: 0.72, y: 0.28, size: 0.24, tilt: 10 },
  {
    icon: <GraduationCap />,
    tone: "accent",
    x: 0.6,
    y: 0.66,
    size: 0.3,
    tilt: 6,
  },
  {
    icon: <CalendarClock />,
    tone: "light",
    x: 0.22,
    y: 0.72,
    size: 0.22,
    tilt: -10,
  },
  { icon: <Headset />, tone: "light", x: 0.86, y: 0.66, size: 0.18, tilt: 12 },
];

export default function PerformerHeroSection() {
  const t = useTranslations("becomePerformer");

  return (
    <section id="performer-hero" aria-labelledby="performer-hero-title">
      <Container className="py-6 md:py-12">
        <PageHero
          titleId="performer-hero-title"
          title={t("hero.title")}
          description={t("hero.description")}
          breadcrumbs={<Breadcrumbs items={[{ label: t("breadcrumb") }]} />}
          action={
            <a
              href="#apply"
              className={cn(buttonVariants(), "h-12 px-6 text-base")}
            >
              {t("hero.cta")}
            </a>
          }
          tiles={TILES}
        />
      </Container>
    </section>
  );
}
