# LEGA Fashion launch track

## Source of truth
- Repository: saniitian123-design/lega-fashion-ai
- Branch: feature/lega-launch
- Frontend package: artifacts/lega-fashion
- Current frontend: React + Vite + TypeScript
- Build output: artifacts/lega-fashion/dist/public

## Hosting confirmed by owner
- Domain: legafashion.com
- Plan: Hostinger Business Web Hosting
- Backup: Daily Backup
- Package expiry: 18 May 2027
- Auto-renewal: off

Hostinger's current help documentation lists React and Vite as supported frontend presets for managed Node.js web apps. Confirm the account's website slots and current deployment target inside hPanel before attaching the domain or replacing any live files.

## Safe build settings
- Package manager: pnpm
- Build command from repository root: pnpm install --frozen-lockfile && pnpm run build:lega
- Output directory: artifacts/lega-fashion/dist/public
- Vite defaults PORT to 5173 and BASE_PATH to / when those variables are not supplied.
- Do not deploy from a subdirectory unless the workspace dependencies are also made available.

## Existing functionality audit
The current UI has the luxury LEGA design and routes for home, collections, studio, virtual try-on, shoes, bags, dresses, bridal, limited editions, AI stylist, about, contact and membership.

The present product pages contain sample product names and USD prices. The current ProductCard Quick Add control is not wired to a real cart. Contact forms do not submit to a real service. AI Stylist responses are simulated. The API server currently exposes only a health route.

## Commerce launch decisions
1. Keep the existing React/Vite storefront and brand identity.
2. Connect a real product catalogue and stock source before publishing buy buttons.
3. Add per-SKU marketplace URL fields. Show Buy on Flipkart only when a verified customer-facing Flipkart URL exists. Show Amazon only after a listing is active.
4. Use the existing WordPress/WooCommerce installation as the direct-sales backend if it is already provisioned. Confirm its exact URL and whether WooCommerce is active before integrating its Store API.
5. Never include payment secrets or private API keys in Vite environment variables or client-side code.
6. Do not claim checkout, AI styling, virtual try-on, contact submission, stock sync or payment is live until it is implemented and tested end to end.

## Launch gates
- [ ] Confirm current WordPress URL and WooCommerce status.
- [ ] Confirm actual products, INR prices, images, SKUs, Delhi/Tufanganj stock and public Flipkart URLs.
- [ ] Replace demo catalogue data with verified store data.
- [ ] Implement cart and checkout against the chosen WooCommerce setup.
- [ ] Configure shipping, tax, payment gateway and transactional email.
- [ ] Run production build and typecheck.
- [ ] Test mobile, product detail, cart, checkout success/failure, order email and stock updates.
- [ ] Back up the live site and deploy to the confirmed target.
- [ ] Verify HTTPS, SEO metadata, robots and canonical URLs.
