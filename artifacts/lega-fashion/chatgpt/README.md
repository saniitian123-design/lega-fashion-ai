# LEGA product management from ChatGPT — current integration status

## Do not use the old GPT Actions setup

The OpenAPI file `LEGA_PRODUCT_MANAGER_OPENAPI.yaml` was an earlier GPT Actions design. OpenAI's current Help Center says custom GPTs retired on December 11, 2026, and custom GPT Actions do not migrate automatically. Do not spend time creating a new custom GPT Action for this project.

Current OpenAI documentation:
- Custom GPT retirement and migration: https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq
- Custom MCP server connections: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- Add custom MCP server: https://developers.openai.com/api/docs/guides/custom-mcp-server

## Important account limitation

The owner currently uses ChatGPT Go. OpenAI's current documentation lists custom MCP server connections for ChatGPT Business and Enterprise/Edu workspaces, not personal Go accounts. Therefore a private custom MCP connection cannot currently be activated directly in this Go account through the documented self-service flow. Do not promise that installing the WordPress API plugin alone makes this ChatGPT conversation able to change products.

A public app-directory route may be possible after a complete MCP app, OAuth authentication, privacy policy, security review and OpenAI approval. Approval and availability to Go accounts are not guaranteed. The private API in this repository is the WooCommerce backend foundation; it is not yet a connected ChatGPT app.

## Current low-cost backend route

Use the PHP plugin at:
`wordpress/lega-product-manager-api/lega-product-manager-api.php`

It runs inside the existing WordPress/WooCommerce installation, so it does not require a separate Node.js runtime or a hosting-plan upgrade. Installation and security setup are documented in the plugin folder's README.

The private API supports:
- list/search and read LEGA products;
- list WooCommerce categories;
- create products using unique `LEGA-` SKUs (draft and out of stock by default);
- update price, name, description, category, stock, status and image;
- upload JPEG/PNG/WebP media (4 MB maximum) to the WordPress Media Library;
- move a LEGA product to WordPress trash after explicit confirmation.

The token must be stored in the store's `wp-config.php` as `LEGA_PRODUCT_MANAGER_TOKEN`. Never commit it to GitHub or paste it into a public chat. The WooCommerce REST consumer key/secret are not required by this PHP plugin and must not be exposed.

## ChatGPT usage once an eligible connection is available

The intended user experience is conversational:
- "Show all LEGA handbags and their prices."
- "Add this handbag for ₹2,499, stock 10."
- "Change SKU LEGA-BAG-001 to ₹2,799."
- "Replace the product photo with this image."
- "Remove LEGA-BAG-001." — ChatGPT must first show the exact product and ask the owner to confirm; the API moves it to trash, not permanent deletion.

For every write, read the exact SKU first, call the backend, then read it again to verify. Never invent SKU, price, category ID, stock or image URL. Do not delete a product based only on a similar name.

## Product image handling

The WordPress API includes a media upload endpoint that accepts base64 JPEG, PNG or WebP bytes. A future ChatGPT MCP app must explicitly implement a secure image-upload tool and must verify that the uploaded file is a real image before attaching the returned media ID to a product. ChatGPT's ordinary conversation attachment is not automatically a public WordPress image URL; do not claim it has been uploaded until the media API returns success.

## Production status

- PHP WooCommerce API source is committed on `launch/lega-woocommerce-catalog`.
- The PHP plugin has not yet been installed on `shop.legafashion.com`.
- No private token has been created or stored.
- No ChatGPT MCP app is connected.
- The production customer domain remains untouched.


## Current MCP backend source

The current backend implementation is the WordPress plugin at:
`wordpress/lega-product-manager-api/lega-product-manager-api.php`

It exposes the authenticated MCP endpoint:
`https://YOUR-WOOCOMMERCE-HOST/wp-json/lega-product-manager/v1/mcp`

After the plugin is installed and its token is stored in `wp-config.php`, the MCP endpoint exposes tools to list/search products, list categories, read one product, add a product, update a product, upload a real product photo to WordPress Media Library, and move a product to reversible trash after exact confirmation.

This MCP endpoint is a new implementation in the repository; it has not yet been installed or live-tested on the owner's WooCommerce site. Do not claim ChatGPT can use it until the plugin is installed, health-checked, and the ChatGPT app connection is actually available.

Current OpenAI Help Center availability: custom MCP server connections are documented for ChatGPT Business and Enterprise/Edu workspaces. The owner's current personal ChatGPT Go plan is not listed as eligible. A public app-directory submission is a separate process and does not guarantee approval or Go availability. Do not ask the owner to upgrade as a prerequisite; keep the lower-cost WordPress backend route ready and explain the limitation honestly.
