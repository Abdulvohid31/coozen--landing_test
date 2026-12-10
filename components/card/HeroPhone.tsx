"use client";

import {
  Baby,
  BadgeCheck,
  ChefHat,
  MapPin,
  SprayCan,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";

import type { PhoneScene, PhoneSceneColors, Rgb } from "./hero-phone-scene";

// Orbiting tiles: the service categories first (cleaning, cooking,
// childcare), then the platform's promises (verified performers, ratings,
// nearby). Small screens show the first four.
const ORBIT_ICONS = [SprayCan, ChefHat, Baby, BadgeCheck, Star, MapPin];
const COMPACT_ICON_COUNT = 4;
// Icons are drawn into the scene from their SVG at this size, so they stay sharp.
const ICON_SIZE = 256;

// Tokens mix hsl() and oklch(), which three.js cannot parse, so the browser
// converts each one by painting a single pixel.
function readTokenColor(name: string): Rgb | null {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  if (!value || !CSS.supports("color", value)) return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return [red, green, blue];
}

function readSceneColors(): PhoneSceneColors | null {
  const primary = readTokenColor("--primary");
  const primaryForeground = readTokenColor("--primary-foreground");
  const card = readTokenColor("--card");
  const foreground = readTokenColor("--foreground");
  if (!primary || !primaryForeground || !card || !foreground) return null;
  return { primary, primaryForeground, card, foreground };
}

// The 3D scene is an enhancement: it is skipped when motion is unwanted,
// data is metered or WebGL 2 is missing, and the static phone stays.
function shouldRenderScene(): boolean {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return (
    typeof WebGL2RenderingContext !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    connection?.saveData !== true
  );
}

// Defers work until the browser is idle, so three.js never competes with
// the page's own loading.
function whenIdle(callback: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 200);
  return () => window.clearTimeout(id);
}

export default function HeroPhone() {
  const stageRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const fallback = fallbackRef.current;
    const icons = iconsRef.current;
    if (!stage || !fallback || !icons || !shouldRenderScene()) return;

    const controller = new AbortController();
    let scene: PhoneScene | null = null;

    const start = async () => {
      const colors = readSceneColors();
      if (!colors) return;
      const { createPhoneScene } = await import("./hero-phone-scene");
      if (controller.signal.aborted) return;

      const compact = !window.matchMedia("(min-width: 768px)").matches;
      const iconSvgs = Array.from(
        icons.querySelectorAll("svg"),
        (svg) => svg.outerHTML,
      );
      scene = await createPhoneScene({
        stage,
        fallback,
        section: stage.closest("section") ?? stage,
        screenUrl: "/hero/app-screen.webp",
        iconSvgs: compact ? iconSvgs.slice(0, COMPACT_ICON_COUNT) : iconSvgs,
        colors,
        compact,
        signal: controller.signal,
      });
      if (controller.signal.aborted) scene?.destroy();
    };

    const cancelIdle = whenIdle(() => {
      start().catch((error: unknown) => {
        // The static phone is still in place, so the page is unaffected;
        // the failure is reported, not swallowed.
        reportError(error);
      });
    });

    return () => {
      controller.abort();
      cancelIdle();
      scene?.destroy();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative aspect-square w-full max-w-md justify-self-center md:max-w-none"
    >
      <div aria-hidden="true" className="bg-glow-primary absolute inset-0" />
      <div
        ref={fallbackRef}
        className="absolute inset-y-1/8 left-1/2 aspect-1970/4096 -translate-x-1/2"
      >
        <Image
          src="/mobile1.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 190px, (min-width: 768px) 15vw, 30vw"
          className="object-contain"
        />
      </div>
      <div ref={iconsRef} hidden>
        {ORBIT_ICONS.map((Icon) => (
          <Icon key={Icon.displayName} size={ICON_SIZE} />
        ))}
      </div>
    </div>
  );
}
