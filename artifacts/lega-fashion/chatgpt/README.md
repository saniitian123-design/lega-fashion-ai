# ChatGPT product management for LEGA Fashion

This project includes a private API for a dedicated ChatGPT GPT Action. It allows the owner to add, list, update and move LEGA catalogue products to the WooCommerce trash by writing natural-language instructions in ChatGPT.

## Important distinction

The current ordinary ChatGPT conversation cannot call an arbitrary private WooCommerce endpoint automatically. To make natural-language product changes from ChatGPT, create a private custom GPT and attach the OpenAPI Action in `LEGA_PRODUCT_MANAGER_OPENAPI.yaml`. This is a one-time ChatGPT configuration. The custom GPT then uses this project's API to make real WooCommerce changes.

## Hostinger environment variables

Set these in the Node.js application's runtime environment. Do not place them in frontend files, GitHub commits or chat messages.

- `WC_REST_API_BASE_URL=https://shop.legafashion.com/wp-json/wc/v3`
- `WC_CONSUMER_KEY=...` — WooCommerce REST API key with Products Read/Write access.
- `WC_CONSUMER_SECRET=...`
- `LEGA_ADMIN_TOKEN=...` — existing private website product-manager token.
- `LEGA_CHATGPT_ACTION_TOKEN=...` — a separate long random token used only by the ChatGPT Action.

Use a unique random token for `LEGA_CHATGPT_ACTION_TOKEN`. Keep it private. Do not reuse the WooCommerce consumer key or secret as the Action token.

## ChatGPT one-time setup

1. In ChatGPT, open Explore GPTs → Create (or the GPT editor).
2. Name it **LEGA Product Manager** and set visibility to **Only me**.
3. Paste the contents of `LEGA_PRODUCT_MANAGER_INSTRUCTIONS.md` into Instructions.
4. Add an Action and import `LEGA_PRODUCT_MANAGER_OPENAPI.yaml`.
5. Set Authentication to **API Key**, choose **Bearer**, and enter the value of `LEGA_CHATGPT_ACTION_TOKEN`.
6. Set the Action server to the HTTPS host where this Node backend is actually deployed. The included spec uses `https://preview.legafashion.com`; change it if the backend runs on another hostname.
7. Save and test the GPT. First test listLegaCategories and listLegaProducts, then create a draft test item using a LEGA-prefixed SKU. Delete the test only after confirming its exact SKU.

## Available natural-language operations

- List/search published or draft LEGA products.
- Read category names and IDs.
- Add a product with name, SKU, INR price, category, description, images and stock quantity.
- Update product name, price, description, stock quantity, status or images.
- Move a product to WooCommerce trash after explicit confirmation.

## Safety rules built into the API

- All ChatGPT Action calls require Bearer authentication using `LEGA_CHATGPT_ACTION_TOKEN`.
- The Action can only list, update or trash products with an existing SKU beginning `LEGA-`.
- New products must have a SKU beginning `LEGA-`.
- New products default to Draft and Out of stock.
- A delete request must include `confirm=true` and moves the item to trash (not permanent deletion).
- WooCommerce consumer credentials stay on the Node server.

## Deployment note

The static storefront build is not enough to run these Actions. The Node server in `server.mjs` must be deployed as a running HTTPS Node.js application on the Action server hostname, with the environment variables above. Verify `/health` returns `chatgptActions: true` after the token and WooCommerce credentials are configured, then test the API before connecting the GPT.
