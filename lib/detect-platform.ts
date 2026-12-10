export type MobilePlatform = "ios" | "android";

// iPadOS in desktop mode reports a Mac user agent; it falls through to null,
// which shows both store links instead of guessing.
export function detectMobilePlatform(
  userAgent: string | null,
): MobilePlatform | null {
  if (!userAgent) return null;
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  return null;
}
