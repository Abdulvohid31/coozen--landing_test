import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Link } from "@/i18n/navigation";

export default function AboutTeaserSection() {
  const t = useTranslations("home.about");

  return (
    <section id="about">
      <Container className="py-10 md:py-16">
        <Reveal>
          <Link
            href="/about"
            className="group relative isolate flex items-center justify-between gap-6 overflow-hidden rounded-xl bg-foreground p-8 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none md:p-12"
          >
            <span
              aria-hidden="true"
              className="absolute -top-1/2 -right-1/4 -z-10 aspect-square w-3/4 bg-glow-primary transition-transform duration-700 group-hover:scale-125"
            />
            <span className="flex flex-col gap-3">
              <h2 className="font-days-one text-2xl text-primary-foreground md:text-4xl">
                {t("title")}
              </h2>
              <span className="max-w-2xl text-primary-foreground/70">
                {t("description")}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-rotate-12"
            >
              <ArrowRight className="size-6" />
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
