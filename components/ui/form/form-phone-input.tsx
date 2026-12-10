import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import { formatUzPhoneInput } from "@/lib/validation";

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
  required?: boolean;
}

export default function FormPhoneInput({ name, label, required }: Props) {
  const { control } = useFormContext();
  const t = useTranslations();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex w-full flex-col items-start">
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
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-required={required}
              onChange={(event) =>
                field.onChange(formatUzPhoneInput(event.target.value))
              }
              className="w-full bg-background"
            />
          </FormControl>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}
