"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Element to render; a list keeps its semantics when its items stagger. */
  as?: "div" | "ul" | "ol";
  /** Reveal the direct children one after another instead of as one block. */
  stagger?: boolean;
};

// The shared entrance animation: content rises in once, when it scrolls into
// view. Content already on screen at load is left alone (no hide-and-show
// flash), and nothing moves when the user prefers reduced motion. Opacity is
// used instead of visibility so hidden content stays reachable by keyboard.
export function Reveal({
  children,
  className,
  as: Component = "div",
  stagger = false,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (ScrollTrigger.isInViewport(element, 0.1)) return;
      const targets = stagger ? Array.from(element.children) : element;
      gsap.from(targets, {
        opacity: 0,
        y: 32,
        rotationX: stagger ? -14 : 0,
        transformPerspective: 900,
        transformOrigin: "50% 100%",
        duration: 0.8,
        ease: "power3.out",
        stagger: stagger ? 0.09 : 0,
        clearProps: "transform",
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
      });
    });

    return () => media.revert();
  }, [stagger]);

  return (
    <Component
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
