import { useTranslations } from "next-intl";

import PartnersList from "@/components/card/PartnersList";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { PARTNERS } from "@/lib/content/partners";

export default function PartnersSection() {
  const t = useTranslations("home.partners");

  if (PARTNERS.length === 0) return null;

  return (
    <section id="partners" aria-labelledby="partners-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="partners-title"
          className="font-days-one text-2xl text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <Reveal>
          <PartnersList partners={PARTNERS} />
        </Reveal>
      </Container>
    </section>
  );
}
