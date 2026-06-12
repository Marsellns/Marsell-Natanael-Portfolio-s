"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 bg-surface-container-lowest border-t border-outline-variant/30 mt-12">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">MNS</span>
            <span className="text-on-surface-variant text-sm">•</span>
          </div>

          {/* Copyright */}
          <p className="text-sm text-on-surface-variant text-center md:text-left uppercase tracking-widest">
            {t.footer.rights}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Marsellns"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:bg-surface-container-high hover:border-primary/50 transition-colors"
              aria-label="GitHub"
            >
              <Github size={16} className="text-on-surface-variant" />
            </a>
            <a
              href="https://www.linkedin.com/in/marsell-natanael-simanjorang"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:bg-surface-container-high hover:border-primary/50 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} className="text-on-surface-variant" />
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=marsellsmjr@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:bg-surface-container-high hover:border-primary/50 transition-colors"
              aria-label="Email"
            >
              <Mail size={16} className="text-on-surface-variant" />
            </a>
            <a
              href="#home"
              className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:bg-surface-container-high hover:border-primary/50 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp size={16} className="text-on-surface-variant" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
