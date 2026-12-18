# EKAM (एकं) — Luxury Ethnic Wear Digital Boutique

A digital brand experience and concept proposal website created for **EKAM**, a curated women's ethnic wear boutique in **Rajarampuri, Kolhapur, Maharashtra, India** (opened 1 November 2026).

Live Pre-view (GitHub Pages): [https://riddhi206.github.io/Project-EKAM/](https://riddhi206.github.io/Project-EKAM/)

---

## Brand & Creative Direction

- **Positioning**: A destination for curated Indian handloom weaves, traditional sarees, festive clothing, and contemporary occasion wear—focused on quiet luxury and storytelling rather than generic e-commerce grids.
- **Visual System**: Warm ivory (`#F8F4EC`), warm white (`#FCF9F3`), muted champagne (`#EFE7DA`), deep burgundy (`#541B26`), dark plum (`#2E1520`), and antique gold accents (`#9E7E4E`).
- **Typography**: `Cormorant Garamond` for editorial headlines, `Plus Jakarta Sans` for body copy, and `Noto Serif Devanagari` for `एकं`.
- **Brand Identity**: Includes a custom vector botanical-kalash crest ([`EkamCrest.jsx`](src/components/EkamCrest.jsx)) aligned with EKAM's storefront signage and brand emblem.

---

## Sections & Interactive Features

1. **Navigation & Mobile Drawer** — Scroll-responsive sticky header with `EKAM एकं` crest wordmark, section links, Instagram trigger, and a full-screen mobile navigation drawer.
2. **Editorial Hero** — Full-viewport campaign opening (`"An Art of Being Indian."`).
3. **The House of EKAM** — Brand introduction (`"More Than a Drape. A Feeling."`) with Kolhapur opening metadata.
4. **The Collections** — Filterable showcase across 9 signature categories (`Paithani`, `Pure Silk Patola`, `Uppada Silk`, `Kanjivaram`, `Banarasi Silk Organza`, `Bandhej`, `Tissue, Chiffon & Organza`, `Suits & Dress Materials`, and `Contemporary Occasion Wear`) with an interactive **Lookbook Detail Modal** for weave notes and boutique enquiries.
5. **The EKAM Experience** — Showroom storytelling (`"Come for the Weaves. Stay for the Experience."`) highlighting *Gaddi Saree Viewing*, *Curated Saree Alcoves*, and *Personalised Draping*.
6. **Occasion Editorial** — Interactive six-occasion campaign switcher (`"For Every Occasion That Matters."`) linking directly to matching collection weaves.
7. **Brand Philosophy** — Deep plum-to-burgundy editorial section (`"Tradition, Reimagined."`).
8. **Inside the World of EKAM** — 6-frame editorial mosaic with lightbox view and Instagram placeholder integration.
9. **Visit Us & Footer** — Rajarampuri, Kolhapur location section (`"An Experience Awaits You."`) with stylised neighbourhood map card, Google Maps directions link, WhatsApp concierge preview, and minimalist footer.

---

## Tech Stack

- **React 19** + **Vite 6**
- **Lucide React** icons
- Modular component CSS with custom CSS design tokens (`src/styles/tokens.css`)

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

---

## GitHub Pages Deployment

This repository includes an automated GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and a pre-built `gh-pages` branch, with Vite configured to serve assets cleanly under `/Project-EKAM/`.

In **Repository Settings → Pages → Build and deployment**:
- Set **Source** to **GitHub Actions** (recommended — automatically rebuilds and deploys on every push to `main`), **or**
- Set **Source** to **Deploy from a branch** → select **`gh-pages`** (`/(root)`).

---

## Concept Proposal Note

All editorial campaign visuals and store contact placeholders (exact street address, store timings, official WhatsApp number, and official Instagram handle) are marked as replaceable placeholders ready to be swapped with EKAM's verified photography and store details in [`src/data/boutiqueData.js`](src/data/boutiqueData.js) and `public/images/`.
