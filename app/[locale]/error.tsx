"use client";

import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { StatusScreen } from "@/components/ui-costom/StatusScreen";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useTranslations("system.error");

  return (
    <StatusScreen title={t("title")} description={t("description")}>
      <Button size="sm" className="h-11 px-6" onClick={reset}>
        {t("retry")}
      </Button>
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "h-11 px-6",
        )}
      >
        {t("backHome")}
      </Link>
    </StatusScreen>
  );
}
