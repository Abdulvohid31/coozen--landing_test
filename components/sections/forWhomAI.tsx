"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import AiCard from "../card/aiCard";
import { useTranslations } from "next-intl";

const data = [
  {
    image: "/card.png",
    title: "ForBusiness",
    text: "ForBusinessDescription"
  },
  {
    image: "/card2.png",
    title: "ForSpecialists",
    text: "ForSpecialistsDescription"
  },
  {
    image: "/card3.png",
    title: "ForFreelancers",
    text: "ForFreelancersDescription" 
  },
  {
    image: "/card4.png",
    title: "ForStudents",
    text: "ForStudentsDescription" 
  }
]

export default function ForWhomAI() {
  const t = useTranslations();
  return (
    <Container   id="coozinAI" className="text-center mb-[40px] md:mb-[60px]">
      {/* Title animation */}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.1 }}
        className="mb-[30px] md:mb-[40px] font-bold text-foreground text-[20px]  md:text-[40px]"
      >
        {t('ForWhomAiTitle')}
      </motion.h3>

      {/* Cards animation container */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-5"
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
        {data.map((items, i) => (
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
            className="rounded-4xl"
            whileTap={{ scale: 0.98 }}
          >
            <AiCard image={items?.image} fullname={t(items?.title)} text={t(items?.text)} />
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
