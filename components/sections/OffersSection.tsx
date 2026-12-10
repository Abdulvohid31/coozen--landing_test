import {
  CalendarClock,
  GraduationCap,
  Headset,
  UserSearch,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";

import FeatureCard from "@/components/card/FeatureCard";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Tilt } from "@/components/ui-costom/Tilt";

const OFFER_ITEMS = [
  { key: "clients", icon: UserSearch },
  { key: "income", icon: Wallet },
  { key: "training", icon: GraduationCap },
  { key: "support", icon: Headset },
  { key: "schedule", icon: CalendarClock },
] as const;

export default function OffersSection() {
  const t = useTranslations("becomePerformer.offers");

  return (
    <section id="offers" aria-labelledby="offers-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="offers-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <Reveal
          as="ul"
          stagger
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {OFFER_ITEMS.map(({ key, icon }) => (
            <li key={key}>
              <Tilt>
                <FeatureCard icon={icon} title={t(`items.${key}`)} />
              </Tilt>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
