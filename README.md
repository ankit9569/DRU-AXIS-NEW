# DRUAXIS website

A responsive React + TypeScript site for DRUAXIS, built with Vite, Tailwind CSS, and shadcn/ui primitives (Radix Accordion, variant-based Button, and shared Card components).

## Sitemap

- `/` — Home
- `/about` — About Us
- `/services` — Analytics, BI, engineering, intelligence, reporting, predictive analytics, and consulting capabilities
- `/industries` — Target industries (not claimed client experience)
- `/case-studies` — Clearly labeled illustrative scenarios
- `/insights` — Editorial content
- `/contact` — Validated contact form
- `/privacy` — Privacy notice draft
- `/terms` — Terms draft

## Design system and components

- **Color:** blue `#0B7BE8` is the lead brand/action color, supported by navy `#0A1F44`, yellow `#FFB81C` highlights, white, and pale neutral surfaces. The homepage pairs a blue-and-yellow hero CTA treatment with a blue Data → Insights → Decisions → Impact brand ribbon.
- **Type:** Playfair Display for selected editorial headlines; DM Sans for interface and body text.
- **Layout:** generous whitespace, responsive grids, restrained shadows, accessible focus states, and reduced-motion support.
- **Reusable structure:** `src/components/ui.tsx` provides Tailwind-backed Button, Eyebrow, SectionTitle, and Card primitives; `src/components/ui/accordion.tsx` wraps the Radix accordion using the shadcn/ui pattern; `layout.tsx` provides shared navigation and footer; `sections.tsx` provides reusable page sections and dashboard visuals.
- **Logo:** the supplied `dru_logo.jpeg` is used in the shared header and footer through `src/components/layout.tsx`. The image is proportionally displayed, with only the surrounding screenshot whitespace cropped in the viewport.

## Run locally

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`. The included `vercel.json` configures the Vite build and SPA history fallback for Vercel. For another static host, configure it to serve `index.html` for unknown routes.

## Deploy to Vercel

Import the project into Vercel with the included configuration, or deploy with the Vercel CLI:

```bash
npx vercel
```

The production build command is `npm run build`; the output directory is `dist`. Direct navigation to each page is routed back to the SPA entry point.

## Contact form behavior

The contact form validates name, email, message length, and consent in the browser, then prepares a `mailto:` draft addressed to `hello@druaxis.com`. The site does not store or transmit form submissions. For server-side delivery, replace this behavior with a protected API or form provider before launch; keep provider credentials server-side and never put secrets in `VITE_*` variables.

## Production checklist

- Confirm `hello@druaxis.com` is monitored and configure an actual form backend if required.
- Review the privacy notice and terms with qualified counsel for the applicable jurisdiction and real business practices.
- Configure SPA rewrite rules on the chosen host and add the final canonical URL, social metadata, and analytics only after review.
- All dashboard values and case-study scenarios are illustrative demo content, not actual company or client results.
