import { z } from "zod";

import { guardFields } from "@/lib/schemas/guard.schema";
import {
  phoneSchema,
  requiredString,
  validationMessages,
} from "@/lib/validation";

// The spec does not fix an age range or a region list (final-approval
// questions): age is any positive whole number, region is free text.
const ageSchema = z
  .string({ required_error: validationMessages.required })
  .trim()
  .min(1, validationMessages.required)
  .regex(/^\d{1,3}$/, validationMessages.age)
  .transform(Number)
  .refine((value) => value > 0, validationMessages.age);

export const performerApplicationSchema = z.object({
  fullName: requiredString(120),
  age: ageSchema,
  region: requiredString(120),
  phone: phoneSchema,
  consent: z.boolean().refine((value) => value, validationMessages.consent),
  ...guardFields,
});

export type PerformerApplicationFormValues = z.input<
  typeof performerApplicationSchema
>;
export type PerformerApplicationPayload = z.output<
  typeof performerApplicationSchema
>;
