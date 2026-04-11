import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function Home() {
  return (
    <>
      <Navbar homePage />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <MethodologySection />
        <AboutSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
