import { z } from "zod";

import { guardFields } from "@/lib/schemas/guard.schema";
import { optionalEmailSchema, requiredString } from "@/lib/validation";

export const FEEDBACK_COMMENT_MAX_LENGTH = 2000;

export const feedbackSchema = z.object({
  comment: requiredString(FEEDBACK_COMMENT_MAX_LENGTH),
  email: optionalEmailSchema,
  ...guardFields,
});

export type FeedbackFormValues = z.input<typeof feedbackSchema>;
export type FeedbackPayload = z.output<typeof feedbackSchema>;
