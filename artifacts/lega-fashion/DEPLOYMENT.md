# LEGA Fashion — production deployment guide

## Source of truth

GitHub repository: `saniitian123-design/lega-fashion-ai`

Application: `artifacts/lega-fashion`

Launch branch: `launch/lega-woocommerce-catalog`

Keep the existing `main` branch and currently-live domain untouched until the launch candidate passes testing.

## Existing WordPress / WooCommerce

The WordPress admin shown by the owner currently uses a temporary Hostinger domain:

`peaceful-papayawhip-ferret-22.hostingersite.com`

WooCommerce is installed and active, and the store currency is confirmed as INR (₹). The currently visible product export contained nine generic older products, not the planned LEGA catalogue. Keep that export as a backup; do not delete those records until the real LEGA product catalogue is ready.

## Recommended production domains

- Customer-facing React storefront: `https://legafashion.com`
- WooCommerce store: `https://shop.legafashion.com`
- Public WooCommerce Store API: `https://shop.legafashion.com/wp-json/wc/store/v1`
- WooCommerce cart: `https://shop.legafashion.com/cart/`

The shop subdomain is the target architecture; it has not yet been configured. Do not point the root `legafashion.com` domain at the temporary WordPress website, because the current live React website must be preserved.

Recommended safe Hostinger process:
1. Keep the existing WordPress installation on its temporary domain while taking a full files + database backup.
2. Add `shop.legafashion.com` as a destination website/subdomain in the same Business hosting plan.
3. Use Hostinger's WordPress Copy Website function to copy the temporary WordPress installation to the new shop subdomain. Do not overwrite the live root website.
4. Verify the copied WordPress admin, products, media, WooCommerce settings and Store API on the new subdomain.
5. Only after it passes, use the shop domain as the production backend.

If Hostinger's Copy Website is unavailable for the selected site, stop and inspect the domain assignment before using Change domain. Do not change `legafashion.com` itself.

## Storefront configuration

The frontend reads product data from the WooCommerce Store API. Build-time settings:

`VITE_WOOCOMMERCE_STORE_API_URL=https://shop.legafashion.com/wp-json/wc/store/v1`

`VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/`

These settings contain public URLs only. Never put WordPress passwords, WooCommerce REST API consumer secrets, payment secrets or private API keys in Vite variables or browser code.

The Store API products endpoint returns only published products. Category filtering uses the category slug or ID. The initial catalogue request is capped at 100 products; if LEGA exceeds 100 products, add pagination.

## Product data requirements

Create real WooCommerce products with:
- Accurate product name and description
- Unique SKU
- Original LEGA product image(s)
- Category slug matching the store category (recommended: `bags`, `shoes`, `dresses`, `bridal`, `limited-edition`)
- Correct INR regular/sale price
- Correct stock status and quantity
- Published status only when approved for sale

No placeholder products, invented prices, assumed stock levels or fabricated ratings should be displayed.

## Flipkart and Amazon

Add only verified public customer-facing Flipkart URLs in:

`src/lib/flipkart-links.ts`

Map each URL to the exact WooCommerce SKU. Never use a Seller Hub dashboard URL. The Flipkart button is hidden unless a valid public Flipkart URL exists for the product SKU.

Amazon links remain disabled until an actual active public listing exists.

## Build

From the repository root:

```bash
corepack enable
corepack prepare pnpm@10.30.1 --activate
pnpm install --frozen-lockfile
PORT=4173 BASE_PATH=/ VITE_WOOCOMMERCE_STORE_API_URL=https://shop.legafashion.com/wp-json/wc/store/v1 VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/ pnpm --filter @workspace/lega-fashion run typecheck
PORT=4173 BASE_PATH=/ VITE_WOOCOMMERCE_STORE_API_URL=https://shop.legafashion.com/wp-json/wc/store/v1 VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/ pnpm --filter @workspace/lega-fashion run build
```

Build output:

`artifacts/lega-fashion/dist/public`

A GitHub Actions workflow is included to run the type-check and build and produce a Hostinger-ready artifact.

## Production checklist

1. Configure and verify `shop.legafashion.com` without touching the root domain.
2. Open the Store API products endpoint in a browser and confirm JSON is returned.
3. Check browser CORS access from `legafashion.com` to the shop subdomain.
4. Confirm category slugs and all LEGA SKUs.
5. Add the actual Flipkart public listing URLs.
6. Verify all product images, prices, stock and product links.
7. Test WooCommerce cart, checkout, taxes, shipping, payment success/failure, order emails, cancellations and refunds.
8. Confirm WordPress admin access, SSL and customer email delivery.
9. Back up the current live root domain before replacing any public files.
10. Deploy to a preview domain first, test desktop/mobile, and only then promote to `legafashion.com`.

Do not merge the launch pull request or remove the current live site until the production build and end-to-end order test pass.
