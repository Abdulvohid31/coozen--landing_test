import type { LeadKind } from "@/lib/schemas/guard.schema";

// Closed list of tracked events (spec §12: download clicks, "Заказать услугу"
// clicks, form submissions, Coozin Edu transitions). Page views are sent by GA4
// itself. The final event set is still open with the IT PM (spec §14).
export interface AnalyticsEvents {
  cta_click: { cta: string; location?: string };
  edu_click: { location?: string };
  form_submit: { form: LeadKind };
  store_click: { store?: "ios" | "android"; location?: string };
}

export type AnalyticsEventName = keyof AnalyticsEvents;

type GtagArguments =
  | [command: "js", date: Date]
  | [command: "config", id: string]
  | [command: "event", name: string, params?: object];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArguments) => void;
  }
}

export function gtagScriptSrc(gaId: string): string {
  return `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
}

// Inline bootstrap that creates `dataLayer`/`gtag` and configures the property.
export function gtagInitScript(gaId: string): string {
  return `window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",${JSON.stringify(gaId)});`;
}

// No-op until GA is loaded (no NEXT_PUBLIC_GA_ID, blocked script, SSR).
export function trackEvent<TName extends AnalyticsEventName>(
  name: TName,
  params: AnalyticsEvents[TName],
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", name, params);
}
