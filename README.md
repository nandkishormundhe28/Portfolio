# Nandkishor Mundhe — Portfolio (React + Tailwind + Vite)

Modern, responsive personal portfolio with smooth scrolling, subtle hover animations, and fade-in effects.

## Quick Start

1. Install deps
```bash
npm install
```
2. Development
```bash
npm run dev
```
3. Build
```bash
npm run build && npm run preview
```

## Place Your Resume
Put your resume file at `public/resume.pdf` so the Download button works. If your file is named differently, update `resumeUrl` in `src/data/content.js`.

## Update Your Content
Edit `src/data/content.js` to personalize:
- `person`: name, title, location, email, phones, socials
- `profile`: About text
- `education`, `experience`, `projects`, `skills`, `certifications`

## Deploy
- Vercel: Import the repo, framework preset: Vite. Build command: `npm run build`. Output: `dist`.
- GitHub Pages: Use an action for Vite or push `dist` to `gh-pages` branch. Ensure SPA fallback to `index.html`.

## Tech
- React 18, Vite 5
- Tailwind CSS 3
- IntersectionObserver for fade-in animations


