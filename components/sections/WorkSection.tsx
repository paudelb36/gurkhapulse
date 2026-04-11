import { ArrowRight } from "lucide-react";

import { ProjectCard } from "@/components/cards/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const projects = [
  {
    aspect: "aspect-[4/3]",
    alt: "Modern minimalist office space with large windows, clean white desks, and green plants, editorial interior design style",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwm1bQt3msKMJKIJOtQHGQhvfRAcEilm374qQHPGHqOS0OoFc4zrzdAPYkX1yWG8scJrVEDPNnCYjOF-xrCczxlB039nf9YMEARp4xP9xwKreCT2uIVnu03FCcSCjFtlp87eLnR8lm46E-lNlPSXDFhOfwkvAbsVIYk766DVmil9mTWyOuotgZ_xDHUdeZHtUNBzOGR9e1v8WGIPhDUYlXDGtpY7oWxGc9vcvhXVcLeFTOW8hW_WbBNo6Df-eev0HYwjKduDHfY-as",
    category: "Corporate Strategy",
    title: "Consultancy Website",
  },
  {
    aspect: "aspect-[4/5]",
    alt: "Serene medical clinic interior with soft natural lighting, wooden textures, and minimalist modern furniture",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnSuVuqjg12o1O_XCtFk-P9V5-MDsiJiUngHMbPUqElaQUX1Dh1B9oWfkpnFPd5yg1ZzX-6WrwArCZ8dPxP7wxdJKpZ5_CUwBHGRvu7fjvmJNl62TLRBIq9P8EOL3Yocj-8kvzhgXlykg76DXLEuYEEDYOWl84IH3EW8Hb2QxEy0w67iC4zMpxswpPO0_MYMTmPO_tNlOxGtLMhK8F7rWJeG_ic0PuT7BWtuSati88ixMfZbpA4LddZ3fGTGcCqkfiYmx4tSj5QWhJ",
    category: "Healthcare",
    title: "Elite Health Clinic",
  },
  {
    aspect: "aspect-[3/4]",
    alt: "Premium eyewear product photography on a dark marble surface with dramatic architectural lighting and sharp shadows",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhVam2DzT7qrI1grO-uEBKeNlDJF_laQnQY67JsQLHCKYEIgfUe1WpMWTglRI-JcuGHf1vV8FmQmA0RbteA7Ejup7VmcT2UqHaMGywcs32VDBRvtalHuEVDGMGJ7uuE4OQnMGxjacbU4vn70yHTUnxJKLXQ6KFioW5Rl-cf-AlhR-qiAnG4DmPwXsFeo8bF_4uJZERF5FDikjzMxM41K1cVWnFDMnWIltzucoqJXBRreYwtXu_y3qRXVb4SrPWkQ7XTGC5eqLQaIac",
    category: "Luxury E-commerce",
    title: "Lumina Eyewear",
  },
  {
    aspect: "aspect-video",
    alt: "Contemporary university library with tall bookshelves, glass partitions, and focused students in a bright airy environment",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwUVy2ZOFrfbhyqzyIHjpGz_5ExRzQGOK48-f6BEz2xyrU6ImFv6Ef3W6c2DXK5cik4qEqUSVuZFHLIYpIFhOalS3CmP_a0ioLLjkUzN3ALYNQBhlxl-ZcRSnq2L6WwNLBqeJ2nIJB3mys2pyI7-AikuYoWaSIiPO1LU_5CF6eIWMGerYct2BNgTWLRvF8DwutSOQCVn-Gq3fSi8KHygZWjmQjsA3Lqi1DOoQ92iyp2C_BITxQ2wxx-f0fJx9kvylm4BrZAyBuweiX",
    category: "Education",
    title: "Global Institute Portal",
  },
];

export function WorkSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-32" id="work">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-4 block text-sm font-bold tracking-widest text-primary-container uppercase">
              Portfolio
            </span>
            <h2 className="text-3xl font-bold -tracking-tight text-primary sm:text-4xl md:text-5xl">
              Selected Projects
            </h2>
          </div>
          <a
            className="group flex items-center gap-2 font-bold text-primary-container"
            href="#"
          >
            View all projects
            <ArrowRight
              aria-hidden="true"
              className="h-6 w-6 transition-transform group-hover:translate-x-1"
            />
          </a>
        </Reveal>
        <Stagger className="columns-1 gap-8 space-y-8 sm:columns-2">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <ProjectCard {...project} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
