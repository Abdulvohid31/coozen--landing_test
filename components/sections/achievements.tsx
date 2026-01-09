"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";

import AchievementCard from "../card/achievementCard";
import { useTranslations } from "next-intl";

const achievementsData = [
  { number: 1, title: "performers", text: "1900+" },
  { number: 2, title: "serviceCategories", text: "120" },
  { number: 3, title: "ordersPerMonth", text: "1200+" },
  { number: 4, title: "securePayments", text: "2 млн" },
]

export default function Achievements() {
  const t = useTranslations();
  return (
    <Container id="results" className="text-center  z-20 relative bg-background mt-[40px] md:mt-[134px] mb-[60px]">
      {/* Title animation */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.1 }}
        className="mb-[24px] md:mb-[40px]  font-bold text-foreground text-[24px] md:text-[40px]"
      >
       {t('AchievementsTitle')}
      </motion.h3>

      {/* Cards animation container */}
      <motion.div
        className="grid grid-cols-2 gap-[12px] md:gap-5 sm:grid-cols-2 md:grid-cols-4  w-full  "
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {achievementsData.map((item, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20, scale: 0.95 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{
              scale: 1.05,
              y: -8,
              boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.15)",
            }}
            className="rounded-4xl w-full"
            whileTap={{ scale: 0.98 }}
          >
            <AchievementCard title={item?.text} text={t(item?.title)} />
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
