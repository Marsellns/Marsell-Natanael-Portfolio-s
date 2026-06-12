# Marsell Natanael Simanjorang — DevSecOps Portfolio

A professional personal portfolio website built with **Next.js**, **TypeScript**, and **Tailwind CSS**. Designed with a dark, modern, technical aesthetic featuring emerald green accents.

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17 or later
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd portfolio-nextjs

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

### Option 1: Via GitHub (Recommended)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel will auto-detect Next.js — click **"Deploy"**
6. Your portfolio will be live at `your-project.vercel.app`

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts to link your project
# For production deployment:
vercel --prod
```

## ✏️ What to Edit

### Personal Information

| What | File | Location |
|------|------|----------|
| Name, Role, Description | `components/Hero.tsx` | Hero section text |
| About description | `components/About.tsx` | Description paragraphs |
| Email address | `components/Contact.tsx` | `marsellsmjr@gmail.com` — search and replace |
| LinkedIn URL | `components/Footer.tsx` | Replace `href="#"` in LinkedIn link |
| GitHub URL | `components/Footer.tsx`, `components/Contact.tsx` | `https://github.com/Marsellns` |
| Profile photo | `components/About.tsx` | Replace the gradient placeholder div with an `<Image>` component |
| SEO metadata | `app/layout.tsx` | Title, description, Open Graph |

### Projects & Documentation

The portfolio features a built-in rich documentation system for projects without requiring a database.

To add a new project or update documentation:
1. Open `data/projects.ts` and add a new project object to the array.
2. Ensure you provide a unique `slug` (e.g., `my-new-project`).
3. Create a folder matching the slug in `public/projects/my-new-project/`.
4. Add your images to that folder (e.g., `cover.png`, `screenshot1.png`).
5. Reference those image paths in the `projects.ts` data (e.g., `coverImage: "/projects/my-new-project/cover.png"`).

The project will automatically appear on the homepage and generate a rich detail page at `/work/my-new-project` featuring:
- Tech stack grid
- Implementation steps with alternating text/image layouts
- Screenshot gallery with a built-in lightbox modal
- Fallback placeholders if images are missing

## 🎨 Design System

- **Background**: `#131313`
- **Surface**: `#1c1b1b`, `#201f1f`, `#2a2a2a`
- **Text**: `#e5e2e1` (primary), `#bbcabf` (muted)
- **Accent**: `#10b981` (emerald), `#4edea3` (bright emerald)
- **Fonts**: Geist (body), Playfair Display (display accents)

## 📁 Project Structure

```
portfolio-nextjs/
├── app/
│   ├── layout.tsx        # Root layout + SEO metadata
│   ├── page.tsx          # Main single-page portfolio
│   └── globals.css       # Design system + custom styles
├── components/
│   ├── Navbar.tsx         # Sticky navbar with mobile menu
│   ├── SideMeta.tsx       # Vertical side text (desktop)
│   ├── SectionHeader.tsx  # Reusable section identifier
│   ├── Hero.tsx           # Full-viewport hero section
│   ├── About.tsx          # About section
│   ├── Skills.tsx         # Tech stack cards
│   ├── Work.tsx           # Project cards (glassmorphism)
│   ├── Contact.tsx        # Contact form + info cards
│   └── Footer.tsx         # Footer with social links
├── data/
│   ├── skills.ts          # Skill categories data
│   └── projects.ts        # Project data
├── public/
│   └── profile-placeholder.svg
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

## 📋 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Geist, Playfair Display (via next/font)
- **Deployment**: Vercel

## 📄 License

© 2026 Marsell Natanael Simanjorang. All rights reserved.
