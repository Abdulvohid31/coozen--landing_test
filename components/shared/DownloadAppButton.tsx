"use client";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type DownloadAppButtonProps = {
  label: string;
  location: string;
  className?: string;
  onNavigate?: () => void;
};

export function DownloadAppButton({
  label,
  location,
  className,
  onNavigate,
}: DownloadAppButtonProps) {
  return (
    <Link
      href="/download"
      prefetch={false}
      className={cn(buttonVariants(), "h-10", className)}
      onClick={() => {
        trackEvent("cta_click", { cta: "download_app", location });
        onNavigate?.();
      }}
    >
      {label}
    </Link>
  );
}
