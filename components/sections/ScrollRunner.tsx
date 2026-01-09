"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import { useRef, useEffect } from "react";
import runningAnimation from "@/public/running.json";
import Image from "next/image";
import ladderImg from "@/public/ladder.png";

export default function ScrollRunner() {
  const { scrollYProgress } = useScroll();
  const runnerRef = useRef<LottieRefCurrentProps>(null);

  // Move from bottom to top
  const y = useTransform(scrollYProgress, [0, 1], [800, 0]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (runnerRef.current) {
        const totalFrames = runnerRef.current.getDuration(true);
        runnerRef.current.goToAndStop(latest * (totalFrames || 0 ), true);
      }
    });
  }, [scrollYProgress]);

  return (
    <>
      <div className="fixed h-screen right-3 bottom-0 overflow-hidden top-0 flex flex-col items-end justify-center pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <Image
            key={i}
            src={ladderImg}
            alt="Ladder"
            className="object-contain  translate-x-12.5  w-[140px]"
            priority
          />
        ))}
      </div>

      <motion.div
        style={{
          position: "fixed",
          top: 0,
          right: "0px",
          y, // only vertical movement
          zIndex: 50,
          pointerEvents: "none",
        }}
      >
        <Lottie
          lottieRef={runnerRef}
          animationData={runningAnimation}
          loop={false}
          autoplay={false}
          style={{ width: 120, height: 120 }}
        />
      </motion.div>
    </>
  );
}
