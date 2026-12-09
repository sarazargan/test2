# PITANT Website

React frontend for the PITANT industrial recorder company website, built from the
Figma wireframe design.

## Stack

- **React 19** + **TypeScript**
- **Vite** build tool / dev server
- **React Router** for client-side routing
- **CSS Modules** for scoped styling
- **Inter** font (loaded from Google Fonts)

No Node.js backend — this is a pure frontend SPA.

## Project structure

```
src/
  app/
    layout, routes
  components/         # reusable UI
    Button.tsx          # primary button (solid black)
    SecondaryButton.tsx # outlined button (light / dark variants)
    Card.tsx            # homepage content card — the design reference
    Header.tsx          # shared header with mega menu + mobile menu
    Footer.tsx          # shared footer (repeated on all pages)
    Section.tsx         # alternating-bg section wrapper
  pages/               # 8 page templates from the Figma wireframe
    Home.tsx            # reference page with card grids
    ProductDetail.tsx   # R24 product page
    Solutions.tsx       # solutions directory
    SolutionDetail.tsx  # single solution (dynamic route)
    Documents.tsx       # technical document library
    Company.tsx         # company & editorial
    Contact.tsx         # contact & request form
    NotFound.tsx        # 404 / utility
```

## Getting started

```bash
npm install
npm run dev      # starts Vite on http://localhost:3000
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Design tokens

Colors and spacing are defined as CSS custom properties in `src/index.css`,
extracted from the Figma file:

- `--color-black: #000000` — header / mega menu background
- `--color-surface-dark: #080B0B` — mobile menu background
- `--color-border-dark: #191C21` — hairline borders on dark
- `--color-text-dark: #21262B` — primary text
- `--color-text-muted: #555F69` — secondary text
- `--color-bg-light: #F7F8F9` — alternating section background
- `--color-bg-footer: #EBE8E5` — footer background

## Pages

The site mirrors the 8 desktop templates from the Figma wireframe:

1. **Home** (`/`) — hero, solution-area cards, product cards, features, CTA
2. **Product Detail** (`/product/r24`) — R24 specs and related solutions
3. **Directory** (`/solutions`) — filterable solutions grid
4. **Solution Detail** (`/solutions/:slug`) — per-solution deep page
5. **Technical Document** (`/documents`) — document library table
6. **Company & Editorial** (`/company`) — company hero, values, stories
7. **Contact & Request** (`/contact`) — request form with mode tabs
8. **Utility** (`*` / 404) — not-found page

## Components

- **Header** — sticky black bar with desktop nav (mega menu on hover) and a
  full-screen mobile drill-down menu. Repeated on every page via `App.tsx`.
- **Footer** — 4-column link footer on a warm grey background. Repeated on
  every page.
- **Button** — primary (solid black) and secondary (outlined) variants, in
  three sizes. Renders as `<Link>` when `href` is set, else `<button>`.
- **SecondaryButton** — thin wrapper around `Button` defaulting to the
  secondary variant; pass `dark` for use on black backgrounds.
- **Card** — the homepage content card: eyebrow, title, description,
  "Learn more" CTA. Used as the structural and visual reference across the
  site.
