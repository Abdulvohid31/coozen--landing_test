"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export function useScrollFadeIn() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return { ref, style: { opacity, y } };
}

export const MotionDiv = motion.div;
