import Image from "next/image";

import type { Partner } from "@/lib/content/partners";
import { cn } from "@/lib/utils";

type PartnersListProps = {
  partners: readonly Partner[];
  emphasis?: boolean;
  className?: string;
};

export default function PartnersList({
  partners,
  emphasis = false,
  className,
}: PartnersListProps) {
  if (partners.length === 0) return null;

  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-4 md:gap-6",
        emphasis ? "md:grid-cols-3" : "md:grid-cols-4 xl:grid-cols-5",
        className,
      )}
    >
      {partners.map((partner) => {
        const logo = (
          <div
            className={cn(
              "relative w-full rounded-xl border border-border bg-card",
              emphasis ? "h-28 md:h-36" : "h-20 md:h-24",
            )}
          >
            <Image
              src={partner.logo}
              alt={partner.name}
              fill
              sizes={
                emphasis
                  ? "(min-width: 768px) 33vw, 50vw"
                  : "(min-width: 1280px) 20vw, (min-width: 768px) 25vw, 50vw"
              }
              className="object-contain p-4"
            />
          </div>
        );

        return (
          <li key={partner.name}>
            {partner.href ? (
              <a href={partner.href} target="_blank" rel="noopener noreferrer">
                {logo}
              </a>
            ) : (
              logo
            )}
          </li>
        );
      })}
    </ul>
  );
}
