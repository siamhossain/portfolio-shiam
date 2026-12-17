# Shiam Hossain — Portfolio

Personal portfolio of Shiam Hossain, Full-Stack Developer (React, Next.js, TypeScript, Node.js).

Live: https://shiam-hossain.vercel.app

## Tech stack

- **Next.js 16** (App Router) with static export — the whole site is pre-rendered to HTML
- **React 19** + **TypeScript**
- **Bootstrap 5** grid, hand-written CSS with light and dark themes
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
hero text, stats, about, experience, skills, projects, achievements, education,
services, contact details and social links.

- **Contact form:** create a free form at [formspree.io](https://formspree.io) and put its ID
  in `contact_section.formspree_id`. Until then the form opens the visitor's email app.
- **Resume:** replace `public/Shiam_Hossain_Resume.pdf`.
- **Images:** project screenshots, logos and skill icons are in `public/images/`.

## Project structure

```
src/
  app/          Next.js layout (metadata, theme script) and page
  views/Home/   The home page and its tests
  Components/   One folder per section
  hooks/        Theme, header, active-section and scroll-reveal hooks
  data/         Site content and its types
  Static/       Fonts and stylesheets
public/         Images, icons and the resume PDF
```

**Styles:** components load the `.css` files in `src/Static/StyleSheets/`. Each has a `.scss`
source next to it — if you change one, update the other to match.

## Deployment

Deployed on Vercel (`vercel.json` sets the Next.js framework). Pushing to `main` deploys.
