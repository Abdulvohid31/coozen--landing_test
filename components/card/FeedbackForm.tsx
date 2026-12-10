"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import HoneypotField from "@/components/card/HoneypotField";
import LeadFormSubmit from "@/components/card/LeadFormSubmit";
import { Form } from "@/components/ui/form";
import FormTextInput from "@/components/ui/form/form-text-input";
import FormTextarea from "@/components/ui/form/form-textarea";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import {
  type FeedbackFormValues,
  type FeedbackPayload,
  feedbackSchema,
} from "@/lib/schemas/feedback.schema";
import type { SubmitLeadResult } from "@/lib/server/submit-lead";

const DEFAULT_VALUES: FeedbackFormValues = {
  comment: "",
  email: "",
  website: "",
};

const SUCCESS_KEY = "home.feedback.success";

interface Props {
  action: (values: FeedbackFormValues) => Promise<SubmitLeadResult>;
}

export default function FeedbackForm({ action }: Props) {
  const form = useForm<FeedbackFormValues, unknown, FeedbackPayload>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onBlur",
  });
  const { onSubmit, status } = useLeadSubmit({
    kind: "feedback",
    form,
    defaultValues: DEFAULT_VALUES,
    action,
    successMessageKey: SUCCESS_KEY,
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <FormTextarea
          name="comment"
          label="home.feedback.fields.comment"
          required
        />
        <FormTextInput
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          label="home.feedback.fields.email"
        />
        <HoneypotField />
        <LeadFormSubmit
          label="home.feedback.submit"
          successKey={SUCCESS_KEY}
          pending={form.formState.isSubmitting}
          status={status}
        />
      </form>
    </Form>
  );
}
