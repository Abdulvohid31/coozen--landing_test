import { useTranslations } from "next-intl";

import ProgressSteps from "@/components/card/ProgressSteps";
import Container from "@/components/ui-costom/container";

const ONBOARDING_STEPS = [
  "application",
  "verification",
  "training",
  "start",
] as const;

export default function OnboardingStepsSection() {
  const t = useTranslations("becomePerformer.steps");

  return (
    <section id="onboarding" aria-labelledby="onboarding-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="onboarding-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <ProgressSteps
          steps={ONBOARDING_STEPS.map((key) => t(`items.${key}`))}
        />
      </Container>
    </section>
  );
}
