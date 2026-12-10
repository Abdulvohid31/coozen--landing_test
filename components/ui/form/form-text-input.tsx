import { useTranslations } from "next-intl";
import type { HTMLInputTypeAttribute } from "react";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form";
import { Input } from "../input";

interface Props {
  name: string;
  label: string;
  placeholder?: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  required?: boolean;
  className?: string;
}

export default function FormTextInput({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  inputMode,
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
            <Input
              {...field}
              type={type}
              inputMode={inputMode}
              autoComplete={autoComplete}
              aria-required={required}
              placeholder={placeholder ? t(placeholder) : undefined}
              className="w-full bg-background"
            />
          </FormControl>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}
