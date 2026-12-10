import { useTranslations } from "next-intl";

import { Breadcrumbs } from "@/components/ui-costom/Breadcrumbs";
import Container from "@/components/ui-costom/container";
import { toLegalSections } from "@/lib/message-lists";

type LegalDocumentSectionProps = {
  namespace: "privacy" | "terms";
};

export default function LegalDocumentSection({
  namespace,
}: LegalDocumentSectionProps) {
  const t = useTranslations(namespace);
  const sections = toLegalSections(t.raw("sections"));

  return (
    <section
      id={`${namespace}-document`}
      aria-labelledby={`${namespace}-title`}
    >
      <Container className="flex flex-col gap-8 pt-8 pb-10 md:pt-12 md:pb-16">
        <Breadcrumbs items={[{ label: t("title") }]} />
        <h1
          id={`${namespace}-title`}
          className="font-days-one text-3xl font-bold text-foreground md:text-5xl"
        >
          {t("title")}
        </h1>
        {sections.map(({ heading, paragraphs }) => (
          <article key={heading} className="flex max-w-3xl flex-col gap-3">
            <h2 className="text-xl font-semibold text-foreground">{heading}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </Container>
    </section>
  );
}
