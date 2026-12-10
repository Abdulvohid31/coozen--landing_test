import type { LucideIcon } from "lucide-react";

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
    <div className="flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 text-card-foreground transition-shadow hover:shadow-lg">
      <span
        aria-hidden="true"
        className="tile-accent flex size-12 items-center justify-center"
      >
        <Icon className="size-6" />
      </span>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
