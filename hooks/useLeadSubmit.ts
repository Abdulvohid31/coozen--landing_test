"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import type {
  FieldValues,
  Path,
  PathValue,
  UseFormReturn,
} from "react-hook-form";
import { toast } from "sonner";

import { trackEvent } from "@/lib/analytics";
import { type LeadKind, STARTED_AT_FIELD } from "@/lib/schemas/guard.schema";
import type {
  SubmitLeadErrorCode,
  SubmitLeadResult,
} from "@/lib/server/submit-lead";

export type LeadFormStatus =
  | { type: "success" }
  | { type: "error"; code: SubmitLeadErrorCode };

const ERROR_MESSAGE_KEYS = {
  invalid: "leadForm.errors.invalid",
  "too-fast": "leadForm.errors.tooFast",
  "rate-limited": "leadForm.errors.rateLimited",
  "delivery-failed": "leadForm.errors.deliveryFailed",
} as const satisfies Record<SubmitLeadErrorCode, string>;

interface Options<TValues extends FieldValues, TOutput> {
  kind: LeadKind;
  form: UseFormReturn<TValues, unknown, TOutput>;
  defaultValues: TValues;
  action: (values: TValues) => Promise<SubmitLeadResult>;
  successMessageKey: string;
}

// Shared submit flow of the public lead forms: stamps the form-shown time for
// the server's minimum-fill-time check, sends the raw values to the Server
// Action, maps the typed result to inline errors + a toast, keeps the values
// on failure and resets them on success.
export function useLeadSubmit<TValues extends FieldValues, TOutput>({
  kind,
  form,
  defaultValues,
  action,
  successMessageKey,
}: Options<TValues, TOutput>) {
  const t = useTranslations();
  const [status, setStatus] = useState<LeadFormStatus | null>(null);

  const markStarted = useCallback(() => {
    form.setValue(
      STARTED_AT_FIELD as Path<TValues>,
      Date.now() as PathValue<TValues, Path<TValues>>,
    );
  }, [form]);

  useEffect(() => {
    markStarted();
  }, [markStarted]);

  // The resolver transforms values for validation; the server re-validates the
  // raw ones with the same schema, so the raw values are what gets sent.
  const onSubmit = form.handleSubmit(async () => {
    const values = form.getValues();
    setStatus(null);

    let result: SubmitLeadResult;
    try {
      result = await action(values);
    } catch {
      // A network or server crash is reported to the user like a delivery
      // failure (inline + toast below), never swallowed.
      result = { status: "error", code: "delivery-failed" };
    }

    if (result.status === "success") {
      setStatus({ type: "success" });
      toast.success(t(successMessageKey));
      trackEvent("form_submit", { form: kind });
      form.reset(defaultValues);
      markStarted();
      return;
    }

    if (result.code === "invalid") {
      let focused = false;
      for (const [field, messages] of Object.entries(
        result.fieldErrors ?? {},
      )) {
        const message = messages?.[0];
        if (!message) continue;
        form.setError(
          field as Path<TValues>,
          { type: "server", message },
          { shouldFocus: !focused },
        );
        focused = true;
      }
    }

    setStatus({ type: "error", code: result.code });
    toast.error(t(ERROR_MESSAGE_KEYS[result.code]));
  });

  return { onSubmit, status };
}

export function leadErrorMessageKey(code: SubmitLeadErrorCode): string {
  return ERROR_MESSAGE_KEYS[code];
}
