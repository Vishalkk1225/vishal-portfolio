# Vishal K K — Portfolio

A premium, recruiter-focused portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, and Framer Motion. Dark glassmorphism design with an "Insight Terminal" signature hero element (an animated SQL query that resolves into a results panel), live GitHub API integration, and 18 fully built sections.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm run start
```

> **Note on fonts:** this project uses `next/font/google` (Space Grotesk, Inter, JetBrains Mono), which downloads font files from Google Fonts at build time. You need an active internet connection the first time you run `npm run build` or `npm run dev`. If you're building in a fully offline/sandboxed CI environment, swap `next/font/google` in `src/app/layout.tsx` for self-hosted font files or `next/font/local`.

## Environment variables

Copy `.env.example` to `.env.local` if you want to raise the GitHub API rate limit:

```bash
cp .env.example .env.local
```

```
GITHUB_TOKEN=ghp_xxxxxxxxxxxx
```

This is optional — the GitHub section works without it (60 requests/hour, which is plenty for a portfolio site with hourly ISR caching). Generate a classic token with no scopes at [github.com/settings/tokens](https://github.com/settings/tokens).

## Project structure

```
src/
  app/
    layout.tsx        Root layout — fonts, metadata, JSON-LD structured data
    page.tsx           Assembles every section in order
    globals.css         Design tokens, glassmorphism utilities, focus states
    sitemap.ts           Dynamic sitemap.xml
    robots.ts             Dynamic robots.txt
    not-found.tsx           Custom 404 page
  components/
    nav.tsx                  Nav bar, mobile menu, command palette, theme toggle
    hero.tsx                  Hero section
    insight-terminal.tsx        Signature animated SQL terminal (the hero's centerpiece)
    about.tsx                     About section
    experience-timeline.tsx        Internship timeline
    skills.tsx                      Filterable skills grid
    projects.tsx                     Project search + filter
    project-card.tsx                  Expandable project detail card
    research.tsx                       Published research section
    education.tsx                       Education section
    achievements.tsx                     Achievements section
    certifications.tsx                    Certifications section
    github-showcase.tsx                     Live GitHub stats (server component)
    github-language-chart.tsx                 Language breakdown pie chart
    resume.tsx                                 Resume preview/download section
    contact.tsx                                 Contact form + info
    faq.tsx                                      FAQ accordion
    future-goals.tsx                              Future goals section
    blog-placeholder.tsx                            Blog placeholder, easy to extend
    footer.tsx                                       Footer
    loading-screen.tsx, custom-cursor.tsx, back-to-top.tsx    Extra polish
    reveal.tsx, section-heading.tsx                             Shared building blocks
  lib/
    data.ts     Single source of truth for all content — edit this file to update
                the site (projects, skills, experience, certifications, etc.)
    github.ts    GitHub REST API integration with revalidation caching
    utils.ts      Tailwind className merge helper
public/
  images/vishal-profile.jpg    Profile photo (used in Hero/About/Contact/Nav)
  resume/Vishal_KK_Resume.pdf    Resume, served for preview/download/print
  favicon.svg                      Terminal-inspired favicon
```

## Adding new content

Everything content-related lives in `src/lib/data.ts`. To add a project, certification, or role, add an entry to the relevant array — the UI (cards, filters, counts) updates automatically. No component files need to change for routine content updates.

To publish a blog post, add pages under `src/app/blog/` (the section is currently a placeholder pointing here).

## Deployment

This project deploys as-is to:

- **Vercel** — `vercel deploy` or connect the repo in the Vercel dashboard (zero config needed)
- **Netlify** — connect the repo; build command `npm run build`, publish directory `.next` (Netlify's Next.js runtime handles the rest)
- **GitHub** — push to a repo, then connect it to either platform above for CI/CD on every push

Before deploying, update the `siteUrl` constant in `src/app/layout.tsx`, `src/app/sitemap.ts`, and `src/app/robots.ts` to your real production domain.

## Performance & SEO

- Server-rendered GitHub section with 1-hour ISR revalidation — no stale hand-maintained stats
- `next/image` for the profile photo (automatic optimization, lazy loading)
- Dynamic `sitemap.xml`, `robots.txt`, Open Graph tags, Twitter Cards, and JSON-LD `Person` structured data
- Respects `prefers-reduced-motion` throughout; visible keyboard focus states on every interactive element

## Contact form

The contact form currently opens the visitor's email client pre-filled with their message (no backend required). To send messages silently instead, wire up an API route (e.g. with [Resend](https://resend.com)) or a service like EmailJS inside `src/components/contact.tsx`'s `onSubmit` handler.
