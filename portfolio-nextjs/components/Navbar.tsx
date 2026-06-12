"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const navItems = [
  { key: "home", number: "00", href: "#home" },
  { key: "about", number: "01", href: "#about" },
  { key: "skills", number: "02", href: "#skills" },
  { key: "work", number: "03", href: "#work" },
  { key: "contact", number: "04", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);

    const sections = navItems.map((item) => item.href.replace("#", ""));
    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.getElementById(sections[i]);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleLang = () => {
    setLang(lang === "EN" ? "ID" : "EN");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-outline-variant/50"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1200px] mx-auto">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-1 group"
        >
          <span className="text-xl tracking-widest font-semibold text-primary group-hover:opacity-80 transition-opacity">
            MNS
          </span>
          <span className="text-on-surface-variant text-sm font-normal">•</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            const label = t.nav[item.key as keyof typeof t.nav];
            return (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 flex items-baseline gap-2 ${
                  isActive
                    ? "text-primary border-b border-primary pb-1"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <span
                  className={`text-[9px] ${
                    isActive ? "text-primary opacity-80" : "opacity-50"
                  }`}
                >
                  {item.number}
                </span>
                {label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Lang + Status */}
        <div className="hidden md:flex items-center gap-6">
          {/* Language Switcher */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase transition-colors"
          >
            <span className={lang === "EN" ? "text-on-surface" : "text-on-surface-variant/50 hover:text-on-surface-variant"}>EN</span>
            <span className="text-outline-variant">|</span>
            <span className={lang === "ID" ? "text-on-surface" : "text-on-surface-variant/50 hover:text-on-surface-variant"}>ID</span>
          </button>

          {/* Available Status */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse-green" />
            <span className="text-[11px] uppercase tracking-[0.15em] text-primary-container font-medium">
              AVAILABLE
            </span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase transition-colors"
          >
            <span className={lang === "EN" ? "text-on-surface" : "text-on-surface-variant/50"}>EN</span>
            <span className="text-outline-variant">|</span>
            <span className={lang === "ID" ? "text-on-surface" : "text-on-surface-variant/50"}>ID</span>
          </button>
          
          <button
            className="text-on-surface hover:text-primary transition-colors p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-background/98 backdrop-blur-xl border-t border-outline-variant/30 absolute top-full left-0 right-0 shadow-2xl"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col py-6 px-6 space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              const label = t.nav[item.key as keyof typeof t.nav];
              return (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`text-sm uppercase tracking-[0.2em] font-medium py-3 px-4 rounded transition-colors flex items-center gap-3 ${
                    isActive
                      ? "text-primary bg-primary/5"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`}
                >
                  <span className="text-[10px] opacity-50">{item.number}</span>
                  {label}
                </a>
              );
            })}
            <div className="flex items-center gap-2 pt-4 px-4 border-t border-outline-variant/20 mt-2">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse-green" />
              <span className="text-[11px] uppercase tracking-[0.15em] text-primary-container font-medium">
                AVAILABLE
              </span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
