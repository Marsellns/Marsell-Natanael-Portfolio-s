"use client";

import SectionHeader from "./SectionHeader";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const infoCards = [
    { label: t.about.cards.education, value: "Telkom University" },
    { label: t.about.cards.major, value: t.about.cards.majorValue },
    { label: t.about.cards.location, value: "Bandung, ID" },
    { label: t.about.cards.focus, value: t.about.cards.focusValue },
  ];

  return (
    <section
      id="about"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-24"
    >
      <SectionHeader number="01" title={t.about.title} />

      {/* Main Headline */}
      <div className="max-w-5xl mb-24 lg:mb-36">
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-tight text-on-surface font-bold">
          {t.about.headlinePart1}
          <span className="italic text-primary-container font-serif display-text">
            {t.about.headlineSecure}
          </span>
          {t.about.headlineAnd}
          <span className="italic text-primary-container font-serif display-text">
            {t.about.headlineScalable}
          </span>
          {t.about.headlinePart2}
        </h2>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Profile Placeholder */}
        <div className="lg:col-span-5 lg:col-start-2">
          <div className="aspect-[4/5] bg-surface-container relative overflow-hidden group rounded-xl border border-outline-variant/30">
            {/* Elegant gradient placeholder with initials */}
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low">
              <div className="text-center">
                <span className="text-6xl md:text-8xl font-bold text-primary/20 tracking-widest">
                  MNS
                </span>
                <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant/40 mt-4">
                  Profile Photo
                </p>
              </div>
            </div>
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        </div>

        {/* Description Block */}
        <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-center">
          <div className="space-y-8">
            <p className="text-xl md:text-2xl font-light text-on-surface leading-relaxed max-w-lg text-justify">
              {t.about.p1}
            </p>
            <p className="text-xl md:text-2xl font-light text-on-surface leading-relaxed max-w-lg text-justify">
              {t.about.p2}
            </p>

            {/* Info Cards */}
            <div className="bg-surface-container border border-surface-container-highest rounded-xl p-8 mt-12 grid grid-cols-2 gap-8">
              {infoCards.map((card) => (
                <div key={card.label}>
                  <h3 className="text-[10px] tracking-widest text-on-surface-variant mb-2 font-medium uppercase">
                    {card.label}
                  </h3>
                  <p className="text-lg text-on-surface">{card.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
