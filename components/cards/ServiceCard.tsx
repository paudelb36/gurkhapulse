"use client";

import { motion } from "framer-motion";

import type { IconComponent } from "@/components/types";

type ServiceCardProps = {
  icon: IconComponent;
  title: string;
  text: string;
};

export function ServiceCard({ icon: Icon, title, text }: ServiceCardProps) {
  return (
    <motion.div
      className="group rounded-xl border border-transparent bg-surface-container-lowest p-8 transition-all duration-500 hover:border-outline-variant/20 hover:shadow-xl"
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.015 }}
    >
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container/10 transition-colors duration-300 group-hover:bg-primary-container group-hover:text-on-primary">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </div>
      <h3 className="mb-4 text-xl font-bold">{title}</h3>
      <p className="leading-relaxed text-on-surface-variant">{text}</p>
    </motion.div>
  );
}
