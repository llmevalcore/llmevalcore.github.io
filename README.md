# EvalCore — Landing Page

A modern, dark-mode landing page for **EvalCore**, an enterprise-grade LLM evaluation platform ("the Moody's for AI"). Built to convey trust, rigor, and observability.

**Live site:** https://llmevalcore.github.io

## Tech Stack

- [React](https://react.dev/) (via [Vite](https://vitejs.dev/))
- [Tailwind CSS](https://tailwindcss.com/) v3
- [lucide-react](https://lucide.dev/) — icons
- [framer-motion](https://www.framer.com/motion/) — scroll animations
- [gh-pages](https://github.com/tschaub/gh-pages) — deployment

## Local Development

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Deploy

Deployment targets the `llmevalcore.github.io` org-site repo. The `deploy`
script builds and publishes `dist/` to the `gh-pages` branch:

```bash
npm run deploy
```

GitHub Pages serves the `gh-pages` branch at https://llmevalcore.github.io.

## Project Structure

```
src/
  App.jsx              # Page composition
  main.jsx             # React entry
  index.css            # Tailwind directives + base theme
  components/
    Navbar.jsx
    Hero.jsx           # includes animated mock fuzzing terminal
    FeaturesGrid.jsx   # 2x2 core pillars
    IndustryFocus.jsx  # FinTech stress-testing spotlight
    ResearchCTA.jsx
    Footer.jsx
    Section.jsx        # reusable framer-motion fade/slide wrapper
```
