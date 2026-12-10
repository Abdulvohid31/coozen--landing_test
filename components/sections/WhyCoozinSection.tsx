import {
  BadgeCheck,
  ClipboardCheck,
  GraduationCap,
  Handshake,
  ShieldCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";

import FeatureCard from "@/components/card/FeatureCard";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Tilt } from "@/components/ui-costom/Tilt";

const WHY_COOZIN_ITEMS = [
  { key: "safety", icon: ShieldCheck },
  { key: "verification", icon: BadgeCheck },
  { key: "training", icon: GraduationCap },
  { key: "qualityControl", icon: ClipboardCheck },
  { key: "reliability", icon: Handshake },
] as const;

export default function WhyCoozinSection() {
  const t = useTranslations("services.why");

  return (
    <section id="why-coozin" aria-labelledby="why-coozin-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="why-coozin-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <Reveal
          as="ul"
          stagger
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {WHY_COOZIN_ITEMS.map(({ key, icon }) => (
            <li key={key}>
              <Tilt>
                <FeatureCard
                  icon={icon}
                  title={t(`items.${key}.title`)}
                  description={t(`items.${key}.description`)}
                />
              </Tilt>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
