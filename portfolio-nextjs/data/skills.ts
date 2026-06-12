export interface SkillCategory {
  title: string;
  number: string;
  skills: string[];
}

export const skillCategories = {
  EN: [
    {
      title: "DEVOPS & CI/CD",
      number: "01",
      skills: [
        "Jenkins",
        "GitHub Actions",
        "Docker",
        "Docker Compose",
        "Git",
        "GitHub Webhooks",
      ],
    },
    {
      title: "DEVSECOPS SECURITY",
      number: "02",
      skills: [
        "SonarQube",
        "OWASP ZAP",
        "Trivy",
        "GitLeaks",
        "npm audit",
        "SAST",
        "DAST",
        "SCA",
      ],
    },
    {
      title: "PROGRAMMING & WEB",
      number: "03",
      skills: [
        "Python",
        "C",
        "Node.js",
        "Express.js",
        "REST API",
        "JWT",
        "bcrypt",
        "HTML",
        "CSS",
      ],
    },
    {
      title: "DATABASE",
      number: "04",
      skills: ["MySQL", "SQL", "Database Design"],
    },
    {
      title: "MONITORING & OBSERVABILITY",
      number: "05",
      skills: ["Prometheus", "Grafana", "Logging", "Metrics"],
    },
    {
      title: "SYSTEM & NETWORKING",
      number: "06",
      skills: [
        "Linux",
        "Ubuntu Server",
        "Kali Linux",
        "Cisco Packet Tracer",
      ],
    },
  ],
  ID: [
    {
      title: "DEVOPS & CI/CD",
      number: "01",
      skills: [
        "Jenkins",
        "GitHub Actions",
        "Docker",
        "Docker Compose",
        "Git",
        "GitHub Webhooks",
      ],
    },
    {
      title: "KEAMANAN DEVSECOPS",
      number: "02",
      skills: [
        "SonarQube",
        "OWASP ZAP",
        "Trivy",
        "GitLeaks",
        "npm audit",
        "SAST",
        "DAST",
        "SCA",
      ],
    },
    {
      title: "PEMROGRAMAN & WEB",
      number: "03",
      skills: [
        "Python",
        "C",
        "Node.js",
        "Express.js",
        "REST API",
        "JWT",
        "bcrypt",
        "HTML",
        "CSS",
      ],
    },
    {
      title: "BASIS DATA",
      number: "04",
      skills: ["MySQL", "SQL", "Desain Basis Data"],
    },
    {
      title: "PEMANTAUAN & OBSERVABILITAS",
      number: "05",
      skills: ["Prometheus", "Grafana", "Pencatatan Log", "Metrik"],
    },
    {
      title: "SISTEM & JARINGAN",
      number: "06",
      skills: [
        "Linux",
        "Ubuntu Server",
        "Kali Linux",
        "Cisco Packet Tracer",
      ],
    },
  ],
};
