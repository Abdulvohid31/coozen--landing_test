"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type TiltProps = {
  children: ReactNode;
  className?: string;
};

const MAX_TILT = 7;

// Leans its content towards the pointer in 3D and lifts it slightly. Mouse
// and trackpad only, and never under reduced motion; keyboard focus and touch
// get the plain card.
export function Tilt({ children, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        gsap.set(element, { transformPerspective: 900 });
        const options = { duration: 0.5, ease: "power3.out" };
        const rotateX = gsap.quickTo(element, "rotationX", options);
        const rotateY = gsap.quickTo(element, "rotationY", options);
        const lift = gsap.quickTo(element, "y", options);

        const onMove = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width - 0.5;
          const y = (event.clientY - box.top) / box.height - 0.5;
          rotateY(x * MAX_TILT * 2);
          rotateX(-y * MAX_TILT * 2);
          lift(-4);
        };
        const onLeave = () => {
          rotateX(0);
          rotateY(0);
          lift(0);
        };

        element.addEventListener("pointermove", onMove);
        element.addEventListener("pointerleave", onLeave);
        return () => {
          element.removeEventListener("pointermove", onMove);
          element.removeEventListener("pointerleave", onLeave);
        };
      },
    );

    return () => media.revert();
  }, []);

  return (
    <div ref={ref} className={cn("h-full", className)}>
      {children}
    </div>
  );
}
