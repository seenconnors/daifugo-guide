# Daifugo — a Visual Guide

A single-page, scroll-driven website that teaches the Japanese card game **Daifugo**
("Big Millionaire") to total beginners — mostly through pictures. Inspired in spirit
by [themahjong.guide](https://themahjong.guide): learn the game in five minutes.

100% static. No backend, no build framework, no dependencies at runtime. Cards are
rendered as **custom SVG/CSS** (no images, no emoji) so they stay crisp and animatable.

## Why vanilla HTML/CSS/JS

The reference is a static site, the content is hard-coded, and the interactions are a
handful of scroll-triggered reveals plus three scripted card animations. A framework
would add weight for no benefit. Plain files deploy to GitHub Pages by copying.

## Run locally

No install needed — it's static files. Any static server works:

```bash
# from this folder
npm run dev          # serves at http://localhost:5173 (uses npx serve)
# or, if you have Python:
python3 -m http.server 5173
```

Then open <http://localhost:5173>. (Opening `index.html` directly via `file://` also
works, since there are no module imports or fetches.)

## Build

```bash
npm run build        # assembles a clean deployable copy into dist/
npm run preview      # serve the built dist/ to check it
```

`build.js` just copies `index.html`, `css/`, and `js/` into `dist/` and adds a
`.nojekyll` marker. There's nothing to transpile.

## Deploy to GitHub Pages

**Option A — serve from `dist/` on a branch:**

1. `npm run build`
2. Commit and push the repo.
3. In **Settings → Pages**, set the source to your branch and the `/dist` folder
   (or push the contents of `dist/` to a `gh-pages` branch).

**Option B — serve the root directly** (simplest, since the site is already static):

1. Push this folder to a repo.
2. **Settings → Pages → Source: Deploy from branch**, pick `main` and `/ (root)`.
3. Add an empty `.nojekyll` file at the root so Pages doesn't run Jekyll.

Either way, the site is live at `https://<user>.github.io/<repo>/`.

## Where to edit content

| You want to change… | Edit… |
|---|---|
| **Any wording, captions, card data, section order** | `js/content.js` ← single source of truth |
| The look (colors, type, spacing, card style) | `css/styles.css` (design tokens live at the top under `:root`) |
| How a section *type* renders | `js/main.js` (`renderers` map) |
| The interactive animations | `js/animations.js` |
| The card SVG components | `js/cards.js` |

### Adding a section

1. Add an object to `CONTENT.sections` in `js/content.js` with a `type`.
2. If it's a new `type`, add a matching renderer in the `renderers` map in `js/main.js`.

That's the whole separation: **content is data, layout is renderers, cards are components.**

## File map

```
index.html          shell — loads fonts, mounts #app, pulls in the scripts
css/styles.css      design system, layout, card components, motion
js/cards.js         Card / Hand / Pile — custom SVG playing cards
js/content.js       ALL copy + card data (edit this for content)
js/animations.js    the 3 scripted "wow" sequences
js/main.js          renders sections from content, wires scroll + nav
build.js            copies the site into dist/ for deploy
```

## Accessibility & responsiveness

- Mobile-first; card sizing scales with viewport via CSS `clamp()`.
- Respects `prefers-reduced-motion` — reveals and animation delays collapse.
- Cards carry `aria-label`s; nav dots are real buttons with labels.
