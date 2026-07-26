# Optimization Changelog — Task B

Fill in your real Lighthouse scores once deployed (Chrome DevTools → Lighthouse tab,
run on the live URL, not localhost — mobile and desktop scores differ). Suggested
format below; replace the [ ] with your actual before/after numbers.

## Before optimization
- Performance: [ ]
- Accessibility: [ ]

## Changes made

### 1. Fixed low-contrast text (Accessibility)
`--slate-light` (#7C8CA0) was used for footer text and testimonial roles against a
near-white background — a measured contrast ratio of **3.2:1**, below the WCAG AA
minimum of 4.5:1 for normal text. Switched both to `--slate` (#4C5D70), which measures
**6.3:1**. This is the single most common Lighthouse Accessibility deduction on
otherwise-clean pages, so it's worth checking every text/background pair, not just
the ones that look faint to the eye.

### 2. Font loading
Used `<link rel="preconnect">` for Google Fonts and `display=swap` in the font URL
from the start, so text renders immediately in a fallback font instead of staying
invisible while the webfont loads (avoids a common "Ensure text remains visible
during webfont load" flag).

### 3. No unoptimized images
The page uses no raster images (icons are Unicode glyphs, not image files), which
sidesteps the most common Performance penalty — oversized/unlazy-loaded images —
entirely. If you add real photography later, use `loading="lazy"` on any
below-the-fold `<img>` and serve WebP/AVIF with explicit `width`/`height` attributes
to prevent layout shift.

### 4. Semantic HTML and heading order
Single `<h1>` in the hero, `<h2>` per section, `<h3>` per card — no skipped levels.
Form inputs all have associated `<label>` elements via `for`/`id`, and validation
errors are announced via `role="alert"` so screen readers pick them up without a
page reload.

## After optimization
- Performance: [ ]
- Accessibility: [ ]

## What I'd still check with more time
- Run WebPageTest or Lighthouse in mobile-throttled mode (not just desktop) — the
  hero stats row and pricing grid are the most likely candidates for further
  spacing/layout shift tuning under slow 3G.
- Self-host the two Google Fonts weights actually used instead of pulling from
  fonts.googleapis.com, to remove one external render-blocking request entirely.
