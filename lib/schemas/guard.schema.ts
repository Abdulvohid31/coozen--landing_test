import { z } from "zod";

export type LeadKind = "feedback" | "performer-application";

// Anti-spam fields carried by every public form. `website` is a honeypot: it
// is rendered hidden and a human never fills it. `startedAt` is the epoch
// milliseconds at which the form was shown, for the minimum-fill-time check.
export const HONEYPOT_FIELD = "website";
export const STARTED_AT_FIELD = "startedAt";

export const guardFields = {
  [HONEYPOT_FIELD]: z.string().max(200).optional(),
  [STARTED_AT_FIELD]: z.number().int().nonnegative().optional(),
};
