# Optimization Changelog — Task B

## Scores

I ran Lighthouse (Mobile, Navigation mode) on the live deployed URL after building
the site — the contrast fix below was caught and corrected during development,
before the first deploy, so there's no literal "before" Lighthouse run. The scores
below reflect the finished, optimized build:

- **Performance: 95**
- **Accessibility: 96**
- Best Practices: 100
- SEO: 100

Live URL: https://lucent-medovik-c96860.netlify.app/

## Changes made

### 1. Fixed low-contrast text (Accessibility)
`--slate-light` (#7C8CA0) was used for footer text and testimonial roles against a
near-white background — a measured contrast ratio of **3.2:1**, below the WCAG AA
minimum of 4.5:1 for normal text. Switched both to `--slate` (#4C5D70), which measures
**6.3:1**. This is the single most common Lighthouse Accessibility deduction on
otherwise-clean pages, so it's worth checking every text/background pair, not just
the ones that look faint to the eye.

### 2. Fixed missing favicon (Console/Best Practices)
The browser was requesting `/favicon.ico` by default and getting a 404, which showed
up as a console error. Added a small inline SVG favicon (encoded directly in the
`<link>` tag) so there's no missing file and no extra network request for a separate
image file.

### 3. Font loading
Used `<link rel="preconnect">` for Google Fonts and `display=swap` in the font URL
from the start, so text renders immediately in a fallback font instead of staying
invisible while the webfont loads (avoids a common "Ensure text remains visible
during webfont load" flag).

### 4. No unoptimized images
The page uses no raster images (icons are Unicode glyphs, not image files), which
sidesteps the most common Performance penalty — oversized/unlazy-loaded images —
entirely. If real photography is added later, use `loading="lazy"` on any
below-the-fold `<img>` and serve WebP/AVIF with explicit `width`/`height` attributes
to prevent layout shift.

### 5. Semantic HTML and heading order
Single `<h1>` in the hero, `<h2>` per section, `<h3>` per card — no skipped levels.
Form inputs all have associated `<label>` elements via `for`/`id`, and validation
errors are announced via `role="alert"` so screen readers pick them up without a
page reload.

## What I'd still check with more time
- Run WebPageTest or Lighthouse in slow-3G-throttled mode specifically — the hero
  stats row and pricing grid are the most likely candidates for further
  spacing/layout shift tuning under a slower connection.
- Self-host the two Google Fonts weights actually used instead of pulling from
  fonts.googleapis.com, to remove one external render-blocking request entirely —
  this is likely most of the remaining 5 points on the Performance score.