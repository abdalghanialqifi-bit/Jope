# Biochen (Astro)

Computer science education platform (dark identity by default, light mode available). Astro only, no UI framework, no runtime dependencies besides `astro`.

## Run (Windows PowerShell)
```powershell
cd biochen-astro
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
npm run preview
```
Requires Node 18.20.8+ (20 or 22 recommended).

## Where things live
- `src/data/*` topics, courses, lessons, videos, plans, FAQ, site settings
- `src/content/articles`, `src/content/blog` Markdown content collections
- `src/components/{ui,global,edu,platform}` reusable components
- `src/styles/global.css` design tokens (light/dark) and shared styles
- `src/scripts/site.ts` theme, language, menu, forms, quiz, code workspace
- `docs/ADDING-CONTENT.md` how to add topics, courses, lessons, articles, videos, and use the code workspace
- `/design-system` internal component reference (noindex)

## Honest status
- Payment, accounts, certificates issuing: not implemented (UI only, checkout disabled).
- Code workspace: display/edit only; no code runs until you connect your own sandboxed runner.
- Language control: Google Website Translator (machine translation); needs internet in the browser.
- Forms: show a "not connected" notice until endpoints are set in `src/data/site.ts`.
- Privacy and Terms pages are drafts needing legal review.
- Set your real domain in `astro.config.mjs`, `src/data/site.ts` and `public/robots.txt`.

## Publishing (works on laptop, tablet and phone)
`npm run build` produces a static site in `dist/` that is responsive from phones to wide desktops. Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) or connect your Git repository and set the build command to `npm run build` and the output folder to `dist`. Before publishing set your real domain in `astro.config.mjs`, `src/data/site.ts` and `public/robots.txt`.

## Logo
`public/logo-icon.png` (face icon) and `public/logo-word.png` (BIOCHEN wordmark, swoosh over the B removed) are pure black on transparent, shown on the light glass navbar and footer. `public/logo.png` is the original colour artwork. `public/favicon.png` is the icon on white.

## Home page layout
Light page like the Vitrio template: glass navbar -> "Everything you need to learn" heading -> 4 info cards (About, Subscription Center, Contact, Advertise; each opens a Visit & Pickup style panel, content in `src/data/info.ts`) -> 15 white topic cards (`src/data/topics.ts`) -> two near-black tiles (Blog in violet, Advertising in amber, `PromoTiles.astro`) -> FAQ (`homeFaq` in `src/data/faq.ts`) -> glass footer. The default theme is light and the navbar has no theme toggle.
