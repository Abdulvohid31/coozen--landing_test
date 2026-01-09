"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import FaqCard from "../card/faqCard";
import { useTranslations } from "next-intl";

export default function Faq() {
  const [active, setActive] = useState<number | null>(null);
  const t = useTranslations();

  const cards = [
    {
      question: `Как работает Coozin AI?`,
      answer: `Coozin AI помогает быстро подобрать подходящего специалиста. Просто напишите, какую услугу вы хотите заказать — и система предложит проверенных исполнителей.`,
    },
    {
      question: `Нужно ли скачивать приложение, чтобы сделать заказ?`,
      answer: `Coozin AI помогает быстро подобрать подходящего специалиста. Просто напишите, какую услугу вы хотите заказать — и система предложит проверенных исполнителей.`,
    },
    {
      question: `Как проходит оплата?`,
      answer: `Coozin AI помогает быстро подобрать подходящего специалиста. Просто напишите, какую услугу вы хотите заказать — и система предложит проверенных исполнителей.`,
    },
    {
      question: `Можно ли стать исполнителем?`,
      answer: `Coozin AI помогает быстро подобрать подходящего специалиста. Просто напишите, какую услугу вы хотите заказать — и система предложит проверенных исполнителей.`,
    },
    {
      question: `Какие услуги доступны?`,
      answer: `Coozin AI помогает быстро подобрать подходящего специалиста. Просто напишите, какую услугу вы хотите заказать — и система предложит проверенных исполнителей.`,
    },
  ];

  return (
    <Container
      id="faq"
      className="py-[40px] z-20 relative bg-background md:py-[80px]"
    >
      <motion.h3
        className="text-center mb-[40px] text-[20px]  md:text-[40px] font-bold"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
      >
        {t("faqTitle")}
      </motion.h3>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <FaqCard
              question={card.question}
              answer={card.answer}
              isActive={active === index}
              onClick={() => setActive(active === index ? null : index)}
            />
          </motion.div>
        ))}
      </motion.div>
    </Container>
  );
}
