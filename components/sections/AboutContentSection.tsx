import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { toStringList } from "@/lib/message-lists";

const ABOUT_BLOCKS = ["history", "mission", "achievements", "impact"] as const;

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
      <Container className="flex flex-col gap-10 py-10 md:py-16">
        {visible.map(({ key, title, paragraphs }) => (
          <Reveal key={key}>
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
                <p key={paragraph} className="max-w-3xl text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </article>
          </Reveal>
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
