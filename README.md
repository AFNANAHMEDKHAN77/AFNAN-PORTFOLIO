# AFNAN — Developer Portfolio

Personal portfolio of **Mohammad Afnan Ahmed Khan**, CSE (AI & ML) undergraduate at **SR University, India** (`Class of 2029`).

## Tech Stack

- **React 19** + **Vite 8** (JavaScript)
- **Three.js**, **React Three Fiber**, and **Drei** (lazy-loaded interactive 3D hero scene)
- **GSAP** + **ScrollTrigger** (entrance and scroll-triggered animations with `prefers-reduced-motion` support)
- **Lucide React** + custom inline SVG tech marks
- **Oxlint** for fast linting

## Sections

- **Home (Hero)** — Full-screen editorial introduction, portrait frame, CTAs, social links, and a lazy-loaded interactive 3D kinetic sculpture.
- **About** — Personal background, prominent portrait card, education card (`SR University`, `CGPA 9.093`), and current focus areas.
- **Skills** — Organized 5-category bento grid covering 12 tools & technologies with unified monochrome icons (no fabricated proficiency bars).
- **Projects** — 4 featured and 4 additional projects with accessible case-study modals (`Escape` close, Tab focus trap, focus return) and explicit disclosures for prototypes and simulations.
- **Contact** — Direct `mailto:` link, clipboard copy button, GitHub & LinkedIn links, validated contact form with pre-filled email handoff, and footer with back-to-top control.

## Project Structure

```text
public/
  favicon.svg        # Custom A. brand monogram
  models/            # Future 3D models
  textures/          # Future HDRIs / textures
src/
  assets/            # Profile portrait & project screenshots
  canvas/            # R3F 3D scene, kinetic core, error boundary
  components/
    common/          # Reusable cards, icons, portrait, artwork, toast
    layout/          # Navbar & Footer
    sections/        # Hero, About, Skills, Projects, ProjectModal, Contact
  data/              # Profile, About, Skills, Projects, Contact content
  hooks/             # Reduced motion & scroll position hooks
  styles/            # Design tokens & global styles
  utils/             # Centralized GSAP + ScrollTrigger setup
```

## Scripts

```bash
npm run dev      # Start local development server
npm run lint     # Run Oxlint
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
```

## Customization Notes

- **Resume:** Add your PDF to `public/resume.pdf` and wire a download button in `Hero` or `Navbar`.
- **Social / Email:** Update `src/data/profile.js` and `src/data/contact.js`.
- **Projects:** Update `src/data/projects.js` and images in `src/assets/projects/`.
- **Social Preview Image:** Once deployed, add `<meta property="og:image" content="https://<your-domain>/og-preview.png" />` in `index.html`.
