# LEGA Fashion — Hostinger production deployment

## Source of truth

GitHub repository: `saniitian123-design/lega-fashion-ai`

Frontend package: `artifacts/lega-fashion`

Launch branch: `launch/lega-woocommerce-catalog`

Keep the existing `main` branch and current live `legafashion.com` website untouched until the preview passes all tests.

## Verified from the owner's screenshots

- Hostinger Business Web Hosting is active for `legafashion.com`.
- WordPress admin is accessible on the temporary Hostinger address `peaceful-papayawhip-ferret-22.hostingersite.com`.
- WooCommerce is active and INR (₹) is selected.
- The exported store had nine older generic products. Keep the CSV export; don't treat those demo/test records as approved LEGA inventory.

## Recommended domain layout

- Preview React storefront: `preview.legafashion.com`
- Customer-facing storefront after approval: `legafashion.com`
- WooCommerce store backend: `shop.legafashion.com`
- Public Store API: `https://shop.legafashion.com/wp-json/wc/store/v1`
- WooCommerce cart: `https://shop.legafashion.com/cart/`

The `preview` and `shop` subdomains are proposed targets and have not yet been configured. Do not repoint the root domain or alter its current document root during the preview stage.

## WordPress store: safe copy plan

1. Keep the current temporary WordPress site intact.
2. Take a full Hostinger backup (files and database) before copying or changing its domain.
3. Add `shop.legafashion.com` as a separate website/subdomain in the Business hosting plan.
4. Use Hostinger's WordPress Copy Website feature to copy the temporary WordPress installation to the new shop website. The destination should be empty or disposable; the source temporary site must remain untouched.
5. Verify the copied WordPress admin, products, media, WooCommerce configuration and SSL.
6. Confirm the public endpoint returns JSON:
   `https://shop.legafashion.com/wp-json/wc/store/v1/products?per_page=1`
7. Confirm the React preview at `preview.legafashion.com` can fetch this public endpoint. If the browser reports CORS errors, stop and configure the approved cross-origin access before launch; do not expose WooCommerce REST API consumer secrets in frontend code.

If Copy Website is not available, do not click Change domain yet. Inspect the Hostinger site's domain assignment and backup first.

## React storefront: deploy as a Hostinger Node.js Web App

The frontend is a Vite-built React app. A small Node.js static server is included at `artifacts/lega-fashion/server.mjs`; it serves the built frontend and supports client-side routes.

Recommended preview deployment:
1. In Hostinger, add a separate Web App/Node.js website at `preview.legafashion.com`.
2. Connect GitHub and choose repository `saniitian123-design/lega-fashion-ai`.
3. Choose branch `launch/lega-woocommerce-catalog` and repository root `./`.
4. Select Node.js 24.
5. Install command:
   `corepack enable && corepack prepare pnpm@10.30.1 --activate && pnpm install --filter @workspace/lega-fashion... --frozen-lockfile`
6. Build command:
   `pnpm run build:lega`
7. Start command:
   `pnpm run start:lega`
8. Configure build-time environment variables:
   - `BASE_PATH=/`
   - `PORT=3000` (use Hostinger's configured build port if it provides one)
   - `VITE_WOOCOMMERCE_STORE_API_URL=https://shop.legafashion.com/wp-json/wc/store/v1`
   - `VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/`
9. Deploy and test the preview domain before changing the main domain.

Do not set any WordPress passwords, WooCommerce REST API consumer secrets, or payment credentials as Vite variables. Vite variables are included in the browser build.

## Build locally

From the repository root:

```bash
corepack enable
corepack prepare pnpm@10.30.1 --activate
pnpm install --filter @workspace/lega-fashion... --frozen-lockfile
PORT=3000 BASE_PATH=/ VITE_WOOCOMMERCE_STORE_API_URL=https://shop.legafashion.com/wp-json/wc/store/v1 VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/ pnpm run build:lega
pnpm run start:lega
```

Build output: `artifacts/lega-fashion/dist/public`

A GitHub Actions workflow is also included to type-check, build and package static files. A successful workflow run still needs to be observed.

## Real product and marketplace data

Create/publish genuine WooCommerce products with:
- Correct name, description and original product photography
- Unique SKU
- Correct category slug: `bags`, `shoes`, `dresses`, `bridal`, or `limited-edition`
- Accurate INR price
- Correct stock status/quantity
- Published status only when cleared for sale

An import header template is available at `woocommerce-import-template.csv`.

Add only verified public customer-facing Flipkart URLs in `src/lib/flipkart-links.ts`, mapped to the exact WooCommerce SKU. Never use Seller Hub dashboard URLs. Amazon buttons remain disabled until public Amazon product listings exist.

## Launch checklist

1. Full backup of current WordPress source and current live frontend.
2. Create and verify `shop.legafashion.com`.
3. Create and verify `preview.legafashion.com`.
4. Confirm Store API JSON and browser CORS.
5. Add actual LEGA products, images, prices, SKUs and stock.
6. Add verified Flipkart links.
7. Test product listing, product page, cart, checkout, taxes, shipping, payment success/failure, order emails, cancellations and refunds.
8. Test mobile, desktop, SSL, SEO and all client-side routes.
9. Only after successful tests and backup, promote the preview storefront to `legafashion.com`.

No deployment to the main domain should occur until the customer order journey has been tested end-to-end.
