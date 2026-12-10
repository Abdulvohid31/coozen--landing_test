"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type FloatingTile = {
  icon: ReactNode;
  tone: "accent" | "light";
  /** Centre of the tile, as fractions of the stage width and height. */
  x: number;
  y: number;
  /** Edge length as a fraction of the stage height. */
  size: number;
  /** Resting tilt in degrees. */
  tilt: number;
};

type FloatingTilesProps = {
  tiles: readonly FloatingTile[];
  className?: string;
};

// Decorative cluster of glossy icon tiles, the CSS twin of the 3D tiles in
// the home hero. They pop in with CSS (no JavaScript needed to see them);
// GSAP then lets them float in 3D, lean towards the pointer and drift apart
// as the section scrolls away. Reduced motion keeps them still.
export default function FloatingTiles({
  tiles,
  className,
}: FloatingTilesProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    // Each tile has three layers: the outer one is placed and popped in by
    // CSS, the middle one is moved by GSAP, the inner one carries the tilt —
    // so CSS and GSAP never write the same transform.
    const items = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-tile-motion]"),
    );
    const section = stage.closest("section") ?? stage;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(items, { transformPerspective: 700 });
      items.forEach((item, index) => {
        const depth = 0.6 + (index % 3) * 0.3;
        gsap.to(item, {
          y: `-=${8 + index * 3}`,
          rotationX: index % 2 === 0 ? 14 : -12,
          rotationY: index % 2 === 0 ? -16 : 18,
          duration: 2.6 + index * 0.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: index * 0.2,
        });
        gsap.to(item, {
          yPercent: -60 * depth,
          xPercent: (index % 2 === 0 ? -1 : 1) * 30 * depth,
          rotation: (index % 2 === 0 ? -1 : 1) * 25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
      }
      const movers = items.map((item, index) => ({
        reach: 10 + (index % 3) * 8,
        moveX: gsap.quickTo(item, "x", { duration: 0.8, ease: "power3.out" }),
      }));
      const onMove = (event: PointerEvent) => {
        const x = (event.clientX / window.innerWidth) * 2 - 1;
        movers.forEach(({ reach, moveX }) => moveX(x * reach));
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    });

    return () => media.revert();
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className={cn("pointer-events-none relative pop-in-sequence", className)}
    >
      {tiles.map(({ icon, tone, x, y, size, tilt }, index) => (
        <div
          key={index}
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${x * 100}%`,
            top: `${y * 100}%`,
            height: `${size * 100}%`,
          }}
        >
          <div data-tile-motion className="size-full">
            <div
              className={cn(
                "flex size-full items-center justify-center *:size-3/5",
                tone === "accent" ? "tile-accent" : "tile-light",
              )}
              style={{ rotate: `${tilt}deg` }}
            >
              {icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
