# ARQ Arquitectura — Colour Palette

## Current Palette: **Mediterranean Clay**

```css
--black:   #3d3028  /* Deep brown — text, dark sections */
--dark:    #4a3c2e  /* Warm dark brown */
--white:   #faf7f2  /* Warm white — page background */
--warm:    #f4ebe0  /* Sand — section backgrounds */
--muted:   #9d8b7a  /* Warm taupe — labels, captions */
--accent:  #d47854  /* Terracotta — primary accent */
--accent2: #b8956b  /* Clay beige — secondary accent */
```

**Vibe**: Warm, earthy, inviting — Mediterranean villa aesthetic. Think Santorini sunsets, natural materials, clay roof tiles.

## Previous Palette (Soft Warmth)

```css
--black:   #2d2d2d  /* Charcoal */
--dark:    #3a3a3a  /* Slightly lighter charcoal */
--white:   #fafaf8  /* Off-white */
--warm:    #f5f3f0  /* Light warm grey */
--muted:   #a39e97  /* Warm grey */
--accent:  #d4836f  /* Terracotta/clay */
--accent2: #9eb19f  /* Soft sage green */
```

## Original Palette (Heavy Black & Gold)

```css
--black:   #0e0e0e  /* Pure black */
--dark:    #181818  /* Near-black */
--white:   #f7f6f3  /* Cream white */
--warm:    #ece9e3  /* Cream */
--muted:   #9a9690  /* Cool grey */
--accent:  #c8b99a  /* Gold/sand */
--accent2: #a89070  /* Bronze */
```

## Changes Applied

### Global
- Base text color: now charcoal (#2d2d2d) instead of pure black
- Page background: lighter off-white (#fafaf8)
- Section backgrounds (`.bg-warm`): softer warm grey
- Dark sections (`.bg-dark`): charcoal instead of black

### Header & Navigation
- Header background (when solid): light off-white
- Nav links: charcoal with terracotta underline on hover
- Brand: terracotta accent color maintained

### Hero
- Background: light warm grey instead of black
- Scrim: light gradient instead of dark
- Text: charcoal instead of white
- Buttons: terracotta with white text, hover to transparent

### Projects Section
- Filter buttons: charcoal text, terracotta active state
- Cards: photo overlays remain dark for readability
- Accents: terracotta for numbers, pills, year markers

### Services & Testimonials
- Service rows: subtle charcoal backgrounds
- Testimonials: white cards with sage green accents
- Text: charcoal with terracotta highlights

### Stats Bar
- Background: terracotta (accent color)
- Text: white

### Footer
- Background: charcoal (--black: #2d2d2d)
- Text: off-white with terracotta links

## Design Rationale

**Lighter**: Moved from heavy black (#0e0e0e) to charcoal (#2d2d2d), off-white backgrounds, reduced contrast overall

**More Playful**: Terracotta accent (#d4836f) is warmer and friendlier than the previous gold, sage green secondary adds freshness

**Still Professional**: Maintains architectural sophistication through restrained use of color, clean typography, generous whitespace
