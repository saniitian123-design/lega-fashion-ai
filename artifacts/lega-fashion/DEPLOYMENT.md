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
- The exported store had nine older generic products. Keep the CSV export; don't treat those demo/test records as approved LEGA inventory. The storefront now displays only published products with a `LEGA-` SKU and the separate `LEGA Approved` product tag. A product must be explicitly published through the LEGA Product Manager to receive this tag; merely publishing a draft in WordPress does not put it on the public website.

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
7. The React preview calls its own `/api/store/products` endpoint. The Node server fetches WooCommerce server-to-server, avoiding browser CORS restrictions.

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
8. Configure runtime/build environment variables:
   - `BASE_PATH=/`
   - `PORT` should use Hostinger's injected application port (the server defaults to 3000 for local testing)
   - `VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/`
   - No `VITE_WOOCOMMERCE_STORE_API_URL` is needed; catalogue requests use the same-origin `/api/store` proxy.
   - `LEGA_ADMIN_TOKEN`: a long private token used to unlock `/admin/catalog`.
   - `WC_CONSUMER_KEY` and `WC_CONSUMER_SECRET`: WooCommerce REST API credentials with Read/Write permission. Keep these server-side; never prefix them with `VITE_`.
   - Optional `WC_REST_API_BASE_URL=https://shop.legafashion.com/wp-json/wc/v3`.
9. Deploy and test the preview domain before changing the main domain.

The storefront uses a same-origin read-only product proxy at `/api/store`; no WooCommerce API secret is exposed to the browser. Do not put WordPress passwords, WooCommerce REST API consumer secrets, or payment credentials in Vite variables.

## Build locally

From the repository root:

```bash
corepack enable
corepack prepare pnpm@10.30.1 --activate
pnpm install --filter @workspace/lega-fashion... --frozen-lockfile
PORT=3000 BASE_PATH=/ VITE_WOOCOMMERCE_CART_URL=https://shop.legafashion.com/cart/ pnpm run build:lega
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

- Existing Seller Hub SKUs previously identified for the LEGA handbag catalogue: `LEGA-HB-0005` (yellow handbag), `LEGA-HB-69` (brown/black handbag), and `LEGA-HB-0007` (maroon/red handbag). Their exact public customer-facing Flipkart product URLs were not available in the prior checkout discussion or public search, so no Flipkart buttons are enabled for them yet. Do not guess URLs from SKU names.


## Launch checklist

1. Full backup of current WordPress source and current live frontend.
2. Create and verify `shop.legafashion.com`.
3. Create and verify `preview.legafashion.com`.
4. Confirm the same-origin `/api/store/products?per_page=1` proxy returns WooCommerce JSON.
5. Add actual LEGA products, images, prices, SKUs and stock.
6. Add verified Flipkart links.
7. Test product listing, product page, cart, checkout, taxes, shipping, payment success/failure, order emails, cancellations and refunds.
8. Test mobile, desktop, SSL, SEO and all client-side routes.
9. Only after successful tests and backup, promote the preview storefront to `legafashion.com`.

No deployment to the main domain should occur until the customer order journey has been tested end-to-end.


## Private catalogue manager

The private catalogue workspace is available at `/admin/catalog`. The user unlocks it with `LEGA_ADMIN_TOKEN`; the Node server uses the server-side WooCommerce credentials to list, create, update and delete products through the WooCommerce REST API.

Supported chat commands:

```text
ADD | bags | Product name | 1399 | SKU | https-image-url (optional) | publish (optional) | instock (optional)
UPDATE | SKU | PRICE | 1599
UPDATE | SKU | STOCK | instock
REMOVE | SKU | CONFIRM
```

New products default to Draft and Out of stock unless publishing and stock are explicitly requested. Before enabling the workspace, create a WooCommerce REST API key (Read/Write) for the store and add the three secrets as Hostinger runtime environment variables. Never paste the keys into this chat or the public frontend.

UPI is not assumed from an ordinary UPI ID. Configure a supported UPI payment gateway in WooCommerce → Settings → Payments, and test successful/failed orders, refunds and order-status updates before launch. A payment link alone does not reconcile WooCommerce orders.


## Customer checkout and payment setup

- The customer purchase button on LEGA collection cards opens the matching WooCommerce product permalink. The customer completes the order through the LEGA WooCommerce cart and checkout; a Flipkart purchase button is shown only for an exact verified public Flipkart listing URL mapped to that product's WooCommerce SKU.
- Do not map Seller Hub dashboard URLs, generic Flipkart search results, or a listing for a different size/colour variant. Add the exact public listing URL to `src/lib/flipkart-links.ts` only after matching the SKU and variant.
- Use the merchant UPI VPA supplied privately by the owner when configuring a supported WooCommerce UPI payment gateway/provider. Do not commit the VPA or gateway credentials to this public repository. Do not treat a static UPI QR or a payment screenshot as order confirmation; the gateway must return a verified payment result to WooCommerce.
- Keep Cash on Delivery as a separate WooCommerce payment method. The optional plugin at `wordpress/lega-cod-per-item-fee.php` adds ₹10 for each product unit in the cart only when COD is selected. Example: quantity 1 = ₹10; quantity 3 = ₹30. It does not add the fee for prepaid/UPI orders.
- Install the COD plugin only on the WooCommerce backend at `shop.legafashion.com`: copy the PHP file into `wp-content/plugins/lega-cod-per-item-fee/lega-cod-per-item-fee.php`, then activate **LEGA COD Per-Item Fee** in WordPress → Plugins. Test quantity changes, switching between COD and prepaid methods, cart refresh, checkout blocks/classic checkout, taxes and refunds before launch. Confirm the GST treatment of the fee with the accountant before activation.
- Current merchant payment provider is not yet configured/verified in this codebase. Do not show a “UPI active” claim until a successful live test order has been reconciled in WooCommerce.

## Fulfilment and catalogue operations

- Initial launch catalogue target: 100 genuine products across LEGA categories. The previous nine generic/test products are not approved inventory and must not be promoted as LEGA stock.
- Known dispatch locations: Delhi and Tufanganj, Cooch Behar, PIN 736160. Configure shipping zones, pickup/warehouse origin, serviceability, package weights and delivery rates in WooCommerce and Flipkart Seller Hub before enabling checkout for those destinations.
- The private product workspace at `/admin/catalog` can create draft products, update price/name/status/stock and remove products through server-side WooCommerce credentials. Keep the admin token and WooCommerce REST credentials in Hostinger runtime environment variables only.


## ChatGPT-native catalogue management (private GPT Action)

The Node backend now exposes a dedicated authenticated API under `/api/chatgpt` for a private custom GPT Action. The OpenAPI contract is in `LEGA_PRODUCT_MANAGER_OPENAPI.yaml`; setup steps and instructions are in `chatgpt/README.md` and `chatgpt/LEGA_PRODUCT_MANAGER_INSTRUCTIONS.md`.

Required additional Hostinger runtime variable:
- `LEGA_CHATGPT_ACTION_TOKEN`: a separate long random secret used as the Bearer API key by the private ChatGPT GPT Action.

The GPT Action server URL currently defaults to `https://preview.legafashion.com`. It must point to the actual HTTPS hostname running `server.mjs`, not merely a static Vite export. The Node server must be running with the WooCommerce REST API credentials and the separate ChatGPT Action token.

