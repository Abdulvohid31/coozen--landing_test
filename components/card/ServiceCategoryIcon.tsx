import {
  Baby,
  ChefHat,
  type LucideIcon,
  Sparkles,
  SprayCan,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  childcare: Baby,
  cleaning: SprayCan,
  cooking: ChefHat,
};

// The icon of a service category; unknown categories get a neutral sparkle.
export default function ServiceCategoryIcon({
  categoryId,
}: {
  categoryId: string;
}) {
  const Icon = CATEGORY_ICONS[categoryId] ?? Sparkles;
  return <Icon />;
}
