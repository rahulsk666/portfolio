# Rahul S Kumar — Portfolio

Personal portfolio of **Rahul S Kumar**, Full Stack Product Engineer.
Live at [www.rahulskumar.online](https://www.rahulskumar.online/).

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 5** (build tooling)
- **Tailwind CSS 3** with a small set of shadcn-style UI primitives
- **Framer Motion** (animations)
- **EmailJS** (contact form) + **Sonner** (toasts)

## Getting Started

```bash
npm install
npm run dev        # http://localhost:8080
```

### Environment variables

The contact form needs EmailJS credentials. Create a `.env` file:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run typecheck` | Type-check without emitting |

## Project Structure

```
src/
├── content/
│   ├── appCopy.ts        # All site text (hero, sections, form, footer)
│   └── siteData.ts       # Projects, skills, education, links, stats
├── components/
│   ├── Header / Hero / Projects / Skills / About / Contact / Footer
│   └── ui/               # card, button, sonner
├── lib/
│   ├── utils.ts          # cn() class helper
│   └── downloadResume.ts
├── pages/Index.tsx       # Page composition (lazy-loaded sections)
├── App.tsx
├── main.tsx
└── index.css
public/
├── 404.html              # Branded not-found page
├── rahul.jpg / .webp     # Optimized portrait
├── og-image.jpg          # Social share card (1200×630)
├── sitemap.xml
├── robots.txt
└── Resume/resume.pdf
```

Content is centralized: edit text in `appCopy.ts` and structured data
(projects, skills, education, links) in `siteData.ts` — components don't
hard-code copy.

## SEO

- Meta tags, Open Graph, Twitter cards and JSON-LD (`Person` + `WebSite`)
  live in `index.html`.
- `public/sitemap.xml` and `public/robots.txt` are served from the site root.
- Unknown routes return a real HTTP 404 with the branded `public/404.html`.

## Deployment

Deployed on **Vercel**. `vercel.json` sets immutable caching for hashed
assets in `/assets/*` plus basic security headers.

```bash
npm run build      # output in dist/
```
