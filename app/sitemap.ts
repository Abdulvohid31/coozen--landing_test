import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import {
  absoluteUrl,
  INDEXED_PATHS,
  languageAlternates,
  localizedPath,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PATHS.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([code, href]) => [
        code,
        absoluteUrl(href),
      ]),
    );

    return routing.locales.map((locale) => ({
      url: absoluteUrl(localizedPath(locale, path)),
      alternates: { languages },
    }));
  });
}
