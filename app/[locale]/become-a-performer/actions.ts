"use server";

import { getLocale } from "next-intl/server";

import {
  type PerformerApplicationFormValues,
  performerApplicationSchema,
} from "@/lib/schemas/performer-application.schema";
import { submitLead,type SubmitLeadResult } from "@/lib/server/submit-lead";

export async function submitPerformerApplication(
  input: PerformerApplicationFormValues,
): Promise<SubmitLeadResult> {
  return submitLead({
    kind: "performer-application",
    schema: performerApplicationSchema,
    input,
    locale: await getLocale(),
  });
}
