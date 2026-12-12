import {
  Award,
  Clock,
  Flag,
  GraduationCap,
  Handshake,
  Heart,
  type LucideIcon,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";

import FloatingTiles, {
  type FloatingTile,
} from "@/components/card/FloatingTiles";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { toStringList } from "@/lib/message-lists";
import { cn } from "@/lib/utils";

const ABOUT_BLOCKS = ["history", "mission", "achievements", "impact"] as const;

// Three icons per block for the decorative panel beside its text.
const BLOCK_ICONS: Record<
  (typeof ABOUT_BLOCKS)[number],
  readonly [LucideIcon, LucideIcon, LucideIcon]
> = {
  history: [Clock, Sparkles, Flag],
  mission: [Target, Heart, Flag],
  achievements: [Award, Sparkles, Handshake],
  impact: [Users, GraduationCap, Handshake],
};

function blockTiles(key: (typeof ABOUT_BLOCKS)[number]): FloatingTile[] {
  const [Main, Second, Third] = BLOCK_ICONS[key];
  return [
    { icon: <Main />, tone: "accent", x: 0.5, y: 0.46, size: 0.42, tilt: -6 },
    { icon: <Second />, tone: "light", x: 0.8, y: 0.2, size: 0.22, tilt: 10 },
    { icon: <Third />, tone: "accent", x: 0.2, y: 0.76, size: 0.24, tilt: -10 },
    {
      icon: <Sparkles />,
      tone: "light",
      x: 0.82,
      y: 0.78,
      size: 0.18,
      tilt: 8,
    },
  ];
}

export default function AboutContentSection() {
  const t = useTranslations("about");

  const blocks = ABOUT_BLOCKS.map((key) => ({
    key,
    title: t(`${key}.title`),
    paragraphs: toStringList(t.raw(`${key}.paragraphs`)),
  }));
  const confirmed = toStringList(t.raw("geography.confirmed"));
  const planned = toStringList(t.raw("geography.planned"));
  const visible = blocks.filter((block) => block.paragraphs.length > 0);

  if (visible.length === 0 && confirmed.length === 0 && planned.length === 0) {
    return null;
  }

  return (
    <section id="about-content" aria-label={t("title")}>
      <Container className="flex flex-col gap-10 py-10 md:gap-16 md:py-16">
        {visible.map(({ key, title, paragraphs }, index) => (
          <div
            key={key}
            className="grid items-center gap-6 md:grid-cols-2 md:gap-12"
          >
            <div
              className={cn(
                "relative isolate overflow-hidden rounded-xl bg-secondary",
                index % 2 === 1 && "md:order-last",
              )}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-glow-primary"
              />
              <FloatingTiles
                tiles={blockTiles(key)}
                className="aspect-video md:aspect-square"
              />
            </div>
            <Reveal>
              <article
                id={key}
                aria-labelledby={`${key}-title`}
                className="flex flex-col gap-4"
              >
                <h2
                  id={`${key}-title`}
                  className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
                >
                  {title}
                </h2>
                {paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-3xl text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            </Reveal>
          </div>
        ))}
        {confirmed.length > 0 || planned.length > 0 ? (
          <article
            id="geography"
            aria-labelledby="geography-title"
            className="flex flex-col gap-6"
          >
            <h2
              id="geography-title"
              className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
            >
              {t("geography.title")}
            </h2>
            {confirmed.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {t("geography.confirmedTitle")}
                </h3>
                {confirmed.map((item) => (
                  <p key={item} className="max-w-3xl text-muted-foreground">
                    {item}
                  </p>
                ))}
              </div>
            ) : null}
            {planned.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {t("geography.plannedTitle")}
                </h3>
                {planned.map((item) => (
                  <p key={item} className="max-w-3xl text-muted-foreground">
                    {item}
                  </p>
                ))}
              </div>
            ) : null}
          </article>
        ) : null}
      </Container>
    </section>
  );
}
