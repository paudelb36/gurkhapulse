"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-24 sm:min-h-screen sm:pt-20"
      id="home"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.12, 1], x: [0, -24, 0], y: [0, 18, 0] }}
          className="absolute top-[-12%] right-[-55%] h-[360px] w-[360px] rounded-full bg-primary-fixed-dim/30 blur-[90px] sm:right-[-10%] sm:h-[600px] sm:w-[600px] sm:blur-[120px]"
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          animate={{ scale: [1, 1.16, 1], x: [0, 20, 0], y: [0, -20, 0] }}
          className="absolute bottom-[-12%] left-[-55%] h-[320px] w-[320px] rounded-full bg-secondary-fixed/40 blur-[80px] sm:left-[-10%] sm:h-[500px] sm:w-[500px] sm:blur-[100px]"
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-7xl overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-4xl min-w-0">
          <motion.h1
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            className="mb-6 max-w-full text-[clamp(2.25rem,10.5vw,4.25rem)] leading-[1.04] font-extrabold -tracking-tight break-words text-primary sm:mb-8 sm:text-[clamp(4rem,9vw,6rem)] md:text-8xl"
            initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Building Digital Experiences That{" "}
            <span className="text-on-primary-container">Drive Growth</span>
          </motion.h1>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 max-w-2xl text-lg leading-relaxed text-on-surface-variant sm:text-xl md:mb-12 md:text-2xl"
            initial={{ opacity: 0, y: 22 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            Rooted in resilience, driven by modern technology to craft impactful
            digital solutions.{" "}
          </motion.p>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-3 sm:flex sm:flex-wrap sm:gap-4"
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              className="rounded-xl bg-primary-container px-8 py-4 text-center text-base font-bold text-on-primary transition-opacity hover:opacity-90 sm:text-lg"
              href="/contact"
            >
              Start a Project
            </Link>
            <a
              className="rounded-xl bg-surface-container-high px-8 py-4 text-center text-base font-bold text-on-surface transition-colors hover:bg-surface-container-highest sm:text-lg"
              href="#methodology"
            >
              Our Method
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
