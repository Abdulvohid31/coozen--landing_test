import { useTranslations } from "next-intl";

import { submitFeedback } from "@/app/[locale]/actions";
import FeedbackForm from "@/components/card/FeedbackForm";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";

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
        <Reveal className="w-full max-w-2xl rounded-xl border border-border bg-card p-6 md:p-8">
          <FeedbackForm action={submitFeedback} />
        </Reveal>
      </Container>
    </section>
  );
}
