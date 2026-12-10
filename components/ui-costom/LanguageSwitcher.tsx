"use client";

import { ChevronDown } from "lucide-react";
import { useLocale } from "next-intl";
import { useTransition } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname, useRouter } from "@/i18n/navigation";
import { isLocale, type Locale, routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  uz: "O‘zbekcha",
  en: "English",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const changeLocale = (next: Locale) => {
    startTransition(() => router.replace(pathname, { locale: next }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-busy={isPending}
        className={cn(
          "flex items-center gap-2 border-none text-sm text-foreground shadow-none focus:shadow-none",
          className,
        )}
      >
        {isLocale(locale) && <span lang={locale}>{LOCALE_NAMES[locale]}</span>}
        <ChevronDown aria-hidden className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="z-100">
        {routing.locales.map((item) => (
          <DropdownMenuItem
            key={item}
            lang={item}
            aria-current={item === locale ? "true" : undefined}
            onSelect={() => changeLocale(item)}
          >
            {LOCALE_NAMES[item]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
