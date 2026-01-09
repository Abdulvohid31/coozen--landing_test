"use client";
import Link from "next/link";
import Container from "../ui-costom/container";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../ui-costom/languageSwitcher.tsx";
import { ChevronRight, Menu, X } from "lucide-react";
import { useScroll, motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useRouter } from "next/navigation";

const navbarMenu = [
  {
    title: "coozinAI",
    href: "/#coozinAI",
  },
  {
    title: "safety",
    href: "/#safety",
  },
  {
    title: "results",
    href: "/#results",
  },
  {
    title: "faq",
    href: "/#faq",
  },
];

export default function Navbar() {
  const t = useTranslations();
  const { scrollYProgress } = useScroll();
  const router = useRouter();
  return (
    <header className="w-full sticky top-0 z-100 bg-background border-border border py-5">
      <motion.div
        id="scroll-indicator"
        style={{
          scaleX: scrollYProgress,
          position: "fixed",
          zIndex: 1000,
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          originX: 0,
          backgroundColor: "#fb6b23",
        }}
      />
      <Container className="flex items-center  gap-6">
        <Link
          href={"/"}
          className="text-primary text-[24px] mr-auto md:mr-0   cursor-pointer font-semibold"
        >
          coozin
        </Link>
        <div className=" md:flex hidden items-center mx-auto gap-6">
          {navbarMenu.map((item, index) => {
            return (
              <Link
                key={index}
                href={item.href}
                className="text-[14px] font-medium text-foreground"
              >
                {t(item.title)}
              </Link>
            );
          })}
        </div>
        <LanguageSwitcher />
        <Button className="md:inline-block  hidden">{t("contact")}</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Menu className="inline-block md:hidden" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="mt-8 mx-auto mr-2 p-4 w-[365px]"
            align="start"
          >
            <div className="flex justify-end">
              <DropdownMenuItem className="inline-block ml-auto p-2">
                <X className="cursor-pointer text-black" size={18} />
              </DropdownMenuItem>
            </div>
            <DropdownMenuGroup>
              {navbarMenu?.map((item, index) => (
                <DropdownMenuItem
                  onClick={() => router.push(item?.href)}
                  key={index}
                >
                  {t(item?.title)}
                  <DropdownMenuShortcut>
                    <ChevronRight />
                  </DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <Button className="ml-3 mt-6">{t("contact")}</Button>
          </DropdownMenuContent>
        </DropdownMenu>
      </Container>
    </header>
  );
}
