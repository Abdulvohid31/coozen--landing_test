import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { statLabelKey, STATS, statValueKey } from "@/lib/content/stats";

export default function StatsSection() {
  const t = useTranslations();

  if (STATS.length === 0) return null;

  return (
    <section id="stats" aria-labelledby="stats-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="stats-title"
          className="font-days-one text-2xl text-foreground md:text-4xl"
        >
          {t("home.stats.title")}
        </h2>
        <Reveal>
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col-reverse gap-2 rounded-xl border border-border bg-card p-6"
              >
                <dt className="text-sm text-muted-foreground">
                  {t(statLabelKey(stat.id))}
                </dt>
                <dd className="font-days-one text-3xl text-foreground md:text-4xl">
                  {t(statValueKey(stat.id))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
