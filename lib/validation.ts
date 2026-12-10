import { z } from "zod";

// Validation messages are i18n keys, resolved at render time by FormMessage.
export const validationMessages = {
  required: "validation.required",
  tooLong: "validation.tooLong",
  email: "validation.email",
  phone: "validation.phone",
  age: "validation.age",
  consent: "validation.consent",
} as const;

export const UZ_PHONE_PATTERN = /^\+998\d{9}$/;

const UZ_COUNTRY_CODE = "998";
const UZ_LOCAL_NUMBER_LENGTH = 9;

// Accepts "+998 90 123 45 67", "998901234567" or the 9-digit local number and
// returns "+998901234567". Anything else comes back unchanged so the pattern
// check rejects it.
export function normalizeUzPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === UZ_LOCAL_NUMBER_LENGTH) {
    return `+${UZ_COUNTRY_CODE}${digits}`;
  }
  if (
    digits.length === UZ_COUNTRY_CODE.length + UZ_LOCAL_NUMBER_LENGTH &&
    digits.startsWith(UZ_COUNTRY_CODE)
  ) {
    return `+${digits}`;
  }
  return raw.trim();
}

// Live input mask: "+998 90 123 45 67". A leading "+" (or a pasted 12-digit
// number) marks the country code, which is dropped before the 9 local digits
// are grouped; an empty field stays empty.
export function formatUzPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const hasCountryCode =
    digits.startsWith(UZ_COUNTRY_CODE) &&
    (raw.trim().startsWith("+") || digits.length > UZ_LOCAL_NUMBER_LENGTH);
  const local = (
    hasCountryCode ? digits.slice(UZ_COUNTRY_CODE.length) : digits
  ).slice(0, UZ_LOCAL_NUMBER_LENGTH);
  if (local === "") return "";

  const groups = [
    local.slice(0, 2),
    local.slice(2, 5),
    local.slice(5, 7),
    local.slice(7, 9),
  ].filter(Boolean);
  return `+${UZ_COUNTRY_CODE} ${groups.join(" ")}`;
}

export function requiredString(maxLength: number) {
  return z
    .string({ required_error: validationMessages.required })
    .trim()
    .min(1, validationMessages.required)
    .max(maxLength, validationMessages.tooLong);
}

export const phoneSchema = z
  .string({ required_error: validationMessages.required })
  .trim()
  .min(1, validationMessages.required)
  .transform(normalizeUzPhone)
  .refine((value) => UZ_PHONE_PATTERN.test(value), validationMessages.phone);

const EMAIL_MAX_LENGTH = 254;

// An empty field means "not provided": the output is `undefined`.
export const optionalEmailSchema = z
  .string()
  .trim()
  .pipe(
    z.union([
      z.literal(""),
      z
        .string()
        .email(validationMessages.email)
        .max(EMAIL_MAX_LENGTH, validationMessages.tooLong),
    ]),
  )
  .transform((value) => (value === "" ? undefined : value))
  .optional();
