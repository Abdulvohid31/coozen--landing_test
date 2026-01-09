"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useTranslations } from "next-intl";

export default function UserMap() {
  const ismobile = useIsMobile()
  const t = useTranslations()
  return (
    <div className="mb-10 flex items-end md:pb-0 pb-[20px] md:items-center w-full h-[458px] relative bg-foreground overflow-hidden">
      <Container className="flex items-center justify-between">
        {/* Left Text Block */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="bg-white md:ml-[130px] my-auto w-full max-w-[597px] rounded-2xl  px-10 py-[26px] shadow-xl"
        >
          <motion.h3
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-primary text-[16px] md:text-[24px] font-bold"
          >
            COOZIN
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-[18px] mb-2 font-bold text-[22px] md:text-[30px]"
          >
            {t('userMapTitle')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[16px] md:text-[20px]"
          >
            {t('userMapDescription')}
          </motion.p>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className={`absolute top-[20px]  md:bottom-0  ${ismobile? "left-[20px]": "right-0"}`}
        >
          <Image
            width={706}
            height={458}
            src="/mapUser.png"
            alt="Map showing users"
            className="max-w-none w-[319px] md:w-[706px]"
          />
        </motion.div>
      </Container>
    </div>
  );
};