The ChatGPT Action can list LEGA products, list categories, add products, update products, and move products to WooCommerce trash. It can only manage products whose SKU begins `LEGA-`; new products default to Draft and Out of stock. Delete requires explicit confirmation and is reversible trash, not permanent deletion.

Important: ordinary ChatGPT conversations cannot call arbitrary private endpoints unless the private GPT Action is connected. The one-time custom GPT Action setup is required; after that, the owner can manage products by natural-language instructions inside that private GPT.


## ChatGPT product-management MCP endpoint

The WordPress plugin `wordpress/lega-product-manager-api/lega-product-manager-api.php` now exposes a stateless authenticated MCP endpoint at:

`https://YOUR-WOOCOMMERCE-HOST/wp-json/lega-product-manager/v1/mcp`

The endpoint provides natural-language tool actions for listing/searching LEGA products, listing categories, reading a product, adding a product, updating product details and stock, uploading a real image to WordPress Media Library, and moving a product to reversible trash after explicit confirmation.

Before connecting:
1. Install and activate the WordPress plugin on the actual WooCommerce site.
2. Add a unique 64-character `LEGA_PRODUCT_MANAGER_TOKEN` to that site's `wp-config.php`.
3. Confirm `/wp-json/lega-product-manager/v1/health` reports WooCommerce active and token configured.
4. Connect the MCP endpoint using Bearer authentication only on a ChatGPT plan/workspace that supports custom MCP connections.

This is backend code only at present. The plugin has not yet been installed on the live store, no token has been created, and no MCP client has been connected. The owner's current ChatGPT Go plan is not listed among the plans that OpenAI currently documents for custom MCP connections. Do not represent the current chat as already connected or promise availability through the public app directory.

All product writes must use the actual owner-supplied product name, SKU, price, category, stock and image. New products default to draft and out of stock. Product removal is reversible trash, never permanent deletion.
