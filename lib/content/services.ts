export type ServiceCategory = {
  id: string;
};

export type Service = {
  slug: string;
  categoryId: ServiceCategory["id"];
  image?: string;
  priceFrom?: number;
};

// Draft catalog, pending the client's final list (spec §14). No photos or
// prices until the client supplies them. The first four entries of SERVICES
// are shown as "Popular services" on the home page.
export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  { id: "childcare" },
  { id: "cleaning" },
  { id: "cooking" },
];

export const SERVICES: readonly Service[] = [
  { slug: "nanny", categoryId: "childcare" },
  { slug: "regularCleaning", categoryId: "cleaning" },
  { slug: "homeCook", categoryId: "cooking" },
  { slug: "deepCleaning", categoryId: "cleaning" },
  { slug: "babysitting", categoryId: "childcare" },
  { slug: "mealPrep", categoryId: "cooking" },
  { slug: "homeworkHelp", categoryId: "childcare" },
  { slug: "windowCleaning", categoryId: "cleaning" },
  { slug: "festiveMenu", categoryId: "cooking" },
];

export function categoryTitleKey(id: ServiceCategory["id"]): string {
  return `services.catalog.categories.${id}.title`;
}

export function serviceTitleKey(slug: Service["slug"]): string {
  return `services.catalog.items.${slug}.title`;
}

export function serviceDescriptionKey(slug: Service["slug"]): string {
  return `services.catalog.items.${slug}.description`;
}

export function getServicesByCategory(
  categoryId: ServiceCategory["id"],
): readonly Service[] {
  return SERVICES.filter((service) => service.categoryId === categoryId);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getCategoryById(
  id: ServiceCategory["id"],
): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((category) => category.id === id);
}
