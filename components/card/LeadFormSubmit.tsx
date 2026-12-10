"use client";

import { Loader } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  leadErrorMessageKey,
  type LeadFormStatus,
} from "@/hooks/useLeadSubmit";

interface Props {
  label: string;
  successKey: string;
  pending: boolean;
  status: LeadFormStatus | null;
}

// The form's one primary button plus its submission status line. Status is
// text (role="status" / "alert"), never colour alone.
export default function LeadFormSubmit({
  label,
  successKey,
  pending,
  status,
}: Props) {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-start gap-4">
      <Button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="w-full sm:w-auto sm:min-w-56"
      >
        {pending && <Loader className="animate-spin" aria-hidden="true" />}
        {t(label)}
      </Button>
      <p role="status" className="text-base text-foreground empty:hidden">
        {status?.type === "success" ? t(successKey) : null}
      </p>
      {status?.type === "error" && (
        <p role="alert" className="text-base text-destructive">
          {t(leadErrorMessageKey(status.code))}
        </p>
      )}
    </div>
  );
}
