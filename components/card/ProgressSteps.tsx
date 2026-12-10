"use client";

import { useEffect, useRef } from "react";

import { gsap } from "@/lib/gsap";

type ProgressStepsProps = {
  steps: readonly string[];
};

// Numbered steps joined by a track that fills as the reader scrolls through
// them; each number lights up when the fill reaches it. Under reduced motion
// the track is simply full.
export default function ProgressSteps({ steps }: ProgressStepsProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const fills = list.querySelectorAll("[data-step-fill]");
    const markers = list.querySelectorAll("[data-step-marker]");

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: list,
          start: "top 80%",
          end: "bottom 45%",
          scrub: 0.6,
        },
      });
      markers.forEach((marker, index) => {
        timeline.fromTo(
          marker,
          { scale: 0.7, opacity: 0.35 },
          { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" },
          index,
        );
        const fill = fills[index];
        if (fill) {
          timeline.fromTo(
            fill,
            { scaleX: 0, scaleY: 0 },
            { scaleX: 1, scaleY: 1, duration: 0.7, ease: "none" },
            index + 0.3,
          );
        }
      });
    });

    return () => media.revert();
  }, []);

  return (
    <ol
      ref={listRef}
      className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
    >
      {steps.map((step, index) => (
        <li key={step} className="group relative flex gap-4 lg:flex-col">
          <div className="relative flex shrink-0 flex-col items-center lg:flex-row">
            <span
              data-step-marker
              aria-hidden="true"
              className="tile-accent flex size-12 items-center justify-center text-lg font-semibold"
            >
              {index + 1}
            </span>
            <span
              aria-hidden="true"
              className="relative mt-2 w-0.5 flex-1 overflow-hidden rounded-full bg-border group-last:hidden sm:hidden lg:mt-0 lg:ml-4 lg:block lg:h-0.5 lg:w-auto"
            >
              <span
                data-step-fill
                className="absolute inset-0 origin-top bg-primary lg:origin-left"
              />
            </span>
          </div>
          <h3 className="pt-3 text-lg font-semibold text-foreground lg:pt-0">
            {step}
          </h3>
        </li>
      ))}
    </ol>
  );
}
