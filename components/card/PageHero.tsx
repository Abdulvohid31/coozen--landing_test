import type { ReactNode } from "react";

import FloatingTiles, {
  type FloatingTile,
} from "@/components/card/FloatingTiles";

type PageHeroProps = {
  titleId: string;
  title: string;
  breadcrumbs: ReactNode;
  description?: string;
  action?: ReactNode;
  tiles: readonly FloatingTile[];
};

// The opening panel of an inner page: the home hero's backdrop, its text
// rising in, and a cluster of floating icon tiles beside it.
export default function PageHero({
  titleId,
  title,
  breadcrumbs,
  description,
  action,
  tiles,
}: PageHeroProps) {
  return (
    <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-xl bg-secondary p-6 md:grid-cols-5 md:p-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
      />
      <div className="flex flex-col items-start gap-6 rise-in-sequence md:col-span-3">
        {breadcrumbs}
        <h1
          id={titleId}
          className="font-days-one text-3xl text-foreground md:text-5xl"
        >
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-lg text-muted-foreground">
            {description}
          </p>
        ) : null}
        {action}
      </div>
      <div className="relative md:col-span-2">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-glow-primary"
        />
        <FloatingTiles
          tiles={tiles}
          className="aspect-video md:aspect-square"
        />
      </div>
    </div>
  );
}
