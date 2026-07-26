# NorthPeak Digital

A one-page responsive site for a fictional Shopify/web development agency, built for the
Digital Heroes internship task kit (Role: Web Development).

## Run it locally

No build step — it's plain HTML/CSS/JS.

1. Download `index.html`, `styles.css`, and `script.js` into the same folder.
2. Open `index.html` directly in a browser, **or** for a closer-to-production preview,
   serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

If you're using VS Code, the **Live Server** extension works well here — right-click
`index.html` → "Open with Live Server" for auto-reload while editing.

## Deploy it

Any static host works. Fastest path with Netlify:

1. Push this folder to a public GitHub repo.
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import an existing
   project" → connect the repo.
3. Leave build settings blank (no build command, publish directory = `/`).
4. Deploy — you'll get a live `.netlify.app` URL.

(Vercel and GitHub Pages work the same way if you prefer either of those instead.)

## Design decisions

1. **Palette and type system** — Navy/ice-blue/amber with Space Grotesk (display),
   Inter (body), and IBM Plex Mono (stats and prices), instead of a generic
   light-neutral-plus-warm-accent look. The mono face is reserved for numbers
   specifically, so pricing and stats read as data rather than decoration.

2. **The "ridge" divider** — A jagged clip-path shape between the hero and services
   section is the one deliberate visual signature, tying back to "NorthPeak" without
   using a literal mountain illustration. It's used once, not repeated, to keep it
   from feeling like a template motif.

3. **Pricing tier names (Basecamp / Ascent / Summit)** — Named as a real progression
   rather than generic "Basic/Pro/Enterprise" labels, since the tiers genuinely do
   represent increasing scope — the naming carries information instead of just
   decorating the cards.

## Known assumptions

- The contact form has no backend — submission is simulated client-side with a
  success message. A real build would POST to a form service (Netlify Forms, Formspree)
  or a custom endpoint.
- Testimonials, client names, and stats are fictional, written for this exercise.
