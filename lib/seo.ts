import type { Metadata } from "next";

import { type Locale, routing } from "@/i18n/routing";

import { siteConfig } from "./site-config";

type SitePath = `/${string}`;

export const INDEXED_PATHS: readonly SitePath[] = [
  "/",
  "/services",
  "/become-a-performer",
];

export function localizedPath(locale: Locale, path: SitePath): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

export function languageAlternates(path: SitePath): Record<string, string> {
  return Object.fromEntries([
    ...routing.locales.map((locale) => [locale, localizedPath(locale, path)]),
    ["x-default", localizedPath(routing.defaultLocale, path)],
  ]);
}

export function isIndexingEnabled(): boolean {
  return process.env.SITE_INDEXING === "true";
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: SitePath;
  title?: string;
  description?: string;
}): Metadata {
  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: {
      canonical: localizedPath(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      ...(title && { title }),
      ...(description && { description }),
      type: "website",
      siteName: siteConfig.name,
      locale,
      url: localizedPath(locale, path),
    },
  };
}
