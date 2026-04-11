"use client";

import {
  DraftingCompass,
  Globe,
  Megaphone,
  Paintbrush,
  Rocket,
  SearchCheck,
} from "lucide-react";

import { ServiceCard } from "@/components/cards/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    text: "High-performance, scalable web applications built with the latest modernist frameworks.",
  },
  {
    icon: Rocket,
    title: "Digital Presence",
    text: "Strategic branding and digital marketing that elevates your professional identity globally.",
  },
  {
    icon: DraftingCompass,
    title: "UI/UX Design",
    text: "Editorial-grade design systems focused on clarity, heritage, and user-centric flows.",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    text: "Campaigns, content strategy, and audience growth across the platforms your customers use.",
  },
  {
    icon: Paintbrush,
    title: "Graphic Design",
    text: "Brand visuals, marketing assets, and polished creative systems for consistent communication.",
  },
  {
    icon: SearchCheck,
    title: "SEO",
    text: "Technical optimization, content structure, and search strategy to improve organic visibility.",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-surface-container-low py-20 sm:py-24 lg:py-32" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 sm:mb-16 lg:mb-20">
          <span className="mb-4 block text-sm font-bold tracking-widest text-primary-container uppercase">
            Capabilities
          </span>
          <h2 className="text-3xl font-bold -tracking-tight text-primary sm:text-4xl md:text-5xl">
            Our Specialized Services
          </h2>
        </Reveal>
        <Stagger className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <ServiceCard {...service} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
