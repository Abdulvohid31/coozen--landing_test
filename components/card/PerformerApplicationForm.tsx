"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type Resolver, useForm } from "react-hook-form";

import HoneypotField from "@/components/card/HoneypotField";
import LeadFormSubmit from "@/components/card/LeadFormSubmit";
import { Form } from "@/components/ui/form";
import FormCheckbox from "@/components/ui/form/form-checkbox";
import FormPhoneInput from "@/components/ui/form/form-phone-input";
import FormTextInput from "@/components/ui/form/form-text-input";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import {
  type PerformerApplicationFormValues,
  type PerformerApplicationPayload,
  performerApplicationSchema,
} from "@/lib/schemas/performer-application.schema";
import type { SubmitLeadResult } from "@/lib/server/submit-lead";

const DEFAULT_VALUES: PerformerApplicationFormValues = {
  fullName: "",
  age: "",
  region: "",
  phone: "",
  consent: false,
  website: "",
};

const SUCCESS_KEY = "becomePerformer.apply.success";

interface Props {
  action: (values: PerformerApplicationFormValues) => Promise<SubmitLeadResult>;
}

export default function PerformerApplicationForm({ action }: Props) {
  const form = useForm<
    PerformerApplicationFormValues,
    unknown,
    PerformerApplicationPayload
  >({
    // The resolver reads the string inputs and returns the transformed payload;
    // zodResolver types it as output-only, hence the explicit cast.
    resolver: zodResolver(performerApplicationSchema) as unknown as Resolver<
      PerformerApplicationFormValues,
      unknown,
      PerformerApplicationPayload
    >,
    defaultValues: DEFAULT_VALUES,
    mode: "onBlur",
  });
  const { onSubmit, status } = useLeadSubmit({
    kind: "performer-application",
    form,
    defaultValues: DEFAULT_VALUES,
    action,
    successMessageKey: SUCCESS_KEY,
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <FormTextInput
          name="fullName"
          autoComplete="name"
          label="becomePerformer.apply.fields.fullName"
          required
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <FormTextInput
            name="age"
            inputMode="numeric"
            label="becomePerformer.apply.fields.age"
            required
          />
          <FormTextInput
            name="region"
            autoComplete="address-level1"
            label="becomePerformer.apply.fields.region"
            required
          />
        </div>
        <FormPhoneInput
          name="phone"
          label="becomePerformer.apply.fields.phone"
          required
        />
        <FormCheckbox
          name="consent"
          label="becomePerformer.apply.fields.consent"
          required
        />
        <HoneypotField />
        <LeadFormSubmit
          label="becomePerformer.apply.submit"
          successKey={SUCCESS_KEY}
          pending={form.formState.isSubmitting}
          status={status}
        />
      </form>
    </Form>
  );
}
