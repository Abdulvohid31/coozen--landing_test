"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState, useLayoutEffect } from "react";

export default function FaqCard({
  question,
  answer,
  isActive,
  className,
  onClick,
}: {
  question: string;
  answer: string;
  className?: string;
  isActive?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (ref.current) {
      setHeight(ref.current.scrollHeight);
    }
  }, [isActive]);

  return (
    <div
      onClick={onClick}
      className={`w-full cursor-pointer border rounded-3xl mb-4 p-[16px] md:p-[24px] transition-all duration-300 ${
        isActive ? "bg-[#F6F8FA] shadow-md" : "hover:bg-[#F9FAFB]"
      } ${className ?? ""}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-[18px] md:text-[18px]">{question}</h3>
        <motion.div
          animate={{ rotate: isActive ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        <motion.div
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isActive ? height : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          className={`overflow-hidden border-t border-border ${isActive ? "mt-6":""}`}
        >
          <div ref={ref} className="pt-6">
            <p className="text-[18px]">{answer}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
