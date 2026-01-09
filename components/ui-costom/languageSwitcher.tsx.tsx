"use client"
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { twMerge } from "tailwind-merge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Locale } from "@/i18n/request";

export default function LanguageSwitcher({
  className,
}: {
  className?: string;
}) {
  const locale = useLocale();
  const router = useRouter();

  const handleLocaleChange = (locale: Locale) => {
    document.cookie = `locale=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };
  const t = useTranslations()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={twMerge(
          " gap-2 items-center max-md:text-foreground flex focus:shadow-none  shadow-none border-none",
          className,
        )}
      >
        <span className="text-[14px] text-foreground font-normal">
          {t(locale)}
        </span>
        <ChevronDown size={14}/>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="z-100">
        <DropdownMenuItem id="en" onSelect={() => handleLocaleChange("en")}>
          English
        </DropdownMenuItem>
        <DropdownMenuItem id="ru" onSelect={() => handleLocaleChange("ru")}>
          Русский
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
