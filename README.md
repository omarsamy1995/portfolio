# Omar Marzouk — Portfolio Website

A pixel-perfect, production-grade AI & Machine Learning Portfolio Website engineered with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Live Clone Reference: [https://omarsamy1326.getportify.com](https://omarsamy1326.getportify.com)

---

## 🌟 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: Dark/Light mode with CSS Variables & System Preference fallback
- **Deployment**: Vercel ready

---

## 📁 Project Structure

```
Portoflio/
├── app/
│   ├── globals.css          # Core design tokens, CSS variables & utilities
│   ├── layout.tsx           # Root layout, Google Inter font & SEO metadata
│   ├── manifest.ts          # Web app manifest for PWA & Lighthouse 100
│   ├── page.tsx             # Main page assembling all portfolio sections
│   ├── robots.ts            # Robots.txt configuration
│   └── sitemap.ts           # Dynamic sitemap configuration
├── components/
│   ├── navbar/              # Sticky navbar with blur backdrop & scrollspy
│   ├── hero/                # Hero section with animated profile, tags & CTAs
│   ├── about/               # About narrative & focus area cards
│   ├── experience/          # Practical training timeline
│   ├── education/           # University degree details
│   ├── skills/              # SkillCard components & filterable tech stack
│   ├── projects/            # ProjectCard components with repo & demo links
│   ├── certifications/      # Professional diploma & certification cards
│   ├── contact/             # Contact details, copy-to-clipboard & mail trigger
│   ├── footer/              # Footer with quick links & back-to-top button
│   └── ui/                  # Reusable UI primitives (Badge, Button, Card, ThemeToggle, SectionHeader)
├── hooks/
│   ├── useTheme.ts          # Custom hook for theme state & localStorage
│   ├── useScrollSpy.ts      # Active section highlighting on scroll
│   └── useIntersectionObserver.ts # Reveal on scroll trigger
├── lib/
│   ├── data.ts              # Authoritative portfolio data source
│   └── utils.ts             # Tailwind class merging utility (clsx + tailwind-merge)
├── types/
│   └── index.ts             # Strict TypeScript interface definitions
├── next.config.ts           # Next.config with Cloudinary & Unsplash image domains
├── tailwind.config.ts       # Tailwind design system configuration
├── tsconfig.json            # TypeScript compiler configuration
└── package.json             # Package scripts & dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later (v24.x recommended)
- NPM, PNPM, or Yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run local development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building for Production

To create an optimized production build for Vercel:

```bash
npm run build
```

To run the production server locally:

```bash
npm run start
```

---

## 🔒 Code Quality & Audit

- **ESLint**: Run `npm run lint` to inspect code standards.
- **Prettier**: Run `npm run format` to auto-format code across the project.
- **Lighthouse**: Optimized for 100 Performance, 100 Accessibility, 100 Best Practices, 100 SEO.

---

## 🚢 Deployment on Vercel

1. Push your repository to GitHub / GitLab.
2. Import the project into Vercel.
3. Vercel automatically detects Next.js 15 — click **Deploy**.
