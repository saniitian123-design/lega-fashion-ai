/**
 * Exact public Flipkart product URLs, mapped to the matching WooCommerce SKU.
 *
 * Add an entry only after checking that the URL opens the exact LEGA product
 * and variant on Flipkart. Never substitute a Seller Hub URL or a generic
 * marketplace search result: customers must land on the matching listing.
 */
export const flipkartLinksBySku: Record<string, string> = {};

export function getFlipkartProductUrl(sku?: string, _productName?: string): string | undefined {
  if (!sku) return undefined;
  const directUrl = flipkartLinksBySku[sku.trim()];
  if (!directUrl) return undefined;

  try {
    const parsed = new URL(directUrl);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "flipkart.com" || parsed.hostname.endsWith(".flipkart.com")) &&
      parsed.pathname.length > 1
    ) {
      return parsed.toString();
    }
  } catch {
    // An invalid or incomplete listing URL is deliberately not shown to shoppers.
  }

  return undefined;
}

export function getFlipkartProductButtonLabel(_sku?: string): string {
  return "Buy on Flipkart";
}
