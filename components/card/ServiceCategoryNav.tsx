"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type ServiceCategoryNavItem = {
  targetId: string;
  label: string;
};

type ServiceCategoryNavProps = {
  label: string;
  items: readonly ServiceCategoryNavItem[];
};

export default function ServiceCategoryNav({
  label,
  items,
}: ServiceCategoryNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.targetId);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ targetId }) => {
      const element = document.getElementById(targetId);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map(({ targetId, label: itemLabel }) => {
          const isActive = targetId === activeId;
          return (
            <li key={targetId}>
              <a
                href={`#${targetId}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(targetId)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  isActive
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {isActive ? (
                  <Check aria-hidden="true" className="size-4 text-primary" />
                ) : null}
                {itemLabel}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
