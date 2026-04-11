import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import {
  FaDribbble,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

import type { IconComponent } from "@/components/types";

export function Footer() {
  return (
    <footer className="tonal-shift-no-lines relative w-full bg-[#0F3D2E] px-4 py-16 dark:bg-[#00261a] sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center space-y-10 sm:space-y-12">
        <div className="w-full max-w-full overflow-hidden">
          <div className="footer-marquee flex w-max gap-10 sm:hidden">
            <FooterWordmark />
            <FooterWordmark />
            <FooterWordmark />
          </div>
          <h2 className="hidden w-full max-w-full bg-gradient-to-br from-emerald-50 to-emerald-500 bg-clip-text text-center text-[clamp(3.75rem,12vw,10.5rem)] font-black text-transparent uppercase opacity-20 select-none sm:block">
            GurkhaPulse
          </h2>
        </div>
        <div className="grid w-full grid-cols-1 gap-10 border-t border-emerald-100/10 pt-10 sm:gap-12 sm:pt-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <h3 className="mb-6 text-xl font-bold text-white">
              About GurkhaPulse
            </h3>
            <p className="max-w-sm leading-relaxed text-emerald-100/60">
              Premier digital solutions provider committed to excellence in web
              development, design, and automation. Transforming visions into
              high-impact digital realities.
            </p>
          </div>
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Quick Links</h3>
            <ul className="space-y-4">
              <FooterLink label="About Us" />
              <FooterLink label="Services" />
              <FooterLink label="Work" />
              <FooterLink label="Careers" />
            </ul>
          </div>
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Contact</h3>
            <ul className="space-y-4 text-emerald-100/60">
              <FooterContact icon={MapPin} text="Kathmandu, Nepal" />
              <FooterContact icon={Mail} text="info@gurkhapulse.com" />
              <FooterContact icon={Phone} text="+977-9810185998" />
            </ul>
          </div>
        </div>
        <div className="flex w-full flex-col items-center justify-between gap-6 pt-8 text-center md:flex-row md:pt-12 md:text-left">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <p className="w-full text-sm text-emerald-100/60 sm:w-auto">
              Find us at:
            </p>
            <SocialLink href="https://facebook.com" label="Facebook">
              <FaFacebookF aria-hidden="true" className="h-6 w-6" />
            </SocialLink>
            <SocialLink href="https://instagram.com" label="Instagram">
              <FaInstagram aria-hidden="true" className="h-6 w-6" />
            </SocialLink>
            <SocialLink href="https://linkedin.com" label="LinkedIn">
              <FaLinkedinIn aria-hidden="true" className="h-6 w-6" />
            </SocialLink>
            <SocialLink href="https://dribbble.com" label="Dribbble">
              <FaDribbble aria-hidden="true" className="h-6 w-6" />
            </SocialLink>
            <SocialLink href="https://pinterest.com" label="Pinterest">
              <FaPinterestP aria-hidden="true" className="h-6 w-6" />
            </SocialLink>
          </div>
          <p className="text-sm text-emerald-100/60">
            © {new Date().getFullYear()} GurkhaPulse Technology. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label }: { label: string }) {
  return (
    <li>
      <a
        className="inline-block text-emerald-100/60 transition-colors hover:translate-x-1 hover:text-white"
        href="#"
      >
        {label}
      </a>
    </li>
  );
}

function FooterWordmark() {
  return (
    <span className="bg-gradient-to-br from-emerald-50 to-emerald-500 bg-clip-text text-6xl font-black text-transparent uppercase opacity-20 select-none">
      GurkhaPulse
    </span>
  );
}

function FooterContact({
  icon: Icon,
  text,
}: {
  icon: IconComponent;
  text: string;
}) {
  return (
    <li className="flex items-center gap-3">
      <Icon aria-hidden="true" className="h-4 w-4" />
      {text}
    </li>
  );
}

function SocialLink({
  children,
  href,
  label,
}: {
  children: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      aria-label={label}
      className="text-emerald-100/60 transition-colors hover:text-white"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}
