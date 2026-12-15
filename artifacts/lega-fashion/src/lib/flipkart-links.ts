/**
 * Add only verified public customer-facing Flipkart URLs here.
 * Keys must match the exact WooCommerce product SKU.
 *
 * Example:
 * export const flipkartLinksBySku = {
 *   "LEGA-HB-0005": "https://www.flipkart.com/actual-public-product-url",
 * } satisfies Record<string, string>;
 *
 * Never use Seller Hub dashboard URLs. A Flipkart button is hidden unless a
 * valid public URL is present for that product's SKU.
 */
export const flipkartLinksBySku: Record<string, string> = {};

export function getFlipkartProductUrl(sku?: string): string | undefined {
  if (!sku) return undefined;
  const url = flipkartLinksBySku[sku.trim()];
  if (!url) return undefined;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && (parsed.hostname === "flipkart.com" || parsed.hostname.endsWith(".flipkart.com"))
      ? parsed.toString()
      : undefined;
  } catch {
    return undefined;
  }
}
