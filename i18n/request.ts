import { getRequestConfig } from "next-intl/server";

import { isLocale, type Locale, routing } from "./routing";

type Messages = { [key: string]: string | Messages };

async function loadMessages(locale: Locale): Promise<Messages> {
  return (await import(`./messages/${locale}.json`)).default;
}

function withFallback(fallback: Messages, messages: Messages): Messages {
  const merged: Messages = { ...fallback };
  for (const [key, value] of Object.entries(messages)) {
    const base = merged[key];
    merged[key] =
      typeof value === "object" && typeof base === "object"
        ? withFallback(base, value)
        : value;
  }
  return merged;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;
  const defaultMessages = await loadMessages(routing.defaultLocale);

  // Keys missing in a locale fall back to the default locale instead of
  // rendering raw key paths; the gaps are tracked in docs/Architecture.md.
  const messages =
    locale === routing.defaultLocale
      ? defaultMessages
      : withFallback(defaultMessages, await loadMessages(locale));

  return { locale, messages };
});
