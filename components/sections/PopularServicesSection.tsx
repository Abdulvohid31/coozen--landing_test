import { useTranslations } from "next-intl";

import ServiceCard from "@/components/card/ServiceCard";
import ServiceCategoryIcon from "@/components/card/ServiceCategoryIcon";
import { buttonVariants } from "@/components/ui/button";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Tilt } from "@/components/ui-costom/Tilt";
import { Link } from "@/i18n/navigation";
import {
  serviceDescriptionKey,
  SERVICES,
  serviceTitleKey,
} from "@/lib/content/services";
import { cn } from "@/lib/utils";

const POPULAR_SERVICES_COUNT = 4;

export default function PopularServicesSection() {
  const t = useTranslations();
  const services = SERVICES.slice(0, POPULAR_SERVICES_COUNT);

  if (services.length === 0) return null;

  return (
    <section id="popular-services" aria-labelledby="popular-services-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="popular-services-title"
          className="font-days-one text-2xl text-foreground md:text-4xl"
        >
          {t("home.popular.title")}
        </h2>
        <Reveal
          as="ul"
          stagger
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <li key={service.slug}>
              <Tilt>
                <ServiceCard
                  icon={<ServiceCategoryIcon categoryId={service.categoryId} />}
                  headingLevel="h3"
                  title={t(serviceTitleKey(service.slug))}
                  description={t(serviceDescriptionKey(service.slug))}
                  orderLabel={t("services.catalog.order")}
                  image={service.image}
                  priceLabel={
                    service.priceFrom === undefined
                      ? undefined
                      : t("services.catalog.priceFrom", {
                          price: service.priceFrom,
                        })
                  }
                />
              </Tilt>
            </li>
          ))}
        </Reveal>
        <div>
          <Link href="/services" className={cn(buttonVariants(), "h-12 px-6")}>
            {t("home.popular.viewAll")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
