import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form";
import { Textarea } from "../textarea";

interface Props {
  name: string;
  label: string;
  rows?: number;
  required?: boolean;
  className?: string;
}

export default function FormTextarea({
  name,
  label,
  rows = 5,
  required,
  className,
}: Props) {
  const { control } = useFormContext();
  const t = useTranslations();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn("flex w-full flex-col items-start", className)}>
          <FormLabel className="text-foreground">
            {t(label)}
            {required && (
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            )}
          </FormLabel>
          <FormControl className="w-full">
            <Textarea
              {...field}
              rows={rows}
              aria-required={required}
              className="min-h-32 rounded-2xl bg-background px-6 py-4 text-base"
            />
          </FormControl>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}
