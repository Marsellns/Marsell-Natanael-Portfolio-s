"use client";

import SectionHeader from "./SectionHeader";
import { Mail, Linkedin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader number="04" title={t.contact.title} />

        {/* Headline */}
        <h2 className="display-text text-5xl sm:text-6xl md:text-7xl lg:text-[96px] lg:leading-[1.05] text-on-surface mb-12 max-w-4xl tracking-tight font-semibold">
          {t.contact.headlinePart1} <br />
          <span className="italic-accent pr-4">{t.contact.headlineExtra}</span>
        </h2>

        <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed mb-10">
          {t.contact.p1}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-16">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=marsellsmjr@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary-container text-on-primary-fixed px-8 py-4 rounded text-sm font-semibold uppercase tracking-wider hover:bg-primary transition-colors flex items-center justify-center gap-2 group"
          >
            <Mail size={18} />
            {t.contact.btnTouch}
          </a>
          <a
            href="https://www.linkedin.com/in/marsell-natanael-simanjorang"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-outline-variant text-on-surface hover:bg-surface-container-high px-8 py-4 rounded text-sm font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
          >
            <Linkedin size={18} className="text-[#0A66C2] grayscale group-hover:grayscale-0 transition-all" />
            {t.contact.btnLinkedIn}
          </a>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
          {/* Email Card */}
          <div className="flex flex-col gap-6 p-8 rounded-2xl bg-surface-container-low border border-outline-variant/50 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 transition-colors" />
            <div className="w-14 h-14 rounded-xl bg-surface border border-outline-variant flex items-center justify-center shrink-0 transition-colors relative z-10">
              <Mail
                size={24}
                className="text-on-surface-variant transition-colors"
              />
            </div>
            <div className="relative z-10">
              <span className="block text-[11px] tracking-[0.2em] text-on-surface-variant uppercase font-semibold mb-2">
                {t.contact.email}
              </span>
              <span className="text-lg text-on-surface font-medium">
                marsellsmjr@gmail.com
              </span>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="flex flex-col gap-6 p-8 rounded-2xl bg-surface-container-low border border-outline-variant/50 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16 transition-colors" />
            <div className="w-14 h-14 rounded-xl bg-surface border border-outline-variant flex items-center justify-center shrink-0 transition-colors relative z-10">
              <Linkedin
                size={24}
                className="text-on-surface-variant transition-colors"
              />
            </div>
            <div className="relative z-10">
              <span className="block text-[11px] tracking-[0.2em] text-on-surface-variant uppercase font-semibold mb-2">
                {t.contact.linkedin}
              </span>
              <span className="text-lg text-on-surface font-medium">
                Marsell Natanael Simanjorang
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
