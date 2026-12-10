import { headers } from "next/headers";

// The first X-Forwarded-For entry is the client as seen by the reverse proxy.
// It is only trustworthy behind a proxy that sets or overwrites the header.
export async function getClientIp(): Promise<string | null> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for");
  const candidate = forwarded?.split(",")[0]?.trim();
  return candidate || requestHeaders.get("x-real-ip");
}
