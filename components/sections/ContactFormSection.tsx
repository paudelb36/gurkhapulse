"use client";

import type { FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import type { IconComponent } from "@/components/types";

const projectTypes = [
  "Website",
  "Digital Presence",
  "UI/UX Design",
  "Social Media Marketing",
  "Graphic Design",
  "SEO",
  "Other",
];

export function ContactFormSection() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const body = [
      `Name: ${formData.get("name") ?? ""}`,
      `Email: ${formData.get("email") ?? ""}`,
      `Company: ${formData.get("company") ?? ""}`,
      `Project type: ${formData.get("projectType") ?? ""}`,
      "",
      `${formData.get("message") ?? ""}`,
    ].join("\n");

    window.location.href = `mailto:info@gurkhapulse.com?subject=${encodeURIComponent(
      "New project brief",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="pt-20">
      <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] right-[-55%] h-[360px] w-[360px] rounded-full bg-primary-fixed-dim/25 blur-[90px] sm:right-[-10%] sm:h-[600px] sm:w-[600px] sm:blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-55%] h-[320px] w-[320px] rounded-full bg-secondary-fixed/35 blur-[80px] sm:left-[-10%] sm:h-[500px] sm:w-[500px] sm:blur-[100px]" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <span className="mb-4 block text-sm font-bold tracking-widest text-primary-container uppercase">
              Start a Project
            </span>
            <h1 className="mb-6 text-[clamp(2.5rem,12vw,4.5rem)] leading-tight font-extrabold -tracking-tight text-primary md:mb-8 md:text-7xl">
              Tell us what you&apos;re building.
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-on-surface-variant sm:text-xl md:mb-10">
              Share the goal, timeline, and the kind of digital experience you
              need. We&apos;ll review the details and map the next step.
            </p>
            <div className="space-y-5 text-on-surface-variant">
              <ContactDetail icon={MapPin} text="Kathmandu, Nepal" />
              <ContactDetail icon={Mail} text="info@gurkhapulse.com" />
              <ContactDetail icon={Phone} text="+977-9810185998" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-xl sm:p-8 md:p-10"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Field label="Full name" name="name" placeholder="Your name" />
                <Field
                  label="Email address"
                  name="email"
                  placeholder="example@example.com"
                  type="email"
                />
                <Field
                  label="Company"
                  name="company"
                  placeholder="Company name"
                />
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-on-surface">
                    Project type
                  </span>
                  <select
                    className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary-container"
                    defaultValue=""
                    name="projectType"
                    required
                  >
                    <option disabled value="">
                      Select a service
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-6 block">
                <span className="mb-2 block text-sm font-semibold text-on-surface">
                  Project brief
                </span>
                <textarea
                  className="min-h-40 w-full resize-y rounded-xl border border-outline-variant bg-surface px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary-container"
                  name="message"
                  placeholder="What do you want to create, improve, or automate?"
                  required
                />
              </label>

              <button
                className="mt-8 w-full rounded-xl bg-primary-container px-8 py-4 text-lg font-bold text-on-primary transition-opacity hover:opacity-90 sm:w-auto"
                type="submit"
              >
                Send Project Brief
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-on-surface">
        {label}
      </span>
      <input
        className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 text-on-surface outline-none transition-colors focus:border-primary-container"
        name={name}
        placeholder={placeholder}
        required={name === "name" || name === "email"}
        type={type}
      />
    </label>
  );
}

function ContactDetail({
  icon: Icon,
  text,
}: {
  icon: IconComponent;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-container/10 text-primary-container">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <span>{text}</span>
    </div>
  );
}
