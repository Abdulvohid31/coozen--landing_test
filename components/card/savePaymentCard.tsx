"use client";
import { useIsMobile } from "@/hooks/useIsMobile";
import { motion } from "framer-motion";
import Image from "next/image";

export default function SavePaymentCard({
  number,
  title,
  description,
  isIcons = true,
}: {
  number: number;
  title: string;
  description: string;
  isIcons?: boolean;
}) {
  const isMobile = useIsMobile();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
      className="relative w-full rounded-2xl p-px"
    >
      <motion.div
        className="absolute inset-0 rounded-2xl bg-linear-to-r from-primary via-[#f9a710] to-[#FFFFFF]"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% 200%",
          zIndex: 0,
        }}
      />

      <div className="relative z-10 rounded-2xl bg-linear-to-l from-[#343434] via-[#3b3b3b] to-[#4b4b4b] p-5">
        <div className="rounded-full text-[20px] font-bold h-10 w-10 flex items-center justify-center bg-primary text-white">
          {number}
        </div>
        <h4 className="font-bold text-[24px] mt-[18px] text-nowrap mb-2">
          {title}
        </h4>
        <motion.div
      initial={{ opacity: 0, height: 0 }}
      whileInView={{ opacity: 1,height:"auto" }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.3 }}
    >

        <p className="text-[16px] font-medium mb-[82px]">{description}</p>
    </motion.div>
      </div>

      {isIcons && (
        <motion.div
          animate={
            isMobile
              ? {
                  y: [0, 8, 0],
                  opacity: [0.4, 1, 0.4],
                  scale: [1, 1.1, 1],
                }
              : {
                  x: [0, 8, 0],
                  opacity: [0.4, 1, 0.4],
                  scale: [1, 1.1, 1],
                }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[49%] md:-right-[52px] -bottom-6 md:bottom-[49%]"
        >
          <Image
            src="/lineLeft.svg"
            className="rotate-90 sm:rotate-0 w-[36px] md:w-[52px]"
            width={52}
            height={10}
            alt=""
          />
        </motion.div>
      )}
    </motion.div>
  );
}
