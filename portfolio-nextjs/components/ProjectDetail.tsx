"use client";

import { useState } from "react";
import Link from "next/link";
import { type Project, getProjectBySlug } from "@/data/projects";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Wrench,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

interface ProjectDetailProps {
  slug: string;
}

export default function ProjectDetail({ slug }: ProjectDetailProps) {
  const { lang, t } = useLanguage();
  const project = getProjectBySlug(slug, lang);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!project) return null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev < project.screenshots.length - 1 ? prev + 1 : 0
    );

  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev > 0 ? prev - 1 : project.screenshots.length - 1
    );

  return (
    <div className="relative min-h-screen bg-background text-on-surface">
      {/* Background noise */}
      <div className="bg-noise" aria-hidden="true" />

      {/* Header */}
      <header className="relative z-10 border-b border-outline-variant/30 bg-background/95 backdrop-blur-md sticky top-0">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm uppercase tracking-wider font-medium"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
          <Link
            href="/"
            className="text-xl tracking-widest font-semibold text-primary"
          >
            MNS<span className="text-on-surface-variant text-sm ml-1">•</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Project Header */}
        <div className="mb-16">
          {/* Category & Tags */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-container" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-on-surface-variant font-medium">
              {project.category}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-on-surface leading-[1.1] mb-8">
            {project.title}
          </h1>

          <p className="text-lg md:text-xl text-on-surface-variant max-w-3xl leading-relaxed mb-8">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="bg-surface-container text-primary-container text-xs px-3 py-1.5 rounded border border-outline-variant/30 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-container text-on-primary-container px-6 py-3 rounded text-sm uppercase tracking-wider font-semibold hover:bg-primary transition-colors flex items-center gap-2"
              >
                <Github size={16} />
                View Repository
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-outline-variant text-on-surface-variant px-6 py-3 rounded text-sm uppercase tracking-wider font-medium hover:border-primary hover:text-primary transition-colors flex items-center gap-2"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Cover Image */}
        <div className="mb-20">
          <div className="aspect-video rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container">
            <img
              src={project.coverImage}
              alt={`${project.title} — Cover`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.parentElement!.classList.add(
                  "flex",
                  "items-center",
                  "justify-center"
                );
                const placeholder = document.createElement("div");
                placeholder.className = "text-center p-8";
                placeholder.innerHTML = `
                  <div class="w-20 h-20 rounded-full border border-outline-variant/30 flex items-center justify-center mx-auto mb-4">
                    <span class="text-primary/40 text-2xl font-bold">${String(project.id).padStart(2, "0")}</span>
                  </div>
                  <p class="text-xs uppercase tracking-[0.2em] text-on-surface-variant/50">Cover Image Placeholder</p>
                  <p class="text-[10px] text-on-surface-variant/30 mt-2">Add: ${project.coverImage}</p>
                `;
                target.parentElement!.appendChild(placeholder);
              }}
            />
          </div>
        </div>

        {/* Long Description */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[10px] text-on-surface-variant font-mono">01</span>
            <div className="h-px w-8 bg-outline-variant" />
            <span className="text-[11px] tracking-[0.25em] text-on-surface-variant uppercase font-medium">
              OVERVIEW
            </span>
          </div>
          <div className="max-w-3xl">
            {project.longDescription.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-6 last:mb-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[10px] text-on-surface-variant font-mono">02</span>
            <div className="h-px w-8 bg-outline-variant" />
            <span className="text-[11px] tracking-[0.25em] text-on-surface-variant uppercase font-medium">
              TECH STACK
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.techStack.map((tech) => (
              <div
                key={tech.name}
                className="bg-surface-container-low border border-outline-variant/30 rounded-lg p-5 hover:border-primary-container/50 transition-colors group"
              >
                <div className="flex items-start gap-3">
                  <Wrench
                    size={16}
                    className="text-primary-container mt-0.5 shrink-0"
                  />
                  <div>
                    <h4 className="text-on-surface font-medium text-sm mb-1">
                      {tech.name}
                    </h4>
                    <p className="text-on-surface-variant text-xs leading-relaxed">
                      {tech.purpose}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Steps */}
        {project.implementationSteps.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] text-on-surface-variant font-mono">03</span>
              <div className="h-px w-8 bg-outline-variant" />
              <span className="text-[11px] tracking-[0.25em] text-on-surface-variant uppercase font-medium">
                IMPLEMENTATION
              </span>
            </div>
            <div className="space-y-12">
              {project.implementationSteps.map((step, i) => (
                <div
                  key={i}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
                >
                  {/* Text */}
                  <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-8 h-8 rounded-full border border-outline-variant/50 flex items-center justify-center text-xs text-primary-container font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl md:text-2xl text-on-surface font-semibold">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-on-surface-variant text-base leading-relaxed pl-11">
                      {step.description}
                    </p>
                  </div>
                  {/* Image */}
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    {step.image && (
                      <div className="rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container group cursor-pointer">
                        <img
                          src={step.image}
                          alt={step.imageCaption || step.title}
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                            target.parentElement!.classList.add(
                              "flex",
                              "items-center",
                              "justify-center",
                              "aspect-video"
                            );
                            const ph = document.createElement("div");
                            ph.className = "text-center p-6";
                            ph.innerHTML = `
                              <div class="flex items-center justify-center mb-3">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-on-surface-variant/30"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
                              </div>
                              <p class="text-[10px] uppercase tracking-[0.15em] text-on-surface-variant/40">Step ${i + 1} Screenshot</p>
                              <p class="text-[9px] text-on-surface-variant/25 mt-1">Add: ${step.image}</p>
                            `;
                            target.parentElement!.appendChild(ph);
                          }}
                        />
                        {step.imageCaption && (
                          <div className="px-4 py-3 border-t border-outline-variant/20">
                            <p className="text-[11px] text-on-surface-variant/70">
                              {step.imageCaption}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Screenshot Gallery */}
        {project.screenshots.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] text-on-surface-variant font-mono">04</span>
              <div className="h-px w-8 bg-outline-variant" />
              <span className="text-[11px] tracking-[0.25em] text-on-surface-variant uppercase font-medium">
                GALLERY
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.screenshots.map((screenshot, i) => (
                <button
                  key={i}
                  onClick={() => openLightbox(i)}
                  className="group rounded-xl overflow-hidden border border-outline-variant/30 bg-surface-container hover:border-primary-container/50 transition-all cursor-pointer text-left"
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={screenshot.src}
                      alt={screenshot.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] grayscale group-hover:grayscale-0"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = "none";
                        target.parentElement!.classList.add(
                          "flex",
                          "items-center",
                          "justify-center",
                          "bg-gradient-to-br",
                          "from-surface-container-high",
                          "to-surface-container-low"
                        );
                        const ph = document.createElement("div");
                        ph.className = "text-center p-6";
                        ph.innerHTML = `
                          <div class="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center mx-auto mb-2">
                            <span class="text-primary/30 text-sm">${String(i + 1).padStart(2, "0")}</span>
                          </div>
                          <p class="text-[9px] uppercase tracking-[0.15em] text-on-surface-variant/40">Screenshot ${i + 1}</p>
                        `;
                        target.parentElement!.appendChild(ph);
                      }}
                    />
                  </div>
                  <div className="px-4 py-3 border-t border-outline-variant/20 flex items-center justify-between">
                    <p className="text-xs text-on-surface-variant/70">
                      {screenshot.caption}
                    </p>
                    <Layers
                      size={12}
                      className="text-on-surface-variant/40 group-hover:text-primary transition-colors shrink-0 ml-2"
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Navigation */}
        <div className="border-t border-outline-variant/30 pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm uppercase tracking-wider font-medium"
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-on-surface hover:text-primary-container transition-colors text-sm uppercase tracking-wider font-medium"
            >
              <Github size={16} />
              View on GitHub
              <ArrowRight size={16} />
            </a>
          )}
        </div>
      </main>

      {/* Lightbox Modal */}
      {lightboxOpen && project.screenshots[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-on-surface-variant hover:text-on-surface transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-outline-variant/50 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-outline-variant/50 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={project.screenshots[lightboxIndex].src}
              alt={project.screenshots[lightboxIndex].alt}
              className="w-full h-auto max-h-[75vh] object-contain rounded-lg"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "";
                target.alt = "Image not found";
                target.className =
                  "w-full aspect-video bg-surface-container rounded-lg flex items-center justify-center";
              }}
            />
            <div className="mt-4 text-center">
              <p className="text-sm text-on-surface-variant">
                {project.screenshots[lightboxIndex].caption}
              </p>
              <p className="text-xs text-on-surface-variant/50 mt-1">
                {lightboxIndex + 1} / {project.screenshots.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
