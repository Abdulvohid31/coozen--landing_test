"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Partners() {
  const t = useTranslations()
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12, // delay between each card
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <>
      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center mb-[24px] text-[30px] font-bold"
      >
        {t('partnors')}
      </motion.h3>

      <Container>
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mb-[60px]"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              transition={{ duration: 0.5, ease: "easeOut" }}
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
              }}
              className="w-full flex items-center justify-center rounded-[20px] bg-[#DCDCDC33] h-[124px] transition-transform duration-300"
            >
              <Image width={170} height={40} alt="partner" src="/partners.svg" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
             initial={{ opacity: 0, y: 10 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, ease: "easeOut" }}
             viewport={{ once: false, amount: 0.1 }}
              className={`mt-10`}
            >
              <Image
                src={'/ChatGPT.png'}
                alt={"title"}
                width={1200}
                height={477}
                className="w-full md:h-[477px] mb-10 object-cover rounded-3xl shadow-lg"
              />
            </motion.div>
      </Container>

      
    </>
  );
}
