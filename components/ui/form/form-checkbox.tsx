import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form";

interface Props {
  name: string;
  label: string;
  required?: boolean;
}

export default function FormCheckbox({ name, label, required }: Props) {
  const { control } = useFormContext();
  const t = useTranslations();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex w-full flex-col items-start">
          <div className="flex items-start gap-3">
            <FormControl>
              <input
                type="checkbox"
                name={field.name}
                ref={field.ref}
                checked={field.value === true}
                onChange={(event) => field.onChange(event.target.checked)}
                onBlur={field.onBlur}
                aria-required={required}
                className="mt-0.5 size-6 shrink-0 cursor-pointer accent-primary outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:outline aria-invalid:outline-2 aria-invalid:outline-destructive"
              />
            </FormControl>
            <FormLabel className="cursor-pointer text-base font-normal leading-snug text-foreground">
              <span>
                {t(label)}
                {required && (
                  <span aria-hidden="true" className="ml-1 text-destructive">
                    *
                  </span>
                )}
              </span>
            </FormLabel>
          </div>
          <FormMessage className="text-destructive" />
        </FormItem>
      )}
    />
  );
}
