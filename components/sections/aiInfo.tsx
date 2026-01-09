"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import Image from "next/image";
import NewNotification from "../card/newNotification";

// ✅ Animation presets
const animations = {
  fadeUp: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
  slideRight: { hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } },
  slideLeft: { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } },
};
const sections = [
  {
    id: 1,
    title: "ИИ поможет найти специалиста за пару кликов",
    text: "Встроенный чат с ИИ мгновенно подберёт специалиста под любую задачу — быстро, удобно и без лишних поисков",
    image: "/iiImage.png",
    sectionComponent: NewNotification,
    layout: "center",
  },
  {
    id: 2,
    title: "Работай, зарабатывай,  развивайся",
    text: `AI сам подбирает заказы. Ты просто принимаешь, выполняешь и получаешь оплату.`,
    image: null,
    layout: "right",
    sectionComponent: NewNotification,
    children: [
      "AI сам подбирает подходящие заказы",
      "Ты выбираешь, что выполнять",
      "Выполняешь задания легко и удобно",
      "Получаешь оплату сразу",
    ]
  },
  {
    id: 3,
    title: "AI всё делает за тебя",
    text: "Система подбирает специалиста, оформляет заказ и обеспечивает безопасную оплату.",
    image: "/aiImage3.png",
    layout: "left",
    sectionComponent:null,
    children: [
      "Находит подходящего специалиста",
      "Гарантия выплаты средств",
      "Обеспечивает безопасную оплату",
    ]
  },
  {
    id: 4,
    title: "Стабильные заказы и честная оплата",
    text: "AI находит клиентов, ты растёшь в рейтинге и получаешь деньги напрямую.",
    image: null,
    sectionComponent: NewNotification,
    layout: "right",
    children: [
      "AI помогает находить клиентов",
      "Ты растёшь в рейтинге",
      "Получаешь прямой доход",
      "Постоянные возможности для роста",
    ]
  },
];

export default function AiInfo() {
  return (
    <>
      {sections.map(({ id, title, text, image, sectionComponent,layout }) => {
        const isCenter = layout === "center";
        const isLeft = layout === "left";

        // Determine animation directions
        const imageAnim = isCenter
          ? animations.fadeUp
          : isLeft
          ? animations.slideLeft
          : animations.slideRight;

        const textAnim = isCenter
          ? animations.fadeUp
          : isLeft
          ? animations.slideRight
          : animations.slideLeft;

        return (
          <Container
            key={id}
            className={`${
              isCenter
                ? "text-center mb-[80px]"
                : "flex flex-col md:flex-row  z-20 relative bg-background items-center justify-between gap-5 md:gap-8 mb-[40px] md:mb-[80px]"
            } ${isLeft ? "md:flex-row-reverse" : ""}`}
          >
            <motion.div
              variants={textAnim}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.1 }}
              className={`${isCenter ? "mx-auto" : "flex-1"}`}
            >
              <h3
                className={`text-[20px] md:text-[40px] font-bold mb-4 ${
                  isCenter ? "" : "text-left"
                }`}
              >
                {title}
              </h3>
              <p
                className={` text-[16px] md:text-[24px] font-light ${
                  isCenter ? "max-w-[736px] mx-auto" : "max-w-[736px]"
                }`}
              >
                {text}
              </p>
                
            </motion.div>

            <motion.div
              variants={imageAnim}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: false, amount: 0.1 }}
              className={`${isCenter ? "mt-10" : "flex-1"}`}
            >
              {image ? (
                <Image
                  src={image}
                  alt={title}
                  width={1200}
                  height={477}
                  className="w-full md:h-[477px] object-cover rounded-3xl shadow-lg"
                />
              ) : (
                sectionComponent ?  sectionComponent():""
              )}
            </motion.div>
          </Container>
        );
      })}
    </>
  );
}
