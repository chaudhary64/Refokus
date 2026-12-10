# Refokus — clone

A React + Vite recreation of the Refokus agency website: scroll-driven case
study sections, marquees and page-transition animations.

## Stack

| Layer      | Choice                                        |
| ---------- | --------------------------------------------- |
| Build      | Vite 5                                        |
| UI         | React 18, Tailwind CSS 3                      |
| Routing    | React Router 6 (client-side routes)           |
| Animation  | Framer Motion, Lenis smooth scrolling         |
| Icons      | react-icons                                   |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build
npm run lint     # eslint (must stay clean)
```

## Project structure

```
public/
  assets/images|videos|logo/   Static media referenced by URL (/assets/...)
src/
  assets/fonts/                Self-hosted fonts, bundled by Vite
  components/                  Reusable, page-agnostic UI
    cards/                     Card, BlurCards, Cards (CTA block)
    marquee/                   Marquee row + single logo cell
    ui/                        Button, active-route Indicator
    Loader.jsx                 Route transition overlay
  data/                        Static content (copy, projects, logos)
  hooks/                       Reusable hooks (useWindowWidth, page scroll animations)
  layout/                      Nav, Footer
  pages/                       One folder per route
    home|about|work|news|careers
      <Page>.jsx               Page composition
      components/              Sections used only by that page
  routes/AppRoutes.jsx         Route table (lazy page + transition)
  styles/index.css             Tailwind entry point, base styles, fonts
  App.jsx                      App shell (Lenis + nav + routes)
  main.jsx                     React root
```

### Conventions

- **Imports** use the `@/` alias for anything inside `src/` (`@/components/ui/Button`).
- **Content lives in `src/data/`**, not inside components. Page components only
  render; they never own large literal arrays.
- **Page-only sections** go in `pages/<page>/components/`; anything reused by two
  pages moves to `src/components/`.
- **Images and video** stay in `public/assets/` because they are referenced by URL.
  Fonts live in `src/assets/fonts/` so Vite fingerprints them.
- **Animations** drive motion values from hooks (`use*ScrollAnimations`) so hook
  order stays stable across breakpoints.
- Files are LF, two-space indented, and `npm run lint` should pass before a commit.
