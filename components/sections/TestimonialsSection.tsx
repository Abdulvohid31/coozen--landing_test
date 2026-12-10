import Image from "next/image";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { TESTIMONIALS } from "@/lib/content/testimonials";

export default function TestimonialsSection() {
  const t = useTranslations("becomePerformer.testimonials");

  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="testimonials-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("title")}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map(({ id, avatar }) => (
            <li key={id}>
              <figure className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 text-card-foreground">
                <blockquote className="text-base text-foreground">
                  {t(`items.${id}.quote`)}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  {avatar ? (
                    <Image
                      src={avatar}
                      alt=""
                      width={48}
                      height={48}
                      className="size-12 rounded-full object-cover"
                    />
                  ) : null}
                  <span className="font-semibold text-foreground">
                    {t(`items.${id}.name`)}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
