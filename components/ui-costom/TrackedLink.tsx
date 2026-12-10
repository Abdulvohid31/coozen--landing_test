"use client";

import type { ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import {
  type AnalyticsEventName,
  type AnalyticsEvents,
  trackEvent,
} from "@/lib/analytics";

type TrackedEvent = {
  [Name in AnalyticsEventName]: { name: Name; params: AnalyticsEvents[Name] };
}[AnalyticsEventName];

type TrackedLinkProps = {
  href: string;
  event: TrackedEvent;
  className?: string;
  children: ReactNode;
};

const EXTERNAL_URL = /^https?:\/\//;

export function TrackedLink({
  href,
  event,
  className,
  children,
}: TrackedLinkProps) {
  const handleClick = () => trackEvent(event.name, event.params);

  if (EXTERNAL_URL.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
