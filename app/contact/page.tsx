import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ContactFormSection } from "@/components/sections/ContactFormSection";

export const metadata: Metadata = {
  title: "Contact GorkhaPulse Technology | Start a Project",
  description:
    "Share your project details with GorkhaPulse Technology and start planning your digital experience.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ContactFormSection />
      <Footer />
    </>
  );
}
