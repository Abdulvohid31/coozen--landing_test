"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function StickyPhoneSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // OPTIONAL: small smooth animation
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto flex max-w-7xl gap-20 px-6 py-32"
    >
      {/* LEFT CONTENT */}
      <div className="flex-1 space-y-40">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl bg-white p-10 shadow"
          >
            <h2 className="text-3xl font-semibold">Section {i + 1}</h2>
            <p className="mt-4 text-gray-600">
              Scroll content. Phone stays fixed.
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT PHONE */}
      <div className="w-[420px]">
        <motion.div
          style={{ rotate, y }}
          className="sticky top-28"
        >
          <Image
            src="/photo.png"
            alt="Phone"
            width={420}
            height={860}
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
