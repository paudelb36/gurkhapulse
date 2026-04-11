"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type NavbarProps = {
  homePage?: boolean;
};

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ homePage = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function getHref(href: string) {
    return href.startsWith("#") && !homePage ? `/${href}` : href;
  }

  return (
    <>
      <nav className="tonal-transition fixed inset-x-0 top-0 z-50 max-w-[100vw] overflow-x-clip border-b border-outline-variant/40 bg-surface/95 shadow-sm backdrop-blur-xl dark:bg-surface/95">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 lg:px-8 lg:py-4">
          <Link
            className="min-w-0 shrink text-xl font-bold tracking-tighter text-primary"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              alt="GurkhaPulse Logo"
              className="h-auto w-28 max-w-[calc(100vw-4.75rem)] sm:w-40 lg:w-60"
              height={40}
              priority
              src="/gurkhapulse-logo.png"
              width={240}
            />
          </Link>
          <div className="hidden items-center space-x-8 md:flex">
            {navItems.map((item, index) => {
              const isHome = index === 0;

              return (
                <Link
                  className={
                    isHome && homePage
                      ? "border-b-2 border-primary-container pb-1 font-medium text-primary-container transition-colors"
                      : "text-on-surface-variant transition-colors hover:text-primary-container"
                  }
                  href={getHref(item.href)}
                  key={item.label}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <Link
            className="hidden scale-95 rounded-xl bg-primary-container px-6 py-2.5 font-semibold text-on-primary transition-all duration-300 hover:opacity-80 active:scale-100 lg:inline-flex"
            href="/contact"
          >
            Get Started
          </Link>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="relative z-[70] inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-container text-on-primary transition-opacity hover:opacity-90 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.85 }}
                  initial={{ opacity: 0, rotate: -90, scale: 0.85 }}
                  key="close"
                  transition={{ duration: 0.18 }}
                >
                  <X aria-hidden="true" className="h-6 w-6" />
                </motion.span>
              ) : (
                <motion.span
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.85 }}
                  initial={{ opacity: 0, rotate: 90, scale: 0.85 }}
                  key="open"
                  transition={{ duration: 0.18 }}
                >
                  <Menu aria-hidden="true" className="h-6 w-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] overflow-hidden bg-primary text-on-primary md:hidden"
            exit={{ opacity: 0, transition: { duration: 0.28 } }}
            initial={{ opacity: 0 }}
          >
            <motion.div
              animate={{ scale: 1.1, opacity: 0.16 }}
              className="absolute -top-28 -right-28 h-80 w-80 rounded-full bg-primary-fixed blur-[80px]"
              initial={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.div
              animate={{ scale: 1.1, opacity: 0.12 }}
              className="absolute -bottom-28 -left-28 h-80 w-80 rounded-full bg-secondary-fixed blur-[80px]"
              initial={{ scale: 0.7, opacity: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.div
              animate={{ y: 0, opacity: 1 }}
              className="relative flex min-h-svh flex-col px-6 pb-8 pt-28"
              exit={{ y: 24, opacity: 0, transition: { duration: 0.2 } }}
              initial={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate="visible"
                className="flex flex-1 flex-col justify-center gap-2"
                initial="hidden"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.12,
                    },
                  },
                }}
              >
                {navItems.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, x: -28, filter: "blur(8px)" },
                      visible: {
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                        transition: { duration: 0.45 },
                      },
                    }}
                  >
                    <Link
                      className="block rounded-xl px-2 py-4 text-5xl font-black leading-none tracking-tight text-primary-fixed transition-colors hover:text-on-primary"
                      href={getHref(item.href)}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 18 }}
                transition={{ delay: 0.45, duration: 0.45 }}
              >
                <Link
                  className="flex w-full items-center justify-center rounded-xl bg-primary-fixed px-6 py-4 text-lg font-bold text-on-primary-fixed"
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                >
                  Get Started
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
