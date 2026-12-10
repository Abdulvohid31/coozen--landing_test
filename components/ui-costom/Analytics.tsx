import Script from "next/script";

import { gtagInitScript, gtagScriptSrc } from "@/lib/analytics";
import { siteConfig } from "@/lib/site-config";

// Loads GA4 only when NEXT_PUBLIC_GA_ID is set. Server Component: the scripts
// are emitted as tags, no client JavaScript of its own.
export function Analytics() {
  const gaId = siteConfig.gaId;
  if (!gaId) return null;

  return (
    <>
      <Script src={gtagScriptSrc(gaId)} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {gtagInitScript(gaId)}
      </Script>
    </>
  );
}
