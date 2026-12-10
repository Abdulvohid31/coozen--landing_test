"use server";

import { getLocale } from "next-intl/server";

import {
  type FeedbackFormValues,
  feedbackSchema,
} from "@/lib/schemas/feedback.schema";
import { submitLead,type SubmitLeadResult } from "@/lib/server/submit-lead";

export async function submitFeedback(
  input: FeedbackFormValues,
): Promise<SubmitLeadResult> {
  return submitLead({
    kind: "feedback",
    schema: feedbackSchema,
    input,
    locale: await getLocale(),
  });
}
