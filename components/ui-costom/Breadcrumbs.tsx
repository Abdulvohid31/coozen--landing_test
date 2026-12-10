import { useTranslations } from "next-intl";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Link } from "@/i18n/navigation";

type BreadcrumbEntry = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: readonly BreadcrumbEntry[];
};

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const t = useTranslations("breadcrumbs");
  const trail: readonly BreadcrumbEntry[] = [
    { label: t("home"), href: "/" },
    ...items,
  ];

  return (
    <Breadcrumb aria-label={t("label")}>
      <BreadcrumbList>
        {trail.map((entry, index) => {
          const isLast = index === trail.length - 1;

          return (
            <Fragment key={`${entry.href ?? ""}${entry.label}`}>
              <BreadcrumbItem>
                {isLast || !entry.href ? (
                  <BreadcrumbPage>{entry.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={entry.href}>{entry.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {isLast ? null : <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
