/**
 * Add only verified public customer-facing Flipkart URLs here.
 * Keys must match the exact WooCommerce product SKU.
 *
 * Do not use Seller Hub dashboard URLs or guess a product URL from an FSN.
 * When no verified direct listing URL is mapped, the storefront falls back
 * to a Flipkart search for that exact product name.
 */
export const flipkartLinksBySku: Record<string, string> = {};

export function getFlipkartProductUrl(sku?: string, productName?: string): string | undefined {
  if (sku) {
    const directUrl = flipkartLinksBySku[sku.trim()];
    if (directUrl) {
      try {
        const parsed = new URL(directUrl);
        if (
          parsed.protocol === "https:" &&
          (parsed.hostname === "flipkart.com" || parsed.hostname.endsWith(".flipkart.com"))
        ) {
          return parsed.toString();
        }
      } catch {
        // Ignore an invalid manually-entered listing URL and use search below.
      }
    }
  }

  const name = productName?.trim();
  if (!name) return undefined;

  return `https://www.flipkart.com/search?q=${encodeURIComponent(name)}`;
}

export function getFlipkartProductButtonLabel(sku?: string): string {
  return sku && flipkartLinksBySku[sku.trim()] ? "Buy on Flipkart" : "Find on Flipkart";
}
