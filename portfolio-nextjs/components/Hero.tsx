"use client";

import { ArrowDown } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12"
    >
      {/* Central Hero */}
      <div className="text-center relative z-10 w-full max-w-6xl mx-auto">
        {/* EST 2023 accent */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="w-8 h-[1px] bg-primary/40" />
          <span className="text-[10px] tracking-[0.3em] text-on-surface-variant uppercase font-medium">
            EST 2023
          </span>
          <span className="w-8 h-[1px] bg-primary/40" />
        </div>

        {/* Main Name */}
        <h1 className="leading-[0.9] font-bold">
          <div className="text-5xl sm:text-7xl md:text-[9rem] lg:text-[11rem] tracking-tight text-on-surface">
            Marsell{" "}
            <span className="text-primary">Natanael</span>
          </div>
          <div className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[10rem] italic text-secondary mt-2 md:mt-4 font-light">
            Simanjorang
          </div>
        </h1>
      </div>

      {/* Footer Subtitle */}
      <div className="relative z-10 mt-12 md:mt-16 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="w-12 h-[1px] bg-surface-variant" />
          <span className="text-[10px] sm:text-xs tracking-[0.3em] text-on-surface-variant uppercase font-medium">
            {t.hero.subtitle1}{" "}
            <span className="text-primary animate-pulse inline-block">|</span>
          </span>
          <span className="w-12 h-[1px] bg-surface-variant" />
        </div>
        <p className="text-[9px] sm:text-[11px] tracking-[0.4em] text-on-surface-variant/60 uppercase font-medium">
          {t.hero.subtitle2}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <button
            onClick={() => scrollTo("work")}
            className="bg-primary-container text-on-primary-container px-8 py-3.5 rounded text-sm uppercase tracking-wider font-semibold hover:bg-primary transition-colors duration-300 flex items-center gap-2"
          >
            {t.hero.btnWork}
            <ArrowDown size={14} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="border border-outline-variant text-on-surface-variant px-8 py-3.5 rounded text-sm uppercase tracking-wider font-medium hover:border-primary hover:text-primary transition-colors duration-300"
          >
            {t.hero.btnContact}
          </button>
        </div>
      </div>
    </section>
  );
}
