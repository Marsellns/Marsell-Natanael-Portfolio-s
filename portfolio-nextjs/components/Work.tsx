"use client";

import Link from "next/link";
import Image from "next/image";
import SectionHeader from "./SectionHeader";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Work() {
  const { t, lang } = useLanguage();
  const currentProjects = projects[lang];

  return (
    <section
      id="work"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-24 kinetic-bg"
    >
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader number="03" title={t.work.title} />

        {/* Header */}
        <div className="mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-on-surface leading-[1.1] mb-8">
            {t.work.headlinePart1}
            <span className="italic text-primary-container font-serif display-text">
              {t.work.headlineDevSecOps}
            </span>{" "}
            {t.work.headlinePart2}
            <span className="italic text-primary-container font-serif display-text">
              {t.work.headlineInfrastructure}
            </span>
            {t.work.headlinePart3}
          </h2>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-outline-variant/30 pb-4 gap-4">
            <span className="text-[13px] text-on-surface-variant hidden md:block font-mono shrink-0 ml-auto">
              SHOWING {String(currentProjects.length).padStart(2, "0")} /{" "}
              {String(currentProjects.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {currentProjects.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              className={`glass-card overflow-hidden group transition-all duration-300 block ${
                project.staggered ? "md:mt-12" : ""
              }`}
            >
              {/* Cover Image */}
              <div className="relative h-48 sm:h-64 md:h-72 overflow-hidden project-image-overlay bg-surface-container-high flex items-center justify-center">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 relative z-10"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                
                {/* Fallback Background (Visible if image fails to load) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  <div className="w-16 h-16 rounded-full border border-outline-variant/30 flex items-center justify-center mb-3">
                    <span className="text-primary/40 text-xl">{String(project.id).padStart(2, "0")}</span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/40">{project.category}</p>
                </div>

                {/* Tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-20">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="bg-surface/80 text-primary-container text-[11px] px-2.5 py-1 rounded backdrop-blur-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="bg-surface/80 text-on-surface-variant text-[11px] px-2.5 py-1 rounded backdrop-blur-sm font-medium">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 relative z-10 -mt-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-2 h-2 rounded-full bg-primary-container" />
                  <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-medium">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl text-on-surface font-semibold mb-3 group-hover:text-primary-container transition-colors leading-tight">
                  {project.title}
                </h3>
                <p className="text-on-surface-variant text-sm sm:text-base mb-6 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <span className="inline-flex items-center gap-2 text-[13px] text-on-surface group-hover:text-primary-container transition-colors font-medium">
                  {t.work.viewDetails}
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
