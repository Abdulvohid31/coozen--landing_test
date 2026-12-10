import { HandHeart, House, MapPin, ShieldCheck, Users } from "lucide-react";
import { useTranslations } from "next-intl";

import type { FloatingTile } from "@/components/card/FloatingTiles";
import PageHero from "@/components/card/PageHero";
import { Breadcrumbs } from "@/components/ui-costom/Breadcrumbs";
import Container from "@/components/ui-costom/container";

const TILES: readonly FloatingTile[] = [
  {
    icon: <HandHeart />,
    tone: "accent",
    x: 0.34,
    y: 0.32,
    size: 0.32,
    tilt: -8,
  },
  { icon: <Users />, tone: "light", x: 0.72, y: 0.26, size: 0.24, tilt: 9 },
  { icon: <House />, tone: "accent", x: 0.6, y: 0.66, size: 0.3, tilt: 5 },
  {
    icon: <ShieldCheck />,
    tone: "light",
    x: 0.22,
    y: 0.72,
    size: 0.22,
    tilt: -10,
  },
  { icon: <MapPin />, tone: "light", x: 0.86, y: 0.68, size: 0.18, tilt: 12 },
];

export default function AboutHeroSection() {
  const t = useTranslations("about");

  return (
    <section id="about-hero" aria-labelledby="about-hero-title">
      <Container className="py-6 md:py-12">
        <PageHero
          titleId="about-hero-title"
          title={t("title")}
          breadcrumbs={<Breadcrumbs items={[{ label: t("title") }]} />}
          tiles={TILES}
        />
      </Container>
    </section>
  );
}
