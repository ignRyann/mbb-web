# Miah Brothers Boxing — website

A rebuild of miahbrothersboxing.com in React + TypeScript (Vite), with the copy and photos from the current site.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things live

- `src/content/` — all page copy, plans and prices, testimonials, contact details and links. Edit text here, not in the page components.
- `src/pages/` — Home, Gym, Online Academy, Store, 404.
- `src/components/` — header, footer, plan cards, gallery (with lightbox), quotes, contact form.
- `src/styles.css` — the design system. The gym pages are the **red corner** (`--red`, from the logo) and the academy is the **blue corner** (`--blue`); a `corner-red` / `corner-blue` wrapper on each page switches `--corner`.
- `public/images/` — every picture from the current site, renamed and compressed.

## Before going live

Some links still point at the current Wix site, because that's where checkout, the store and the legal pages run today. They're all in `src/content/site.ts` and `src/content/store.ts`, marked `LIVE SITE`:

- **Plan "Choose…" buttons** go to the gym / online academy pages on Wix, where the pricing-plan checkout lives. Swap in direct payment links (e.g. Stripe Payment Links) when you move.
- **Store categories** link to the Wix store category pages.
- **Privacy policy / Terms** link to the Wix pages. Their text says data is stored on Wix, so update it if hosting changes.
- **Contact form** has no backend; it opens the visitor's email app with the message filled in. Hook it to a form service (Formspree, Netlify Forms, etc.) once hosting is chosen.

The site uses client-side routing (`/gym`, `/onlineacademy`, `/store`, the same paths as today). On a static host, configure an SPA fallback so every path serves `index.html` (Netlify `_redirects`, Vercel rewrites, etc.).
