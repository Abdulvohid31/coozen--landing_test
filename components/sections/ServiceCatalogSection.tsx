import { useTranslations } from "next-intl";

import ServiceCard from "@/components/card/ServiceCard";
import ServiceCategoryIcon from "@/components/card/ServiceCategoryIcon";
import ServiceCategoryNav from "@/components/card/ServiceCategoryNav";
import Container from "@/components/ui-costom/container";
import { Reveal } from "@/components/ui-costom/Reveal";
import { Tilt } from "@/components/ui-costom/Tilt";
import {
  categoryTitleKey,
  getServicesByCategory,
  SERVICE_CATEGORIES,
  serviceDescriptionKey,
  serviceTitleKey,
} from "@/lib/content/services";

const categoryAnchor = (id: string) => `category-${id}`;

export default function ServiceCatalogSection() {
  const t = useTranslations();

  const categories = SERVICE_CATEGORIES.map((category) => ({
    category,
    services: getServicesByCategory(category.id),
  })).filter(({ services }) => services.length > 0);

  if (categories.length === 0) return null;

  return (
    <section id="services-catalog" aria-labelledby="services-catalog-title">
      <Container className="flex flex-col gap-8 py-10 md:py-16">
        <h2
          id="services-catalog-title"
          className="font-days-one text-2xl font-bold text-foreground md:text-4xl"
        >
          {t("services.catalog.title")}
        </h2>
        {categories.length > 1 ? (
          <ServiceCategoryNav
            label={t("services.catalog.categoriesLabel")}
            items={categories.map(({ category }) => ({
              targetId: categoryAnchor(category.id),
              label: t(categoryTitleKey(category.id)),
            }))}
          />
        ) : null}
        {categories.map(({ category, services }) => (
          <div
            key={category.id}
            id={categoryAnchor(category.id)}
            className="flex scroll-mt-32 flex-col gap-6"
          >
            <h3 className="text-xl font-semibold text-foreground">
              {t(categoryTitleKey(category.id))}
            </h3>
            <Reveal
              as="ul"
              stagger
              className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {services.map((service) => (
                <li key={service.slug}>
                  <Tilt>
                    <ServiceCard
                      icon={
                        <ServiceCategoryIcon categoryId={service.categoryId} />
                      }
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
          </div>
        ))}
      </Container>
    </section>
  );
}
