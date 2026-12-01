# EmBee Creativity website

Static site (Astro). No backend, no database.

## Add your images
Drop `1.jpg`, `2.jpg`, `3.jpg`… into the matching folder in `src/assets/images/`:
graphic-design, printing, branding, customized-products (Services page) and
business-cards, paper-bags, labels, polythene-bags, wedding-cards, frames,
customized-items, banners (Price List page). Then run `npm run build`.
Images are resized and compressed automatically.

## Change prices / contact details
Prices: `src/data/prices.ts`. Phone, socials, email: `src/data/site.ts`.

## Deploy on Cloudflare Pages
- Git: build command `npm run build`, output directory `dist`.
- Or upload the `dist` folder (Direct Upload).
After you have your domain, set it in `astro.config.mjs`, `src/data/site.ts` and `public/robots.txt`.
