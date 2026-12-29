# LEGA Product Manager API (WordPress / WooCommerce)

This plugin adds a private REST API directly to the existing WooCommerce WordPress site. It runs as PHP inside WordPress and does not need a separate Node.js server.

## Install on the existing store

1. Download or package the folder `lega-product-manager-api` as a ZIP containing `lega-product-manager-api.php`.
2. In WordPress Admin for `shop.legafashion.com`, open Plugins → Add New Plugin → Upload Plugin.
3. Upload the ZIP, install it, then activate **LEGA Product Manager API**.
4. Generate a unique token on your computer with `openssl rand -hex 32`.
5. In Hostinger File Manager, edit the `wp-config.php` for `shop.legafashion.com`. Add this line above the “That's all, stop editing” line:
   ```php
   define('LEGA_PRODUCT_MANAGER_TOKEN', 'PASTE_YOUR_64_CHARACTER_RANDOM_TOKEN_HERE');
   ```
6. Never put this token in GitHub, a theme file, frontend JavaScript, or a public chat. Do not use the WooCommerce consumer key as this token.
7. Check the public health endpoint:
   `https://shop.legafashion.com/wp-json/lega-product-manager/v1/health`
   It should report `status: ok`, `woocommerce: true`, and `token_configured: true`.

## API endpoints

All endpoints except `/health` require:
`Authorization: Bearer YOUR_PRIVATE_TOKEN`

- `GET /wp-json/lega-product-manager/v1/categories` — list WooCommerce product categories.
- `GET /wp-json/lega-product-manager/v1/products?per_page=100&search=bag` — list/search only products with SKUs beginning `LEGA-`.
- `GET /wp-json/lega-product-manager/v1/products/{id}` — read one approved LEGA product.
- `POST /wp-json/lega-product-manager/v1/media` — upload a base64 JPEG, PNG or WebP image (maximum 4 MB) to WordPress Media Library.
- `POST /wp-json/lega-product-manager/v1/products` — create a product. Required: `name`, unique `sku` beginning `LEGA-`, `regular_price`, `category_id`. Optional: `description`, `short_description`, `stock_quantity`, `media_id`, `status`. New products default to draft and out of stock. Public display additionally requires the `LEGA Approved` tag, automatically applied only when the owner explicitly requests publishing.
- `PATCH /wp-json/lega-product-manager/v1/products/{id}` — update name, price, descriptions, stock, status, category or image. Existing SKU is immutable.
- `DELETE /wp-json/lega-product-manager/v1/products/{id}?confirm=true` — move a product to WordPress trash (reversible). Only works for a LEGA SKU and explicit confirmation.

## Example product creation

First call categories and select the correct category ID. If a new image is being used, upload it to `/media` and use the returned `media_id`.

```json
{
  "name": "LEGA Signature Shoulder Bag",
  "sku": "LEGA-BAG-0100",
  "regular_price": "2499.00",
  "category_id": 12,
  "stock_quantity": 10,
  "media_id": 456,
  "status": "draft"
}
```

## ChatGPT conversational product management (MCP)

The plugin now exposes a stateless MCP endpoint at:
`https://YOUR-WOOCOMMERCE-HOST/wp-json/lega-product-manager/v1/mcp`

Connect it only after installing and activating the plugin, configuring `LEGA_PRODUCT_MANAGER_TOKEN` in `wp-config.php`, and confirming the health endpoint. Use Bearer authentication with that token. The MCP tools support listing products/categories, reading one product, adding a product, updating a product, uploading a real product image to Media Library, and moving a product to reversible trash after explicit confirmation.

ChatGPT custom MCP connections are currently documented for Business and Enterprise/Edu workspaces, not personal ChatGPT Go accounts. This code therefore prepares the backend but does not make this current Go chat able to call it. Public app-directory distribution would require a separate app submission and OpenAI approval; availability to Go users is not guaranteed. Do not use the retired GPT Actions setup as a workaround.

## Security and limitations

- The token is stored in `wp-config.php`, not in the plugin source.
- Requests use constant-time token comparison.
- The API only lists, reads, updates and trashes products whose SKU starts with `LEGA-`. New products must use a unique `LEGA-` SKU. The storefront separately requires the `LEGA Approved` product tag, which the plugin adds only when the owner explicitly publishes through the product manager; draft products and products manually published outside this workflow remain hidden.
- Delete moves a product to trash; it does not permanently erase it.
- Images must be genuine JPEG, PNG or WebP files. The API validates the actual image contents and limits uploads to 4 MB.
- This API is a backend foundation and is not yet installed on the live WooCommerce site or connected to the owner's ChatGPT account. See the ChatGPT conversational product management section above for current plan limitations.
