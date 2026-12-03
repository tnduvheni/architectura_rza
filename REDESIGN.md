# ARQ Arquitectura — Redesign Complete ✨

**Minimal. Luxury. Memorable.**

---

## What Changed

Completely redesigned from scratch with a focus on **minimalist luxury** and **eye-catching JavaScript animations**.

### Design System
- **Color palette**: Black `#0d0d0d` / White `#fafaf8` / Gold `#d4c5a0`
- **Typography**: Ultra-thin (200 weight) for headlines, 300 for body
- **Spacing**: Generous whitespace, cleaner hierarchy
- **Accent**: Soft gold for highlights and interactions

### New JavaScript Features

#### 1. **Custom Magnetic Cursor** (desktop only)
- Small white dot follows mouse instantly
- Ring follows with smooth lerp (14% ease)
- Expands into large orb on hover
- Mix-blend-mode difference for visibility on any background
- Respects `prefers-reduced-motion`

#### 2. **Horizontal Line Intro**
- Gold gradient line sweeps left → right
- "ARQ Arquitectura" wordmark wipes in with clip-path
- Background photo fades up with reverse zoom
- Entire intro fades out smoothly
- Session storage ensures one play per session
- 7s fallback timer
- Add `?intro` to URL to replay

#### 3. **Smooth GSAP Transitions**
- Showcase slides: cross-fade with scale + opacity
- Menu overlay: slides down from top with staggered link reveals
- Work grid: horizontal slide transitions (left/right based on direction)
- All reveals: fade + translateY with cubic-bezier easing

#### 4. **Scroll-Driven Work Grid**
- Groups of 4 projects paginated by scroll position
- Sticky container with smooth JS transitions
- Progress dots at bottom track current group
- Automatic detection of scroll direction

#### 5. **Enhanced Interactions**
- Service rows: background sweep + letter-spacing shift on hover
- Work images: scale zoom + gradient overlay on hover
- All links: underline wipe from left with gold
- Process numbers: fade gold on hover
- Forms: gold border on focus

---

## File Changes

### Completely Rewritten
- `css/style.css` — 2,100+ lines, luxury minimalism
- `js/intro.js` — Horizontal line + wordmark wipe
- `js/nav.js` — Custom cursor + magnetic hover
- `js/app.js` — Smooth showcase + work grid
- `js/project.js` — Project page with parallax
- `index.html` — Updated markup
- `project.html` — Updated markup

### Unchanged
- `js/data.js` — All project data
- `webpack.*` — Build config
- `package.json` — Dependencies
- All images in `img/` folder

---

## Run It

```bash
npm start        # Dev server → http://localhost:8082
npm run build    # Production → dist/
```

The intro plays once per session. Force replay:
```
http://localhost:8082/?intro
```

---

## Key Features

### Desktop
- Custom cursor orb with lerp ring
- Full keyboard navigation (arrow keys on showcase)
- Smooth GSAP animations throughout

### Mobile
- Touch swipe on showcase
- Custom cursor hidden
- Responsive grid layouts
- Scroll-spy removed (simpler pagination)

### Accessibility
- Skip links
- ARIA labels on controls
- `prefers-reduced-motion` bypass for all animations
- Semantic HTML5
- Focus management

---

## Design Details

### Showcase
- 5 featured slides (MTG HQ, Riverside, House Nema, Hillside, Jane Furse)
- 22s Ken Burns zoom on active slide
- Numbered dots on right edge
- Gold progress bar at bottom
- Cross-fade + scale transitions

### Work Grid
- 15 projects split into 4 groups
- Scroll position determines active group
- Smooth left/right slide transitions
- Each project has hover zoom + gradient overlay

### Services
- 5 numbered rows
- Hover → gold background sweep + letter-spacing shift
- Arrow appears on hover

### Process
- 4 steps (Listen → Imagine → Resolve → Deliver)
- Giant ghost numbers fade to gold on hover
- 2-column responsive grid

### Contact
- Inline form validation
- Opens mailto: on submit (no backend)
- Gold focus states

---

## Browser Support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript (no transpilation)
- CSS custom properties
- CSS Grid + Flexbox
- Backdrop-filter for header
- Mix-blend-mode for cursor

---

## Performance Notes

Build warnings are **expected** — all warnings are for image file sizes, not code.

Images are served as-is (no optimization pipeline). Consider:
- WebP conversion for smaller sizes
- Lazy loading (already `loading="lazy"` on project images)
- Responsive images with `srcset`

---

## What's Memorable

1. **The intro** — that horizontal gold line wipe is signature
2. **The cursor** — buttery smooth lerp ring, expands on hover
3. **The transitions** — every interaction is smooth and intentional
4. **The restraint** — black, white, gold, nothing else
5. **The typography** — razor-thin headlines, generous spacing

---

Built with GSAP 3, Webpack 5, vanilla JS, and love.

**Server is running at http://localhost:8082** 🚀
