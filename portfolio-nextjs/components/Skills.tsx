"use client";

import SectionHeader from "./SectionHeader";
import { skillCategories } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";

const row1 = [
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
  { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
];

const row2 = [
  { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
  { name: "Ubuntu", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ubuntu/ubuntu-original.svg" },
  { name: "Prometheus", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prometheus/prometheus-original.svg" },
  { name: "Grafana", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg" },
  { name: "SonarQube", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  { name: "Bash", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg" },
  { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
];

export default function Skills() {
  const { t, lang } = useLanguage();
  const currentCategories = skillCategories[lang];

  return (
    <section
      id="skills"
      className="relative z-10 py-24 md:py-32 px-6 md:px-16 lg:px-24"
    >
      <div className="w-full">
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 mb-16">
          <SectionHeader number="02" title={t.skills.title} />

          {/* Headline */}
          <div className="max-w-4xl">
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-on-surface leading-[1.1]">
              {t.skills.headlinePart1}
              <span className="italic text-primary-container font-serif display-text">
                {t.skills.headlineBring}
              </span>{" "}
              {t.skills.headlinePart2}
            </h2>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCategories.map((category) => (
              <div
                key={category.number}
                className="bg-surface-container-low border border-outline-variant/30 p-8 rounded-lg hover:border-primary-container/50 transition-colors duration-300 group"
              >
                {/* Category Header */}
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-outline-variant/20">
                  <h3 className="text-sm uppercase tracking-[0.15em] text-on-surface font-medium">
                    {category.title}
                  </h3>
                  <span className="text-[10px] text-outline-variant group-hover:text-primary transition-colors font-mono">
                    {category.number}
                  </span>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="bg-surface-container py-2 px-4 rounded border border-outline-variant/20 hover:border-primary/40 transition-colors duration-200"
                    >
                      <span className="text-[13px] text-on-surface">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated Marquee Section */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-16 lg:px-24">
          <div className="marquee-container w-full overflow-hidden flex flex-col gap-6 py-8 mt-4 relative">
            
            {/* Subtle gradient masks for smooth fade on edges */}
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            {/* Row 1: Moving Left */}
            <div className="flex animate-marquee-left">
              {/* Double the items to create infinite loop */}
              {[...row1, ...row1].map((tech, i) => (
                <div
                  key={`r1-${i}`}
                  className="flex items-center gap-3 px-8 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <img src={tech.icon} alt={tech.name} className="h-10 w-10 md:h-12 md:w-12 object-contain" />
                  <span className="text-lg md:text-xl font-medium text-on-surface-variant tracking-wider">{tech.name}</span>
                </div>
              ))}
            </div>

            {/* Row 2: Moving Right */}
            <div className="flex animate-marquee-right" style={{ animationDirection: "reverse" }}>
              {/* Double the items to create infinite loop */}
              {[...row2, ...row2].map((tech, i) => (
                <div
                  key={`r2-${i}`}
                  className="flex items-center gap-3 px-8 opacity-50 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <img src={tech.icon} alt={tech.name} className="h-10 w-10 md:h-12 md:w-12 object-contain" />
                  <span className="text-lg md:text-xl font-medium text-on-surface-variant tracking-wider">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
