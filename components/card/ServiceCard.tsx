import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui-costom/IconTile";
import { OrderServiceDialog } from "@/components/ui-costom/OrderServiceDialog";

type ServiceCardProps = {
  title: string;
  description: string;
  orderLabel: string;
  image?: string;
  priceLabel?: string;
  /** Decorative icon shown as a tile above the title. */
  icon?: ReactNode;
  headingLevel?: "h3" | "h4";
};

export default function ServiceCard({
  title,
  description,
  orderLabel,
  image,
  priceLabel,
  icon,
  headingLevel: Heading = "h4",
}: ServiceCardProps) {
  return (
    <article
      data-icon-host
      className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-shadow hover:shadow-lg"
    >
      {image ? (
        <div className="relative aspect-4/3 w-full bg-muted">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1280px) 384px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {icon ? (
          <IconTile
            className="tile-accent mb-2 flex size-12 items-center justify-center"
            iconClassName="*:size-6"
          >
            {icon}
          </IconTile>
        ) : null}
        <Heading className="text-lg font-semibold text-foreground">
          {title}
        </Heading>
        <p className="text-sm text-muted-foreground">{description}</p>
        {priceLabel ? (
          <p className="text-sm font-semibold text-foreground">{priceLabel}</p>
        ) : null}
        <div className="mt-auto pt-3">
          <OrderServiceDialog>
            <Button variant="outline" className="h-10 w-full">
              {orderLabel}
            </Button>
          </OrderServiceDialog>
        </div>
      </div>
    </article>
  );
}
