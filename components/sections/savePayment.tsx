"use client";
import { motion } from "framer-motion";
import Container from "../ui-costom/container";
import SavePaymentCard from "../card/savePaymentCard";
import { useTranslations } from "next-intl";

const cards = [
  { number: 1, title: "Холдирование средств", description: "Оплата резервируется на платформе до завершения работы." },
  { number: 2, title: "Гарантия выплат", description: "Исполнитель получает деньги только после подтверждения клиента." },
  { number: 3, title: "Проверенная система", description: "Отзывы, рейтинг и AI-контроль защищают обе стороны.", isIcons: false },
];


export default function SavePayment() {
  const t = useTranslations();
  return (
    <div  id="safety" className="py-[40px]  md:py-[80px] bg-[#202020] md:max-h-[576px] text-white overflow-hidden">
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center px-[15px] mb-4 font-bold text-[20px] md:text-[40px]"
      >
        {t('savePaymentTitle')}
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-center px-[15px] mb-[30px] md:mb-[50px] mx-auto max-w-[736px]"
      >
        {t('savePaymentDescription')}
        
      </motion.p>

      <Container>
        <motion.div
          className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 gap-[45px] md:gap-[60px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, width:0 },
                visible: { opacity: 1, width: "100%" },
              }}
              transition={{ duration: 0.7, ease: "backInOut" }}
              whileHover={{
                scale: 1.05,
                y: -5,
                boxShadow: "0px 8px 25px rgba(0,0,0,0.2)",
              }}
              className="w-full"
            >
              <SavePaymentCard {...card} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </div>
  );
}
