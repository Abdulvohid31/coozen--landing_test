"use client";
import Image from "next/image";
import Container from "../ui-costom/container";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { motion } from "framer-motion";

const TypeArr = ["forClients", "ForWorkers"];

export default function HeroSection() {
  const t = useTranslations();
  const [type, setType] = useState("forClients");

  return (
    <Container  className="flex flex-col   relative md:max-h-[470px] justify-center gap-[30px] md:flex-row  md:mt-[40px] items-center mb-[30px] md:mb-[60px] rounded-b-3xl md:rounded-3xl p-[24px] md:px-[52px] md:py-[70px] bg-[#16191E] overflow-hidden">
      <div className="w-[345px] h-[329px] absolute -top-[150px] -left-[150px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(251,107,37,0.2)_0%,rgba(149,64,22,0)_100%)]"></div>
      <div className="w-[519px] h-[500px] absolute  left-[250xp] -bottom-[250px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(251,107,37,0.2)_0%,rgba(149,64,22,0)_100%)]"></div>
      <div className="w-[596px] h-[568px] absolute  -right-[150px] -top-[250px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(251,107,37,0.2)_0%,rgba(149,64,22,0)_100%)]"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true}}
        className="w-full max-w-[502px] text-center md:text-left"
      >
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          viewport={{ once: true}}
          className="text-white text-[24px] md:text-[40px] text-center font-semibold"
        >
          {t('HeroTitle')}
        </motion.h3>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="text-center"
          transition={{
            ease: "easeInOut",
            // type: "spring",
            stiffness: 300,
            damping: 10,
            duration: 0.5,
            delay: 0.3,
          }}
        >
          <Button
            className="my-5 text-[18px] font-semibold leading-6 px-[21px] py-[26px] relative overflow-hidden group"
            variant={"secondary"}
          >
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              {t('startChatAI')}
            </span>

            <span className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out rounded-md" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true}}
          className="flex max-w-[350px] relative mx-auto  pb-2 cursor-pointer justify-center text-[#F0F0F0] gap-[30px]"
        >
          {TypeArr.map((item, index) => (
            <p
              onClick={() => setType(item)}
              key={index}
              className={`${
                item === type ? "" : "opacity-35"
              } w-[160px] text-[16px] md:text-[20px] text-center font-medium`}
            >
              {t(item)}
            </p>
          ))}

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 160, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            viewport={{ once: true}}
            className={`${
              type === "forClients" ? "left-0" : "left-[150px] md:left-[190px]"
            } bottom-0 absolute transition-all duration-300 ease-in-out h-[1px] bg-white`}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          viewport={{ once: true}}
          className="text-[16px] md:text-[20px] mx-auto text-center max-w-[502px] font-light text-[#F0F0F0] mt-4"
        >
        Сoozin с помощью искусственного интеллекта находит правильного специалиста под любую задачу
        </motion.p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true}}
        className="flex w-full max-w-[500px] justify-center"
      >
        <Image
          src="/aiImage.png"
          alt="Hero Image"
          width={500}
          height={372}
          className="w-full max-w-[500px] object-contain"
        />
      </motion.div>

    </Container>
  );
}
