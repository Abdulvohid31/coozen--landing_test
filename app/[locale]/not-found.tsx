import { useTranslations } from "next-intl";

import { buttonVariants } from "@/components/ui/button";
import { StatusScreen } from "@/components/ui-costom/StatusScreen";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  const t = useTranslations("system.notFound");

  return (
    <StatusScreen title={t("title")} description={t("description")}>
      <Link
        href="/"
        className={cn(buttonVariants({ size: "sm" }), "h-11 px-6")}
      >
        {t("backHome")}
      </Link>
    </StatusScreen>
  );
}
