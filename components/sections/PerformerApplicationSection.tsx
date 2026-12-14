import {
  BadgeCheck,
  Briefcase,
  CalendarClock,
  GraduationCap,
  UserPlus,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { submitPerformerApplication } from "@/app/[locale]/become-a-performer/actions";
import type { FloatingTile } from "@/components/card/FloatingTiles";
import FormVisual from "@/components/card/FormVisual";
import PerformerApplicationForm from "@/components/card/PerformerApplicationForm";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";

const TILES: readonly FloatingTile[] = [
  { icon: <UserPlus />, tone: "accent", x: 0.5, y: 0.46, size: 0.4, tilt: -6 },
  { icon: <BadgeCheck />, tone: "light", x: 0.8, y: 0.2, size: 0.22, tilt: 10 },
  {
    icon: <Briefcase />,
    tone: "accent",
    x: 0.2,
    y: 0.78,
    size: 0.24,
    tilt: -10,
  },
  {
    icon: <GraduationCap />,
    tone: "light",
    x: 0.8,
    y: 0.78,
    size: 0.2,
    tilt: 8,
  },
  {
    icon: <CalendarClock />,
    tone: "light",
    x: 0.2,
    y: 0.22,
    size: 0.18,
    tilt: -8,
  },
];

export default function PerformerApplicationSection() {
  const t = useTranslations("becomePerformer.apply");

  return (
    <section id="apply" aria-labelledby="apply-title" className="scroll-mt-20">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="apply-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <div className="grid items-center gap-6 md:grid-cols-5 md:gap-8">
          <FormVisual tiles={TILES} />
          <Reveal className="w-full rounded-xl border border-border bg-card p-6 md:col-span-3 md:p-8">
            <PerformerApplicationForm action={submitPerformerApplication} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
