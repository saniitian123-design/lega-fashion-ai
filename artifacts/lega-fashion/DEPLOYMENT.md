# LEGA Fashion — Hostinger launch notes

## Source of truth

Repository: `saniitian123-design/lega-fashion-ai`

Frontend package: `artifacts/lega-fashion`

Current launch branch: `launch/lega-woocommerce-catalog`

## Store backend

The React storefront reads public catalogue data from the WooCommerce Store API.

Default endpoint (when WordPress is installed on the same origin):

`/wp-json/wc/store/v1`

If WordPress is installed on a separate subdomain or directory, set this Vite build-time variable to the complete Store API base URL:

`VITE_WOOCOMMERCE_STORE_API_URL=https://YOUR-WORDPRESS-HOST/wp-json/wc/store/v1`

Do not put WooCommerce REST API consumer secrets or WordPress passwords in this variable or in frontend code. The Store API is intended for public customer-facing product, cart and checkout interactions.

## Product records

Create real products in WooCommerce with:
- Correct product name and description
- SKU
- Product images
- Category slug: `bags`, `shoes`, or `dresses` (or adjust category query slugs to match the live store)
- INR store currency and correct selling price
- Correct stock status
- Published visibility

The storefront does not include fabricated product listings or prices. If WooCommerce has no published products or the endpoint is unavailable, the UI displays an empty or configuration state.

## Flipkart links

Add a verified public customer-facing Flipkart product URL in:

`src/lib/flipkart-links.ts`

Map the URL to the exact WooCommerce SKU. Never use Seller Hub dashboard URLs. A Flipkart button only appears when a valid HTTPS Flipkart public product URL is configured for that SKU.

Amazon purchase links are deliberately not enabled until a real Amazon listing is active.

## Build

This repository is a pnpm monorepo. From the repository root:

```bash
corepack enable
pnpm install --frozen-lockfile
PORT=4173 BASE_PATH=/ VITE_WOOCOMMERCE_STORE_API_URL=/wp-json/wc/store/v1 pnpm --filter @workspace/lega-fashion run build
```

Build output:

`artifacts/lega-fashion/dist/public`

The frontend must be deployed to the confirmed LEGA document root or app directory. Do not overwrite the existing live document root until the target path and current backup have been checked.

## Before production

1. Confirm the live WordPress URL and Store API endpoint.
2. Confirm WooCommerce is active and store currency is INR.
3. Confirm product categories and real SKUs.
4. Add real Flipkart customer listing URLs.
5. Test product browsing, cart, checkout, payment gateway, shipping, stock reduction, order emails and refunds on a staging copy first.
6. Configure SPA route fallback without breaking WordPress rewrites or email/DNS records.
7. Deploy after a current backup and verify the live domain.
