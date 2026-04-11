"use client";

import { Code, PenTool, Search, Send } from "lucide-react";

import { ProcessStep } from "@/components/cards/ProcessStep";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    text: "Deep analysis of your brand goals, audience, and market landscape.",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design",
    text: "Crafting high-fidelity editorial experiences with a modernist touch.",
  },
  {
    number: "03",
    icon: Code,
    title: "Develop",
    text: "Robust engineering with performance and security at its core.",
  },
  {
    number: "04",
    icon: Send,
    title: "Deliver",
    text: "Seamless deployment followed by continuous growth support.",
  },
];

export function MethodologySection() {
  return (
    <section
      className="relative overflow-hidden bg-primary py-20 text-on-primary sm:py-24 lg:py-32"
      id="methodology"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 opacity-10">
        <div className="h-full w-full rounded-full bg-gradient-to-br from-primary-fixed to-secondary-fixed blur-[150px]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 text-center sm:mb-20 lg:mb-24">
          <span className="mb-4 block text-sm font-bold tracking-widest text-primary-fixed uppercase">
            The Methodology
          </span>
          <h2 className="text-3xl font-bold -tracking-tight sm:text-4xl md:text-5xl">
            From Vision to Reality
          </h2>
        </Reveal>
        <Stagger className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <ProcessStep {...step} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
