import type { z } from "zod";

import {
  HONEYPOT_FIELD,
  type LeadKind,
  STARTED_AT_FIELD,
} from "@/lib/schemas/guard.schema";
import { getClientIp } from "@/lib/server/actions-helpers";
import { checkSpam } from "@/lib/server/anti-spam";
import { getLeadDelivery } from "@/lib/server/get-lead-delivery";
import type { Lead, LeadFieldValue } from "@/lib/server/lead-delivery";

export type SubmitLeadErrorCode =
  | "invalid"
  | "too-fast"
  | "rate-limited"
  | "delivery-failed";

export type SubmitLeadResult =
  | { status: "success" }
  | {
      status: "error";
      code: SubmitLeadErrorCode;
      // i18n keys per field, for `setError` on the client form.
      fieldErrors?: Record<string, string[] | undefined>;
    };

interface SubmitLeadOptions<TSchema extends z.ZodTypeAny> {
  kind: LeadKind;
  schema: TSchema;
  input: unknown;
  locale: string;
}

// Reusable core for a page-level Server Action: re-validates with the same
// schema the client used, runs the anti-spam checks, then hands the lead to the
// configured delivery. A honeypot hit reports success so bots learn nothing.
export async function submitLead<TSchema extends z.ZodTypeAny>({
  kind,
  schema,
  input,
  locale,
}: SubmitLeadOptions<TSchema>): Promise<SubmitLeadResult> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    return {
      status: "error",
      code: "invalid",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: Record<string, unknown> = parsed.data;
  const ip = await getClientIp();
  const verdict = checkSpam({
    values: data,
    rateLimitKey:
      ip ?? (process.env.NODE_ENV === "production" ? "unknown" : null),
  });
  if (verdict === "honeypot") return { status: "success" };
  if (verdict === "too-fast") return { status: "error", code: "too-fast" };
  if (verdict === "rate-limited") {
    return { status: "error", code: "rate-limited" };
  }

  const fields: Record<string, LeadFieldValue> = {};
  for (const [key, value] of Object.entries(data)) {
    if (key === HONEYPOT_FIELD || key === STARTED_AT_FIELD) continue;
    fields[key] = value as LeadFieldValue;
  }
  const lead: Lead = { kind, locale, receivedAt: new Date(), fields };

  try {
    await getLeadDelivery().deliver(lead);
  } catch (error) {
    // Server-side diagnostics only; never includes lead data or secrets.
    process.stderr.write(
      `[submitLead] ${kind} delivery failed: ${error instanceof Error ? error.message : "unknown error"}\n`,
    );
    return { status: "error", code: "delivery-failed" };
  }
  return { status: "success" };
}
