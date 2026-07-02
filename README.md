# VisionForge AI — Marketing Home Page

A production-quality Next.js 15 / React 19 / TypeScript / Tailwind implementation of the VisionForge AI home page: hero, live "detection viewport" signature visual, solutions grid, pipeline explainer, technology spec sheet, testimonials, and CTA.

## Design direction

- **Signature element:** the "detection viewport" — an animated feed with bounding boxes, confidence scores, and a scanline, echoing what the product itself actually outputs. Bounding-box corner brackets (`.bbox` in `globals.css`) are reused as a UI framing device instead of generic rounded cards.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (data/telemetry readouts).
- **Palette:** dark-first, built from the brief's tokens — `#0B1220` / `#111827` base, `#3B82F6` accent, `#06B6D4` highlight, `#10B981` success.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx       # fonts, metadata
  page.tsx         # assembles the home page sections
  globals.css       # design tokens, .bbox signature utility
components/
  Navbar.tsx
  Hero.tsx
  DetectionViewport.tsx   # signature animated visual
  TrustBar.tsx
  Solutions.tsx
  HowItWorks.tsx
  Technology.tsx
  Testimonials.tsx
  CTA.tsx
  Footer.tsx
lib/
  utils.ts          # cn() classname helper
```

## Scope note

This delivers the **home page only**, built to a real production standard rather than as a placeholder. It does not include the backend API, database, authentication, admin panel, or the other pages (About, Solutions detail, Projects, Blog, Careers, Contact, Admin) referenced in the full product brief — those are substantial separate builds and are best tackled page-by-page or service-by-service in follow-up passes.

## Next steps, in order of impact

1. About / Solutions / Contact pages (reuse the same design tokens and `.bbox` signature)
2. Contact form + email service (Nodemailer or a form API)
3. Blog (MDX-backed, no DB needed to start)
4. Backend API + MongoDB (auth, projects, careers, admin) as its own service
