import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";

import FloatingTiles, {
  type FloatingTile,
} from "@/components/card/FloatingTiles";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui-costom/container";
import { IconTile } from "@/components/ui-costom/IconTile";
import { Reveal } from "@/components/ui-costom/Reveal";
import { TrackedLink } from "@/components/ui-costom/TrackedLink";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const AUDIENCES = [
  { id: "performers", icon: BriefcaseBusiness },
  { id: "clients", icon: Users },
] as const;

const TILES: readonly FloatingTile[] = [
  {
    icon: <GraduationCap />,
    tone: "accent",
    x: 0.5,
    y: 0.42,
    size: 0.4,
    tilt: -8,
  },
  { icon: <BookOpen />, tone: "light", x: 0.2, y: 0.7, size: 0.24, tilt: 10 },
  { icon: <Award />, tone: "light", x: 0.82, y: 0.24, size: 0.22, tilt: -12 },
  { icon: <Lightbulb />, tone: "accent", x: 0.8, y: 0.76, size: 0.18, tilt: 8 },
];

export default function EduSection() {
  const t = useTranslations("home.edu");

  return (
    <section id="edu" aria-labelledby="edu-title">
      <Container className="py-10 md:py-16">
        <Reveal className="relative isolate grid items-center gap-8 overflow-hidden rounded-xl bg-secondary p-6 md:p-12 lg:grid-cols-5">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
          />
          <div className="flex flex-col gap-8 lg:col-span-3">
            <h2
              id="edu-title"
              className="font-days-one text-2xl text-foreground md:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="max-w-3xl text-muted-foreground">
              {t("description")}
            </p>
            <ul className="grid gap-4 md:grid-cols-2">
              {AUDIENCES.map(({ id, icon: Icon }) => (
                <li
                  key={id}
                  data-icon-host
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
                >
                  <IconTile className="tile-accent flex size-10 items-center justify-center">
                    <Icon className="size-5" />
                  </IconTile>
                  <h3 className="text-lg font-semibold text-foreground">
                    {t(`${id}.title`)}
                  </h3>
                  <p className="text-muted-foreground">
                    {t(`${id}.description`)}
                  </p>
                </li>
              ))}
            </ul>
            {siteConfig.eduUrl ? (
              <div>
                <TrackedLink
                  href={siteConfig.eduUrl}
                  event={{ name: "edu_click", params: { location: "home" } }}
                  className={cn(buttonVariants(), "h-12 px-6")}
                >
                  {t("cta")}
                </TrackedLink>
              </div>
            ) : null}
          </div>
          <div className="relative hidden lg:col-span-2 lg:block">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-glow-primary"
            />
            <FloatingTiles tiles={TILES} className="aspect-square" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
