/* ============================================================
   PROJECT DATA — Marsell Natanael Simanjorang
   
   HOW TO ADD A NEW PROJECT:
   1. Create a folder in /public/projects/<your-slug>/
   2. Add your images (cover.png, screenshot-1.png, etc.)
   3. Add a new entry to the `projects` array below
   4. That's it! The project will appear on the site.
   ============================================================ */

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ImplementationStep {
  title: string;
  description: string;
  image?: string;
  imageCaption?: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  longDescription: string;
  coverImage: string;
  githubUrl?: string;
  liveUrl?: string;
  techStack: {
    name: string;
    purpose: string;
  }[];
  implementationSteps: ImplementationStep[];
  screenshots: ProjectScreenshot[];
  featured: boolean;
  staggered?: boolean;
}

export const projects: Record<"EN" | "ID", Project[]> = {
  EN: [
    {
      id: 1,
      slug: "secure-verify",
      title: "Secure Product Verification System",
      category: "Web Security / DevSecOps",
      tags: ["Node.js", "Express", "MySQL", "Docker", "JWT", "QR Code"],
      description:
        "A secure product verification web application with role-based access, product validation, QR code verification, JWT authentication, and containerized deployment.",
      longDescription: `This project is a full-stack web application designed to verify product authenticity using QR codes and secure authentication mechanisms. The system implements role-based access control (RBAC) with three distinct user levels: Admin, Manufacturer, and Consumer.

The application features a complete product lifecycle management system — from product registration with unique verification codes, to QR code generation for physical products, and finally consumer-side verification through a scan-and-verify workflow.

Security was a primary focus throughout the development process. The system uses JWT (JSON Web Tokens) for stateless authentication, bcrypt for password hashing, input sanitization to prevent SQL injection and XSS attacks, and HTTPS enforcement for all API communications.

The entire application is containerized using Docker and Docker Compose, making it easy to deploy and scale across different environments. The CI/CD pipeline integrates security testing at every stage, including SAST (Static Application Security Testing) with SonarQube, DAST (Dynamic Application Security Testing) with OWASP ZAP, and container vulnerability scanning with Trivy.`,
      coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200&h=675",
      githubUrl: "https://github.com/Marsellns/Secure-Verify-Modern",
      techStack: [
        { name: "Node.js", purpose: "Backend runtime environment" },
        { name: "Express.js", purpose: "REST API framework" },
        { name: "MySQL", purpose: "Relational database for product data" },
        { name: "Docker", purpose: "Containerization & deployment" },
        { name: "Docker Compose", purpose: "Multi-container orchestration" },
        { name: "JWT", purpose: "Stateless authentication tokens" },
        { name: "bcrypt", purpose: "Password hashing" },
        { name: "QR Code Generator", purpose: "Product verification codes" },
        { name: "Jenkins", purpose: "CI/CD pipeline automation" },
        { name: "SonarQube", purpose: "Static code analysis (SAST)" },
      ],
      implementationSteps: [
        {
          title: "Project Architecture & Database Design",
          description:
            "Designed the application architecture with a layered MVC pattern. Created the MySQL database schema with tables for users, products, verification logs, and supply chain tracking. Implemented entity relationships for role-based access control.",
          image: "/projects/secure-verify/architecture.png",
          imageCaption: "Application architecture diagram and database schema",
        },
        {
          title: "Authentication & Authorization",
          description:
            "Implemented JWT-based authentication with refresh tokens. Built middleware for route protection based on user roles (Admin, Manufacturer, Consumer). Added bcrypt password hashing with configurable salt rounds.",
          image: "/projects/secure-verify/auth-flow.png",
          imageCaption: "Authentication flow and role-based access control",
        },
        {
          title: "Product Verification & QR Code System",
          description:
            "Built the core product verification engine that generates unique HMAC-SHA256 codes for each product. Integrated QR code generation library to create scannable codes containing product verification URLs. Implemented the consumer-facing scan-and-verify workflow.",
          image: "/projects/secure-verify/qr-verification.png",
          imageCaption: "QR code generation and product verification flow",
        },
        {
          title: "Containerization & CI/CD Pipeline",
          description:
            "Created Dockerfiles for both frontend and backend services. Set up Docker Compose for local development with MySQL, Node.js, and Nginx. Built a Jenkins pipeline integrating SonarQube (SAST), OWASP ZAP (DAST), Trivy (container scanning), and automated deployment.",
          image: "/projects/secure-verify/jenkins-pipeline.png",
          imageCaption: "Jenkins CI/CD pipeline with DevSecOps stages",
        },
        {
          title: "Security Testing & Hardening",
          description:
            "Ran comprehensive security testing including static analysis with SonarQube, dynamic testing with OWASP ZAP, dependency auditing with npm audit, and container scanning with Trivy. Fixed all critical and high-severity vulnerabilities discovered during testing.",
          image: "/projects/secure-verify/sonarqube-result.png",
          imageCaption: "SonarQube analysis results showing code quality metrics",
        },
      ],
      screenshots: [
        {
          src: "/projects/secure-verify/dashboard.png",
          alt: "Admin dashboard showing product management interface",
          caption: "Admin Dashboard — Product management and verification statistics",
        },
        {
          src: "/projects/secure-verify/product-list.png",
          alt: "Product catalog with verification status",
          caption: "Product Catalog — Displaying registered products with verification status",
        },
        {
          src: "/projects/secure-verify/qr-scan.png",
          alt: "QR code scanning and verification result",
          caption: "QR Verification — Consumer-facing product authenticity check",
        },
        {
          src: "/projects/secure-verify/jenkins-pipeline.png",
          alt: "Jenkins CI/CD pipeline execution",
          caption: "Jenkins Pipeline — Complete CI/CD with security testing stages",
        },
        {
          src: "/projects/secure-verify/sonarqube-result.png",
          alt: "SonarQube code quality analysis",
          caption: "SonarQube Analysis — Code quality and security vulnerability report",
        },
      ],
      featured: true,
      staggered: false,
    },
    {
      id: 2,
      slug: "devsecops-pipeline",
      title: "CI/CD DevSecOps Pipeline",
      category: "Secure Software Delivery",
      tags: ["Jenkins", "Docker", "SonarQube", "OWASP ZAP", "Trivy", "GitLeaks"],
      description:
        "An end-to-end CI/CD pipeline integrating SAST, DAST, dependency auditing, container scanning, and automated deployment workflow.",
      longDescription: `This project demonstrates a comprehensive DevSecOps pipeline that integrates security testing at every stage of the software delivery process. Built on Jenkins, the pipeline automates the entire workflow from code checkout to production deployment.

The pipeline implements a "shift-left" security approach, catching vulnerabilities as early as possible in the development lifecycle. Each commit triggers a series of automated security checks including static application security testing (SAST) with SonarQube, secret detection with GitLeaks, dependency vulnerability scanning with npm audit, dynamic application security testing (DAST) with OWASP ZAP, and container image scanning with Trivy.

Quality gates are enforced at each stage — if any critical or high-severity vulnerabilities are found, the pipeline automatically fails and sends notifications to the development team. This ensures that no insecure code reaches the production environment.

The monitoring layer uses Prometheus for metrics collection and Grafana for visualization, providing real-time dashboards that track pipeline execution times, success rates, vulnerability trends, and deployment frequency.`,
      coverImage: "https://images.unsplash.com/photo-1618401471353-b98a520d9c1a?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "Jenkins", purpose: "CI/CD pipeline orchestration" },
        { name: "Docker", purpose: "Containerization for all services" },
        { name: "SonarQube", purpose: "Static Application Security Testing (SAST)" },
        { name: "OWASP ZAP", purpose: "Dynamic Application Security Testing (DAST)" },
        { name: "Trivy", purpose: "Container image vulnerability scanning" },
        { name: "GitLeaks", purpose: "Secret and credential detection" },
        { name: "npm audit", purpose: "Dependency vulnerability scanning" },
        { name: "Prometheus", purpose: "Metrics collection and alerting" },
        { name: "Grafana", purpose: "Monitoring dashboard visualization" },
      ],
      implementationSteps: [
        {
          title: "Jenkins Pipeline Architecture",
          description:
            "Designed a multi-stage Jenkinsfile with declarative pipeline syntax. Defined stages for checkout, build, test, security scan, containerize, and deploy. Configured Jenkins agents with Docker support for isolated build environments.",
          image: "/projects/devsecops-pipeline/pipeline-stages.png",
          imageCaption: "Jenkins pipeline stages overview",
        },
        {
          title: "SAST Integration with SonarQube",
          description:
            "Deployed SonarQube server in a Docker container. Configured the Jenkins SonarQube plugin and quality gate webhook. Set up project-specific quality profiles with security-focused rules. Automated code quality reports generation.",
          image: "/projects/devsecops-pipeline/sonarqube-dashboard.png",
          imageCaption: "SonarQube quality gate and analysis dashboard",
        },
        {
          title: "DAST with OWASP ZAP",
          description:
            "Integrated OWASP ZAP as an automated security scanner in the pipeline. Configured ZAP to run active and passive scans against the deployed application. Set up custom scan policies focusing on common web vulnerabilities (SQL injection, XSS, CSRF).",
          image: "/projects/devsecops-pipeline/zap-report.png",
          imageCaption: "OWASP ZAP automated security scan report",
        },
        {
          title: "Monitoring with Prometheus & Grafana",
          description:
            "Set up Prometheus to collect metrics from Jenkins, Docker, and application endpoints. Built Grafana dashboards for pipeline performance, deployment frequency, and vulnerability trends. Configured alerting rules for pipeline failures and security issues.",
          image: "/projects/devsecops-pipeline/grafana-dashboard.png",
          imageCaption: "Grafana monitoring dashboard with pipeline metrics",
        },
      ],
      screenshots: [
        {
          src: "/projects/devsecops-pipeline/pipeline-stages.png",
          alt: "Jenkins pipeline stages",
          caption: "Pipeline Stages — Full DevSecOps pipeline execution",
        },
        {
          src: "/projects/devsecops-pipeline/sonarqube-dashboard.png",
          alt: "SonarQube analysis dashboard",
          caption: "SonarQube — Static analysis and quality gate results",
        },
        {
          src: "/projects/devsecops-pipeline/grafana-dashboard.png",
          alt: "Grafana monitoring dashboard",
          caption: "Grafana — Real-time monitoring and metrics visualization",
        },
      ],
      featured: true,
      staggered: true,
    },
    {
      id: 3,
      slug: "login-security",
      title: "Login Website Security Project",
      category: "Web Application",
      tags: ["HTML", "CSS", "JavaScript", "Security Testing", "Documentation"],
      description:
        "A web application project used for practicing secure development workflow, documentation, and testing.",
      longDescription: `This project served as a practical learning environment for implementing secure web development practices. The application is a simple login system built with vanilla HTML, CSS, and JavaScript, but the focus was on applying comprehensive security testing and documentation methodologies.

The project was used to practice the entire secure development lifecycle (SDLC) — from threat modeling and secure coding guidelines, to automated security testing and vulnerability remediation documentation.

Key learning outcomes included understanding common web vulnerabilities (OWASP Top 10), implementing input validation and sanitization, secure session management, and creating comprehensive security testing documentation that could be used in academic and professional settings.`,
      coverImage: "https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "HTML5", purpose: "Page structure and forms" },
        { name: "CSS3", purpose: "Responsive styling" },
        { name: "JavaScript", purpose: "Client-side validation and logic" },
        { name: "OWASP ZAP", purpose: "Security vulnerability scanning" },
        { name: "Burp Suite", purpose: "Manual penetration testing" },
      ],
      implementationSteps: [
        {
          title: "Secure Login Form Design",
          description:
            "Created a login interface with proper input validation, CSRF token implementation, and secure form handling. Applied security-focused CSS to prevent UI redressing attacks.",
          image: "/projects/login-security/login-form.png",
          imageCaption: "Secure login form with validation",
        },
        {
          title: "Security Testing & Documentation",
          description:
            "Performed comprehensive security testing using OWASP ZAP and manual testing techniques. Documented all findings including SQL injection attempts, XSS vectors, and session management issues. Created remediation reports for each discovered vulnerability.",
          image: "/projects/login-security/security-report.png",
          imageCaption: "Security testing report and vulnerability findings",
        },
      ],
      screenshots: [
        {
          src: "/projects/login-security/login-form.png",
          alt: "Login form interface",
          caption: "Login Interface — Secure form with input validation",
        },
        {
          src: "/projects/login-security/security-report.png",
          alt: "Security testing documentation",
          caption: "Security Report — Vulnerability assessment documentation",
        },
      ],
      featured: false,
      staggered: false,
    },
    {
      id: 4,
      slug: "monitoring-dashboard",
      title: "Monitoring Dashboard Experiment",
      category: "Observability",
      tags: ["Prometheus", "Grafana", "Linux", "Node Exporter", "Docker"],
      description:
        "A monitoring setup for visualizing system metrics, application performance, and infrastructure health through Grafana dashboards.",
      longDescription: `This project is an infrastructure monitoring experiment using the Prometheus + Grafana stack. The setup collects and visualizes system-level metrics from Linux servers, Docker containers, and custom application endpoints.

The monitoring stack was deployed on Ubuntu Server using Docker Compose for easy setup and reproducibility. Prometheus collects metrics from Node Exporter (system metrics), cAdvisor (container metrics), and custom application endpoints. Grafana provides the visualization layer with pre-configured dashboards.

Key metrics monitored include CPU utilization, memory usage, disk I/O, network traffic, container resource consumption, application response times, and error rates. Alert rules were configured in Prometheus to send notifications when critical thresholds are exceeded.

This experiment provided hands-on experience with observability principles, metric types (counters, gauges, histograms), PromQL query language, and dashboard design best practices.`,
      coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "Prometheus", purpose: "Metrics collection and storage" },
        { name: "Grafana", purpose: "Dashboard visualization" },
        { name: "Node Exporter", purpose: "Linux system metrics" },
        { name: "cAdvisor", purpose: "Container metrics collection" },
        { name: "Docker Compose", purpose: "Service orchestration" },
        { name: "Ubuntu Server", purpose: "Host operating system" },
      ],
      implementationSteps: [
        {
          title: "Infrastructure Setup",
          description:
            "Set up Ubuntu Server as the monitoring host. Deployed Prometheus, Grafana, Node Exporter, and cAdvisor using Docker Compose. Configured network settings and persistent volumes for data storage.",
          image: "/projects/monitoring-dashboard/infrastructure.png",
          imageCaption: "Docker Compose infrastructure architecture",
        },
        {
          title: "Prometheus Configuration",
          description:
            "Configured Prometheus scrape targets for Node Exporter, cAdvisor, and application endpoints. Set up recording rules for frequently-used PromQL queries. Configured alerting rules for critical system thresholds.",
          image: "/projects/monitoring-dashboard/prometheus-config.png",
          imageCaption: "Prometheus targets and scrape configuration",
        },
        {
          title: "Grafana Dashboard Design",
          description:
            "Built custom Grafana dashboards for system overview, container monitoring, and application performance. Used PromQL queries to create meaningful visualizations including time-series graphs, gauges, and stat panels.",
          image: "/projects/monitoring-dashboard/grafana-panels.png",
          imageCaption: "Custom Grafana dashboard with system metrics",
        },
      ],
      screenshots: [
        {
          src: "/projects/monitoring-dashboard/grafana-panels.png",
          alt: "Grafana dashboard panels",
          caption: "System Overview — CPU, memory, disk, and network metrics",
        },
        {
          src: "/projects/monitoring-dashboard/prometheus-config.png",
          alt: "Prometheus configuration and targets",
          caption: "Prometheus — Active scrape targets and service discovery",
        },
      ],
      featured: false,
      staggered: true,
    },
  ],
  ID: [
    {
      id: 1,
      slug: "secure-verify",
      title: "Sistem Verifikasi Produk Aman",
      category: "Keamanan Web / DevSecOps",
      tags: ["Node.js", "Express", "MySQL", "Docker", "JWT", "Kode QR"],
      description:
        "Aplikasi web verifikasi produk yang aman dengan kontrol akses berbasis peran, validasi produk, verifikasi kode QR, autentikasi JWT, dan penerapan berbasis kontainer.",
      longDescription: `Proyek ini adalah aplikasi web full-stack yang dirancang untuk memverifikasi keaslian produk menggunakan kode QR dan mekanisme autentikasi yang aman. Sistem ini mengimplementasikan kontrol akses berbasis peran (RBAC) dengan tiga tingkat pengguna berbeda: Admin, Produsen, dan Konsumen.

Aplikasi ini memiliki sistem manajemen siklus hidup produk yang lengkap — mulai dari pendaftaran produk dengan kode verifikasi unik, pembuatan kode QR untuk produk fisik, hingga verifikasi sisi konsumen melalui alur pemindaian dan verifikasi.

Keamanan merupakan fokus utama selama proses pengembangan. Sistem ini menggunakan JWT (JSON Web Tokens) untuk autentikasi tanpa status, bcrypt untuk hashing kata sandi, sanitasi input untuk mencegah injeksi SQL dan serangan XSS, serta penerapan HTTPS untuk semua komunikasi API.

Seluruh aplikasi dikontainerisasi menggunakan Docker dan Docker Compose, membuatnya mudah disebarkan dan diskalakan di berbagai lingkungan. Jalur CI/CD mengintegrasikan pengujian keamanan di setiap tahap, termasuk SAST (Static Application Security Testing) dengan SonarQube, DAST (Dynamic Application Security Testing) dengan OWASP ZAP, dan pemindaian kerentanan kontainer dengan Trivy.`,
      coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200&h=675",
      githubUrl: "https://github.com/Marsellns/Secure-Verify-Modern",
      techStack: [
        { name: "Node.js", purpose: "Lingkungan runtime backend" },
        { name: "Express.js", purpose: "Kerangka kerja REST API" },
        { name: "MySQL", purpose: "Basis data relasional untuk data produk" },
        { name: "Docker", purpose: "Kontainerisasi & penyebaran" },
        { name: "Docker Compose", purpose: "Orkestrasi multi-kontainer" },
        { name: "JWT", purpose: "Token autentikasi" },
        { name: "bcrypt", purpose: "Hashing kata sandi" },
        { name: "QR Code Generator", purpose: "Kode verifikasi produk" },
        { name: "Jenkins", purpose: "Otomatisasi alur CI/CD" },
        { name: "SonarQube", purpose: "Analisis kode statis (SAST)" },
      ],
      implementationSteps: [
        {
          title: "Arsitektur Proyek & Desain Basis Data",
          description:
            "Merancang arsitektur aplikasi dengan pola MVC. Membuat skema basis data MySQL dengan tabel untuk pengguna, produk, log verifikasi, dan pelacakan rantai pasokan. Menerapkan relasi entitas untuk kontrol akses berbasis peran.",
          image: "/projects/secure-verify/architecture.png",
          imageCaption: "Diagram arsitektur aplikasi dan skema basis data",
        },
        {
          title: "Autentikasi & Otorisasi",
          description:
            "Mengimplementasikan autentikasi berbasis JWT dengan token penyegaran. Membangun middleware untuk perlindungan rute berdasarkan peran pengguna (Admin, Produsen, Konsumen). Menambahkan hashing kata sandi bcrypt.",
          image: "/projects/secure-verify/auth-flow.png",
          imageCaption: "Alur autentikasi dan kontrol akses berbasis peran",
        },
        {
          title: "Verifikasi Produk & Sistem Kode QR",
          description:
            "Membangun mesin verifikasi produk inti yang menghasilkan kode HMAC-SHA256 unik untuk setiap produk. Mengintegrasikan pustaka pembuatan kode QR untuk membuat kode yang dapat dipindai. Mengimplementasikan alur pemindaian dan verifikasi yang menghadap konsumen.",
          image: "/projects/secure-verify/qr-verification.png",
          imageCaption: "Pembuatan kode QR dan alur verifikasi produk",
        },
        {
          title: "Kontainerisasi & Alur CI/CD",
          description:
            "Membuat Dockerfile untuk layanan frontend dan backend. Menyiapkan Docker Compose untuk pengembangan lokal dengan MySQL, Node.js, dan Nginx. Membangun alur Jenkins yang mengintegrasikan SonarQube (SAST), OWASP ZAP (DAST), Trivy (pemindaian kontainer), dan penyebaran otomatis.",
          image: "/projects/secure-verify/jenkins-pipeline.png",
          imageCaption: "Alur CI/CD Jenkins dengan tahapan DevSecOps",
        },
        {
          title: "Pengujian Keamanan",
          description:
            "Menjalankan pengujian keamanan komprehensif termasuk analisis statis dengan SonarQube, pengujian dinamis dengan OWASP ZAP, audit ketergantungan dengan npm audit, dan pemindaian kontainer dengan Trivy. Memperbaiki semua kerentanan kritis dan tinggi.",
          image: "/projects/secure-verify/sonarqube-result.png",
          imageCaption: "Hasil analisis SonarQube menunjukkan metrik kualitas kode",
        },
      ],
      screenshots: [
        {
          src: "/projects/secure-verify/dashboard.png",
          alt: "Dasbor admin menunjukkan antarmuka manajemen produk",
          caption: "Dasbor Admin — Manajemen produk dan statistik verifikasi",
        },
        {
          src: "/projects/secure-verify/product-list.png",
          alt: "Katalog produk dengan status verifikasi",
          caption: "Katalog Produk — Menampilkan produk terdaftar beserta status verifikasinya",
        },
        {
          src: "/projects/secure-verify/qr-scan.png",
          alt: "Pemindaian kode QR dan hasil verifikasi",
          caption: "Verifikasi QR — Pemeriksaan keaslian produk dari sisi konsumen",
        },
        {
          src: "/projects/secure-verify/jenkins-pipeline.png",
          alt: "Eksekusi alur CI/CD Jenkins",
          caption: "Jalur Jenkins — CI/CD lengkap dengan tahapan pengujian keamanan",
        },
        {
          src: "/projects/secure-verify/sonarqube-result.png",
          alt: "Analisis kualitas kode SonarQube",
          caption: "Analisis SonarQube — Laporan kualitas kode dan kerentanan keamanan",
        },
      ],
      featured: true,
      staggered: false,
    },
    {
      id: 2,
      slug: "devsecops-pipeline",
      title: "Jalur CI/CD DevSecOps",
      category: "Pengiriman Perangkat Lunak yang Aman",
      tags: ["Jenkins", "Docker", "SonarQube", "OWASP ZAP", "Trivy", "GitLeaks"],
      description:
        "Alur CI/CD menyeluruh yang mengintegrasikan SAST, DAST, audit ketergantungan, pemindaian kontainer, dan alur penyebaran otomatis.",
      longDescription: `Proyek ini mendemonstrasikan jalur DevSecOps komprehensif yang mengintegrasikan pengujian keamanan di setiap tahap proses pengiriman perangkat lunak. Dibangun di Jenkins, alur ini mengotomatiskan seluruh alur kerja mulai dari checkout kode hingga penyebaran produksi.

Jalur ini menerapkan pendekatan keamanan "shift-left", menangkap kerentanan sedini mungkin dalam siklus pengembangan. Setiap komit memicu serangkaian pemeriksaan keamanan otomatis termasuk pengujian keamanan aplikasi statis (SAST) dengan SonarQube, deteksi rahasia dengan GitLeaks, pemindaian kerentanan ketergantungan dengan npm audit, pengujian keamanan aplikasi dinamis (DAST) dengan OWASP ZAP, dan pemindaian citra kontainer dengan Trivy.

Gerbang kualitas ditegakkan pada setiap tahap — jika ditemukan kerentanan tingkat kritis atau tinggi, jalur tersebut secara otomatis gagal dan mengirimkan pemberitahuan ke tim pengembangan. Ini memastikan bahwa tidak ada kode yang tidak aman yang mencapai lingkungan produksi.

Lapisan pemantauan menggunakan Prometheus untuk pengumpulan metrik dan Grafana untuk visualisasi, memberikan dasbor waktu nyata yang melacak waktu eksekusi jalur, tingkat keberhasilan, tren kerentanan, dan frekuensi penerapan.`,
      coverImage: "https://images.unsplash.com/photo-1618401471353-b98a520d9c1a?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "Jenkins", purpose: "Orkestrasi alur CI/CD" },
        { name: "Docker", purpose: "Kontainerisasi untuk semua layanan" },
        { name: "SonarQube", purpose: "Pengujian Keamanan Aplikasi Statis (SAST)" },
        { name: "OWASP ZAP", purpose: "Pengujian Keamanan Aplikasi Dinamis (DAST)" },
        { name: "Trivy", purpose: "Pemindaian kerentanan citra kontainer" },
        { name: "GitLeaks", purpose: "Deteksi rahasia dan kredensial" },
        { name: "npm audit", purpose: "Pemindaian kerentanan dependensi" },
        { name: "Prometheus", purpose: "Pengumpulan metrik dan peringatan" },
        { name: "Grafana", purpose: "Visualisasi dasbor pemantauan" },
      ],
      implementationSteps: [
        {
          title: "Arsitektur Jalur Jenkins",
          description:
            "Merancang Jenkinsfile multi-tahap dengan sintaks jalur deklaratif. Menentukan tahapan untuk checkout, build, test, security scan, containerize, dan deploy. Mengonfigurasi agen Jenkins dengan dukungan Docker untuk lingkungan build yang terisolasi.",
          image: "/projects/devsecops-pipeline/pipeline-stages.png",
          imageCaption: "Gambaran umum tahapan jalur Jenkins",
        },
        {
          title: "Integrasi SAST dengan SonarQube",
          description:
            "Menerapkan server SonarQube dalam wadah Docker. Mengonfigurasi plugin Jenkins SonarQube dan webhook gerbang kualitas. Menyiapkan profil kualitas khusus proyek dengan aturan yang berfokus pada keamanan. Pembuatan laporan kualitas kode otomatis.",
          image: "/projects/devsecops-pipeline/sonarqube-dashboard.png",
          imageCaption: "Dasbor gerbang kualitas dan analisis SonarQube",
        },
        {
          title: "DAST dengan OWASP ZAP",
          description:
            "Mengintegrasikan OWASP ZAP sebagai pemindai keamanan otomatis dalam jalur. Mengonfigurasi ZAP untuk menjalankan pemindaian aktif dan pasif terhadap aplikasi yang diterapkan. Menyiapkan kebijakan pemindaian kustom yang berfokus pada kerentanan web umum (injeksi SQL, XSS, CSRF).",
          image: "/projects/devsecops-pipeline/zap-report.png",
          imageCaption: "Laporan pemindaian keamanan otomatis OWASP ZAP",
        },
        {
          title: "Pemantauan dengan Prometheus & Grafana",
          description:
            "Menyiapkan Prometheus untuk mengumpulkan metrik dari Jenkins, Docker, dan titik akhir aplikasi. Membangun dasbor Grafana untuk kinerja jalur, frekuensi penerapan, dan tren kerentanan. Mengonfigurasi aturan peringatan untuk kegagalan jalur dan masalah keamanan.",
          image: "/projects/devsecops-pipeline/grafana-dashboard.png",
          imageCaption: "Dasbor pemantauan Grafana dengan metrik jalur",
        },
      ],
      screenshots: [
        {
          src: "/projects/devsecops-pipeline/pipeline-stages.png",
          alt: "Tahapan jalur Jenkins",
          caption: "Tahapan Alur — Eksekusi jalur DevSecOps lengkap",
        },
        {
          src: "/projects/devsecops-pipeline/sonarqube-dashboard.png",
          alt: "Dasbor analisis SonarQube",
          caption: "SonarQube — Analisis statis dan hasil gerbang kualitas",
        },
        {
          src: "/projects/devsecops-pipeline/grafana-dashboard.png",
          alt: "Dasbor pemantauan Grafana",
          caption: "Grafana — Pemantauan waktu nyata dan visualisasi metrik",
        },
      ],
      featured: true,
      staggered: true,
    },
    {
      id: 3,
      slug: "login-security",
      title: "Proyek Keamanan Situs Web Login",
      category: "Aplikasi Web",
      tags: ["HTML", "CSS", "JavaScript", "Pengujian Keamanan", "Dokumentasi"],
      description:
        "Proyek aplikasi web yang digunakan untuk berlatih alur kerja pengembangan yang aman, dokumentasi, dan pengujian.",
      longDescription: `Proyek ini berfungsi sebagai lingkungan pembelajaran praktis untuk menerapkan praktik pengembangan web yang aman. Aplikasi ini adalah sistem masuk sederhana yang dibangun dengan vanilla HTML, CSS, dan JavaScript, tetapi fokusnya adalah menerapkan metodologi pengujian keamanan dan dokumentasi komprehensif.

Proyek ini digunakan untuk mempraktikkan seluruh siklus hidup pengembangan aman (SDLC) — mulai dari pemodelan ancaman dan pedoman pengkodean aman, hingga pengujian keamanan otomatis dan dokumentasi perbaikan kerentanan.

Hasil pembelajaran utama mencakup pemahaman tentang kerentanan web umum (OWASP Top 10), menerapkan validasi dan sanitasi input, manajemen sesi yang aman, dan membuat dokumentasi pengujian keamanan komprehensif yang dapat digunakan dalam pengaturan akademik dan profesional.`,
      coverImage: "https://images.unsplash.com/photo-1562813733-b31f71025d54?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "HTML5", purpose: "Struktur halaman dan formulir" },
        { name: "CSS3", purpose: "Penataan gaya responsif" },
        { name: "JavaScript", purpose: "Validasi dan logika sisi klien" },
        { name: "OWASP ZAP", purpose: "Pemindaian kerentanan keamanan" },
        { name: "Burp Suite", purpose: "Pengujian penetrasi manual" },
      ],
      implementationSteps: [
        {
          title: "Desain Formulir Masuk yang Aman",
          description:
            "Membuat antarmuka masuk dengan validasi input yang tepat, penerapan token CSRF, dan penanganan formulir yang aman. Menerapkan CSS yang berfokus pada keamanan untuk mencegah serangan perombakan UI.",
          image: "/projects/login-security/login-form.png",
          imageCaption: "Formulir masuk yang aman dengan validasi",
        },
        {
          title: "Pengujian Keamanan & Dokumentasi",
          description:
            "Melakukan pengujian keamanan komprehensif menggunakan OWASP ZAP dan teknik pengujian manual. Mendokumentasikan semua temuan termasuk upaya injeksi SQL, vektor XSS, dan masalah manajemen sesi. Membuat laporan remediasi untuk setiap kerentanan yang ditemukan.",
          image: "/projects/login-security/security-report.png",
          imageCaption: "Laporan pengujian keamanan dan temuan kerentanan",
        },
      ],
      screenshots: [
        {
          src: "/projects/login-security/login-form.png",
          alt: "Antarmuka formulir masuk",
          caption: "Antarmuka Masuk — Formulir aman dengan validasi input",
        },
        {
          src: "/projects/login-security/security-report.png",
          alt: "Dokumentasi pengujian keamanan",
          caption: "Laporan Keamanan — Dokumentasi penilaian kerentanan",
        },
      ],
      featured: false,
      staggered: false,
    },
    {
      id: 4,
      slug: "monitoring-dashboard",
      title: "Eksperimen Dasbor Pemantauan",
      category: "Observabilitas",
      tags: ["Prometheus", "Grafana", "Linux", "Node Exporter", "Docker"],
      description:
        "Pengaturan pemantauan untuk memvisualisasikan metrik sistem, kinerja aplikasi, dan kesehatan infrastruktur melalui dasbor Grafana.",
      longDescription: `Proyek ini adalah eksperimen pemantauan infrastruktur menggunakan tumpukan Prometheus + Grafana. Pengaturan mengumpulkan dan memvisualisasikan metrik tingkat sistem dari server Linux, wadah Docker, dan titik akhir aplikasi kustom.

Tumpukan pemantauan diterapkan di Server Ubuntu menggunakan Docker Compose untuk pengaturan dan reproduktifitas yang mudah. Prometheus mengumpulkan metrik dari Node Exporter (metrik sistem), cAdvisor (metrik wadah), dan titik akhir aplikasi kustom. Grafana menyediakan lapisan visualisasi dengan dasbor yang telah dikonfigurasi sebelumnya.

Metrik utama yang dipantau meliputi pemanfaatan CPU, penggunaan memori, I/O disk, lalu lintas jaringan, konsumsi sumber daya wadah, waktu respons aplikasi, dan tingkat kesalahan. Aturan peringatan dikonfigurasi di Prometheus untuk mengirim pemberitahuan saat ambang batas kritis terlampaui.

Eksperimen ini memberikan pengalaman langsung dengan prinsip-prinsip observabilitas, jenis metrik (penghitung, pengukur, histogram), bahasa kueri PromQL, dan praktik terbaik desain dasbor.`,
      coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200&h=675",
      techStack: [
        { name: "Prometheus", purpose: "Pengumpulan dan penyimpanan metrik" },
        { name: "Grafana", purpose: "Visualisasi dasbor" },
        { name: "Node Exporter", purpose: "Metrik sistem Linux" },
        { name: "cAdvisor", purpose: "Pengumpulan metrik kontainer" },
        { name: "Docker Compose", purpose: "Orkestrasi layanan" },
        { name: "Ubuntu Server", purpose: "Sistem operasi host" },
      ],
      implementationSteps: [
        {
          title: "Pengaturan Infrastruktur",
          description:
            "Menyiapkan Server Ubuntu sebagai host pemantauan. Menerapkan Prometheus, Grafana, Node Exporter, dan cAdvisor menggunakan Docker Compose. Mengonfigurasi pengaturan jaringan dan volume persisten untuk penyimpanan data.",
          image: "/projects/monitoring-dashboard/infrastructure.png",
          imageCaption: "Arsitektur infrastruktur Docker Compose",
        },
        {
          title: "Konfigurasi Prometheus",
          description:
            "Mengonfigurasi target pengikisan Prometheus untuk Node Exporter, cAdvisor, dan titik akhir aplikasi. Menyiapkan aturan pencatatan untuk kueri PromQL yang sering digunakan. Mengonfigurasi aturan peringatan untuk ambang sistem kritis.",
          image: "/projects/monitoring-dashboard/prometheus-config.png",
          imageCaption: "Target Prometheus dan konfigurasi pengikisan",
        },
        {
          title: "Desain Dasbor Grafana",
          description:
            "Membangun dasbor Grafana khusus untuk tinjauan sistem, pemantauan kontainer, dan kinerja aplikasi. Menggunakan kueri PromQL untuk membuat visualisasi bermakna termasuk grafik deret waktu, pengukur, dan panel stat.",
          image: "/projects/monitoring-dashboard/grafana-panels.png",
          imageCaption: "Dasbor Grafana kustom dengan metrik sistem",
        },
      ],
      screenshots: [
        {
          src: "/projects/monitoring-dashboard/grafana-panels.png",
          alt: "Panel dasbor Grafana",
          caption: "Tinjauan Sistem — Metrik CPU, memori, disk, dan jaringan",
        },
        {
          src: "/projects/monitoring-dashboard/prometheus-config.png",
          alt: "Konfigurasi dan target Prometheus",
          caption: "Prometheus — Target pengikisan aktif dan penemuan layanan",
        },
      ],
      featured: false,
      staggered: true,
    },
  ],
};

/** Helper to find a project by slug */
export function getProjectBySlug(slug: string, lang: "EN" | "ID" = "EN"): Project | undefined {
  return projects[lang].find((p) => p.slug === slug);
}

/** Helper to get all project slugs (for static generation) */
export function getAllProjectSlugs(): string[] {
  return projects.EN.map((p) => p.slug);
}
