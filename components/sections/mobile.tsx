"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function MobileSection() {
  const t = useTranslations()
  return (
    <Container className="mb-[40px] md:mb-[80px]">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="max-w-[1070px] flex flex-wrap py-[20px] md:py-0 md:flex-nowrap items-center justify-between gap-10 mx-auto bg-linear-to-r from-[#F17134] to-[#E95109] px-[30px] md:px-[80px] rounded-3xl overflow-hidden"
      >
        {/* Left side (text) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
          className="w-full max-w-[412px]"
        >
          <h3 className="text-[36px] font-semibold text-white">{t('mobileTitle')}</h3>
          <p className="text-[20px] mb-[20px] md:mb-[128px] text-white mt-4">
          {t('mobileDescription')}
          </p>
          <div className="flex items-center gap-4">
            {[{ src: "/platstore.svg" }, { src: "/apple.svg" }].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
              >
                <Image
                  width={155}
                  height={52}
                  alt="download"
                  src={item.src}
                  className="cursor-pointer"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right side (phones) */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
          className="flex items-end"
        >
          <motion.div
            whileHover={{ y: -8, rotate: -1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <Image
              className="w-[100px] md:h-[374px] md:w-[200px] z-10 object-contain"
              src="/mobile.png"
              width={200}
              height={374}
              alt="mobile"
            />
          </motion.div>
       
            <Image
              className=" w-[100px] md:h-[415px] md:w-[208px] -ml-[25px] object-contain"
              src="/mobile1.png"
              width={208}
              height={415}
              alt="mobile"
            />
        </motion.div>
      </motion.div>
    </Container>
  );
}
