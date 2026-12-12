import type { LucideIcon } from "lucide-react";

import { IconTile } from "@/components/ui-costom/IconTile";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div
      data-icon-host
      className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 text-card-foreground transition-shadow hover:shadow-lg"
    >
      <IconTile className="tile-accent flex size-12 items-center justify-center">
        <Icon className="size-6" />
      </IconTile>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
