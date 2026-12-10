import { Baby, ChefHat, LayoutGrid, SprayCan, Star } from "lucide-react";
import { useTranslations } from "next-intl";

import type { FloatingTile } from "@/components/card/FloatingTiles";
import PageHero from "@/components/card/PageHero";
import { Breadcrumbs } from "@/components/ui-costom/Breadcrumbs";
import Container from "@/components/ui-costom/container";

const TILES: readonly FloatingTile[] = [
  { icon: <SprayCan />, tone: "accent", x: 0.3, y: 0.32, size: 0.3, tilt: -10 },
  { icon: <ChefHat />, tone: "light", x: 0.7, y: 0.26, size: 0.24, tilt: 8 },
  {
    icon: <LayoutGrid />,
    tone: "accent",
    x: 0.55,
    y: 0.62,
    size: 0.34,
    tilt: 6,
  },
  { icon: <Baby />, tone: "light", x: 0.22, y: 0.74, size: 0.22, tilt: -6 },
  { icon: <Star />, tone: "light", x: 0.84, y: 0.7, size: 0.18, tilt: 12 },
];

export default function ServicesHeroSection() {
  const t = useTranslations("services.hero");
  const tBreadcrumbs = useTranslations("breadcrumbs");

  return (
    <section id="services-hero" aria-labelledby="services-hero-title">
      <Container className="py-6 md:py-12">
        <PageHero
          titleId="services-hero-title"
          title={t("title")}
          description={t("description")}
          breadcrumbs={
            <Breadcrumbs items={[{ label: tBreadcrumbs("services") }]} />
          }
          tiles={TILES}
        />
      </Container>
    </section>
  );
}
