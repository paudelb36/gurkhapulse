"use client";

import { motion } from "framer-motion";

import type { IconComponent } from "@/components/types";

type ProcessStepProps = {
  number: string;
  icon: IconComponent;
  title: string;
  text: string;
};

export function ProcessStep({
  number,
  icon: Icon,
  title,
  text,
}: ProcessStepProps) {
  return (
    <motion.div
      className="relative"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 6 }}
    >
      <div className="absolute -top-8 -left-4 text-7xl font-black text-white/5">
        {number}
      </div>
      <div className="relative">
        <Icon aria-hidden="true" className="mb-6 h-10 w-10 text-primary-fixed" />
        <h3 className="mb-4 text-xl font-bold">{title}</h3>
        <p className="leading-relaxed text-white/60">{text}</p>
      </div>
    </motion.div>
  );
}
