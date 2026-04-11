import { Mail } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";

export function CtaSection() {
  return (
    <section className="bg-surface-container py-20 sm:py-24 lg:py-32" id="contact">
      <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-10 text-3xl font-bold -tracking-tight text-primary sm:text-4xl md:mb-12 md:text-6xl">
          Let&apos;s build something great together.
        </h2>
        <Link
          className="mx-auto flex w-full items-center justify-center gap-3 rounded-xl bg-primary-container px-8 py-4 text-lg font-bold text-on-primary transition-all hover:opacity-90 sm:w-fit sm:px-12 sm:py-5 sm:text-xl"
          href="/contact"
        >
          Contact Us
          <Mail aria-hidden="true" className="h-6 w-6" />
        </Link>
      </Reveal>
    </section>
  );
}
