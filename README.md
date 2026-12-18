# Shiam Hossain — Portfolio

Personal portfolio of Shiam Hossain, Full-Stack Developer (React, Next.js, TypeScript, Node.js).

Live: https://shiam-hossain.vercel.app

## Tech stack

- **Next.js 16** (App Router) with static export — the whole site is pre-rendered to HTML
- **React 19** + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui** components, **Lucide** icons, light and dark themes
- **Vitest** + **React Testing Library** for tests, **ESLint** (`eslint-config-next`)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server (`npm start` does the same) |
| `npm run build`   | Build the static site into `out/`              |
| `npm run preview` | Serve the built `out/` folder locally          |
| `npm test`        | Run the tests once                             |
| `npm run lint`    | Lint the project                               |

## Editing content

Almost all text lives in [`src/data/staticData.ts`](src/data/staticData.ts):
intro, stats, about, experience, skills, projects, achievements, education,
contact details and social links.

- **Contact form:** create a free form at [formspree.io](https://formspree.io) and put its ID
  in `contact_section.formspree_id`. Until then the form opens the visitor's email app.
- **Resume:** replace `public/Shiam_Hossain_Resume.pdf`.
- **Images:** project screenshots, logos and skill icons are in `public/images/`.
- **GitHub card:** the Overview page reads public stats from the GitHub API at build time,
  for the username in `social_links.github`. Set `GITHUB_TOKEN` in the build environment
  to avoid the API's rate limit; if the API can't be reached the card shows a profile link.

## Project structure

```
src/
  app/          Routes: Overview (/), projects, experience, skills, education, contact
  dashboard/    App shell (sidebar, top bar), shared cards, page components and their tests
  ui/           shadcn/ui primitives (button, card, badge, sheet)
  lib/          Helpers: career dates, GitHub stats, class names
  hooks/        Theme hook
  data/         Site content and its types
  Static/fonts/ Inter font files
public/         Images and the resume PDF
```

**Styles:** Tailwind utility classes in the components; theme colours are CSS variables in
[`src/app/globals.css`](src/app/globals.css).

## Deployment

Deployed on Vercel (`vercel.json` sets the Next.js framework). Pushing to `main` deploys.
