"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type IconTileProps = {
  children: ReactNode;
  /** Classes of the tile itself (size, tile-accent / tile-light, ...). */
  className?: string;
  /** Classes of the layer that carries the icon. */
  iconClassName?: string;
};

// A decorative icon tile whose icon drifts gently on its own and, when the
// pointer enters the surrounding card (the nearest [data-icon-host]), spins
// once in 3D with a small pop. The tile never moves — only the icon inside
// it — and reduced motion leaves everything still.
export function IconTile({
  children,
  className,
  iconClassName,
}: IconTileProps) {
  const tileRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tile = tileRef.current;
    const icon = iconRef.current;
    if (!tile || !icon) return;
    const host = tile.closest<HTMLElement>("[data-icon-host]") ?? tile;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(icon, { transformPerspective: 400 });
      gsap.to(icon, {
        y: -3,
        rotation: gsap.utils.random(4, 8) * (Math.random() < 0.5 ? -1 : 1),
        duration: gsap.utils.random(1.4, 2.2),
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: gsap.utils.random(0, 1),
      });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
      }
      const spin = gsap
        .timeline({ paused: true })
        .to(icon, { rotationY: 360, duration: 0.8, ease: "power3.inOut" }, 0)
        .to(
          icon,
          {
            scale: 1.3,
            duration: 0.4,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
          },
          0,
        );
      const onEnter = () => {
        spin.restart();
      };
      host.addEventListener("pointerenter", onEnter);
      return () => host.removeEventListener("pointerenter", onEnter);
    });

    return () => media.revert();
  }, []);

  return (
    <span ref={tileRef} aria-hidden="true" className={className}>
      <span
        ref={iconRef}
        className={cn("flex items-center justify-center", iconClassName)}
      >
        {children}
      </span>
    </span>
  );
}
