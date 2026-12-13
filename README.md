# Deven Rikame · Portfolio

Personal portfolio of **Deven Rikame**, a Mumbai-based full-stack developer working with Java, Spring Boot, React, and Next.js.

**Live:** [devenr.vercel.app](https://devenr.vercel.app)

Designed and built by **OddBandit**.

## Highlights

- **Interactive 3D hero.** A WebGL globe of nodes, data arcs, and orbit rings that follows the cursor and rotates with scroll.
- **3D project showreel.** A scroll-driven flight past every project, each shown as a browser window with a real screenshot of the live site. A "Play showreel" button runs it hands-free.
- **Light and dark themes** that follow the visitor's system setting.
- **Motion with restraint.** Animated counters, word-by-word heading reveals, 3D card tilt, and magnetic buttons. Everything respects `prefers-reduced-motion`.
- **Recruiter-friendly contact.** Email, Gmail compose, copy-to-clipboard, LinkedIn, phone, and a one-click resume download.
- **Production details.** Generated social preview image, favicon and Apple touch icon, sitemap, robots file, JSON-LD `Person` schema, canonical URL, security headers, custom 404, keyboard skip link, visible focus rings, and a mobile menu.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 plus hand-written CSS with design tokens |
| 3D | three.js and React Three Fiber |
| Icons | lucide-react |
| Hosting | Vercel |

## Project structure

```
app/
  page.tsx                 All page content (experience, projects, skills, education)
  layout.tsx               Fonts, metadata, viewport theme colour
  globals.css              Design tokens, light and dark themes, all component styles
  opengraph-image.tsx      Generated 1200x630 social preview
  icon.tsx, apple-icon.tsx Generated favicons
  sitemap.ts, robots.ts    Search engine files
  not-found.tsx            Custom 404
  components/
    HeroScene.tsx          3D globe (loaded client-side only)
    Showreel.tsx           Pinned scroll section, autoplay, progress
    ShowreelScene.tsx      3D flythrough and project panels
    MotionEffects.tsx      Scroll reveals, counters, card tilt, magnetic buttons
    MobileMenu.tsx         Mobile navigation
    CopyEmailButton.tsx    Copy-to-clipboard contact button
public/
  Deven_Resume.pdf         Resume served by the download buttons
  showreel/                Project screenshots used by the showreel
```

## Updating content

Most edits happen in `app/page.tsx`, where each section reads from a plain array (`experience`, `projects`, `skills`, `education`, `stats`).

- **Add a project:** add an entry to `projects`. Give it a `live` URL and an `image` (an 800x500 screenshot in `public/showreel/`) and it appears in the 3D showreel automatically.
- **Replace the resume:** overwrite `public/Deven_Resume.pdf`. Visitors download it as `Deven_Rikame_Resume.pdf`.
- **Keep claims accurate:** every figure on the site should match the current resume.

## Run locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run lint    # ESLint
```

Pushing to `main` deploys to Vercel.
