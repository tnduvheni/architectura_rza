# ARQ Arquitectura — Website

Architecture portfolio website for ARQ Arquitectura, a Johannesburg-based studio working across residential, commercial and concept design in South Africa.

---

## Sections

| # | Section | ID | Description |
|---|---------|-----|-------------|
| 1 | **Intro** | `#intro` | Loading screen — `img/1.png` blueprint background with "Arquitectura" typewriter animation |
| 2 | **Showcase** | `#showcase` | Full-screen project slideshow, 6 hero images, navigate with arrows or dot index |
| 3 | **Studio** | `#studio` | Studio statement + facts (location, typologies, collaborators) |
| 4 | **Selected Work** | `#work` | Project grid — `img/background/portfolio_background.png` fixed background, top 8 projects |
| 5 | **Partners** | `#partners` | Collaborator logos — Black Leopards FC, Boxer, MTG, MGB, Sbahle, Unaka, Anza, PIB |
| 6 | **Services** | `#services` | Architecture, Interior design, Concept design, Master planning, Project delivery |
| 7 | **Process** | `#process` | Listen → Imagine → Resolve → Deliver |
| 8 | **Contact** | `#contact` | Enquiry form + studio contact details |
| 9 | **Footer** | — | Brand, copyright, nav links |

---

## Stack

- **Build**: Webpack 5 with webpack-dev-server
- **Animation**: GSAP 3
- **Font**: Jost (Google Fonts) — weights 200, 300, 400
- **No frameworks** — vanilla JS, plain CSS

## Dev

```bash
npm install
npm start        # dev server at http://localhost:8081
npm run build    # production build → dist/
```

Add `?intro` to the URL to replay the loading screen intro on repeat visits:
```
http://localhost:8081/?intro
```

---

## Project structure

```
├── css/
│   └── style.css          # All styles
├── img/
│   ├── 1.png              # Intro loading screen background (blueprint)
│   ├── background/
│   │   └── portfolio_background.png  # Portfolio section fixed background
│   ├── hero/              # Hero/showcase images
│   ├── featured/          # Featured project images
│   ├── portfolio/         # Per-project image folders
│   ├── partners/          # Collaborator logos
│   └── wordmark.png       # Arquitectura wordmark
├── js/
│   ├── app.js             # Main app — showcase, projects grid, editorial sections
│   ├── data.js            # All project + studio data
│   ├── intro.js           # Loading screen animation
│   └── nav.js             # Header, menu overlay, scroll reveals
├── index.html
├── project.html           # Individual project page
├── package.json
├── webpack.common.js
├── webpack.config.dev.js
└── webpack.config.prod.js
```

---

## Images

All images live in `img/`. The dev server serves from the project root so paths like `img/1.png` resolve correctly. The production build copies `img/` into `dist/img/` via CopyPlugin.

### Adding a new project
1. Drop images into `img/portfolio/<project-name>/`
2. Add an entry to the `PROJECTS` array in `js/data.js`
3. The project will appear automatically in the grid and work index

---

## Collaborators

| Logo | Name |
|------|------|
| `img/partners/blacklep.png` | Black Leopards FC |
| `img/partners/Boxer.png` | Boxer |
| `img/partners/pib.png` | PIB Group |
| `img/partners/MGB.png` | MGB Hotel at 2 Ten |
| `img/partners/sbahle.png` | Sbahle Siyakhula |
| `img/partners/Unaka.png` | Unaka Aesthetics |
| `img/partners/anza.png` | Anza |
| `img/partners/mtg.png` | MTG |
