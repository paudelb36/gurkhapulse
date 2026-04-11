/* eslint-disable @next/next/no-img-element */

import { Reveal } from "@/components/motion/Reveal";

export function AboutSection() {
  return (
    <section className="overflow-hidden py-20 sm:py-24 lg:py-32" id="about">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <span className="mb-4 block text-sm font-bold tracking-widest text-primary-container uppercase">
              Our Philosophy
            </span>
            <h2 className="mb-6 text-3xl leading-tight font-bold -tracking-tight text-primary sm:text-4xl md:mb-8 md:text-6xl">
              We don&apos;t just build sites; we architect digital legacies.
            </h2>
            <p className="mb-6 text-base leading-relaxed text-on-surface-variant sm:text-lg">
              GurkhaPulse Technology was founded on the principles of
              reliability and innovation. We combine the steadfast strength of
              our namesake with the dynamic pulse of modern technology.
            </p>
            <p className="text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Our team of designers and engineers work at the intersection of
              aesthetic precision and functional excellence, ensuring every
              project is as robust as it is beautiful.
            </p>
          </Reveal>
          <Reveal
            className="relative mx-auto w-full max-w-md pb-12 lg:col-span-5 lg:max-w-none lg:pb-0"
            delay={0.12}
            y={20}
          >
            <div className="aspect-square overflow-hidden rounded-full bg-gradient-to-br from-primary-container to-primary p-4 shadow-2xl sm:p-8">
              <div className="flex h-full w-full items-center justify-center rounded-full">
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop"
                  alt="Technology foundations and digital infrastructure"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
            <div className="absolute right-0 bottom-0 left-0 mx-auto max-w-[240px] rounded-xl bg-surface-container-highest p-5 text-center shadow-lg sm:-bottom-8 sm:-left-4 sm:right-auto sm:mx-0 sm:p-8 sm:text-left lg:-left-8">
              <p className="mb-2 text-2xl font-black text-primary-container sm:text-3xl">
                Building Digital Foundations
              </p>
              <p className="text-sm font-bold tracking-widest text-on-surface-variant uppercase">
                Since 2026
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
