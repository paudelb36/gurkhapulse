/* eslint-disable @next/next/no-img-element */
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  aspect: string;
  alt: string;
  src: string;
  category: string;
  title: string;
};

export function ProjectCard({
  aspect,
  alt,
  src,
  category,
  title,
}: ProjectCardProps) {
  return (
    <motion.div
      className="group mb-8 cursor-pointer break-inside-avoid"
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      <div
        className={`mb-6 overflow-hidden rounded-xl bg-surface-container ${aspect}`}
      >
        <img
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          src={src}
        />
      </div>
      <div className="flex items-start justify-between">
        <div>
          <p className="mb-2 text-sm font-bold tracking-widest text-on-primary-container uppercase">
            {category}
          </p>
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <ArrowUpRight
          aria-hidden="true"
          className="h-6 w-6 text-primary-container opacity-0 transition-opacity group-hover:opacity-100"
        />
      </div>
    </motion.div>
  );
}
