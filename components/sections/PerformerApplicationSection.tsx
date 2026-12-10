import { useTranslations } from "next-intl";

import { submitPerformerApplication } from "@/app/[locale]/become-a-performer/actions";
import PerformerApplicationForm from "@/components/card/PerformerApplicationForm";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";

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
        <Reveal className="w-full max-w-2xl rounded-xl border border-border bg-card p-6 md:p-8">
          <PerformerApplicationForm action={submitPerformerApplication} />
        </Reveal>
      </Container>
    </section>
  );
}
