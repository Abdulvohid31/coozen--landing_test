import { Heart, Mail, MessageCircle, Send, Smile } from "lucide-react";
import { useTranslations } from "next-intl";

import { submitFeedback } from "@/app/[locale]/actions";
import FeedbackForm from "@/components/card/FeedbackForm";
import FloatingTiles, {
  type FloatingTile,
} from "@/components/card/FloatingTiles";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";

const TILES: readonly FloatingTile[] = [
  { icon: <Mail />, tone: "accent", x: 0.5, y: 0.45, size: 0.4, tilt: -6 },
  { icon: <Send />, tone: "light", x: 0.8, y: 0.2, size: 0.22, tilt: 12 },
  {
    icon: <MessageCircle />,
    tone: "accent",
    x: 0.2,
    y: 0.78,
    size: 0.24,
    tilt: -10,
  },
  { icon: <Heart />, tone: "light", x: 0.78, y: 0.78, size: 0.2, tilt: 8 },
  { icon: <Smile />, tone: "light", x: 0.2, y: 0.22, size: 0.18, tilt: -8 },
];

export default function FeedbackSection() {
  const t = useTranslations("home.feedback");

  return (
    <section id="feedback" aria-labelledby="feedback-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="feedback-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <div className="grid items-center gap-6 md:grid-cols-5 md:gap-8">
          <div className="relative isolate overflow-hidden rounded-xl bg-secondary md:col-span-2">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-glow-primary"
            />
            <FloatingTiles
              tiles={TILES}
              className="aspect-video md:aspect-square"
            />
          </div>
          <Reveal className="w-full rounded-xl border border-border bg-card p-6 md:col-span-3 md:p-8">
            <FeedbackForm action={submitFeedback} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
