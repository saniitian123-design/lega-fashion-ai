export type WooCommerceProduct = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  sku?: string;
  short_description?: string;
  description?: string;
  images?: Array<{ id?: number; src: string; alt?: string }>;
  prices?: {
    price?: string;
    currency_code?: string;
    currency_symbol?: string;
    currency_minor_unit?: number;
  };
  categories?: Array<{ id: number; name: string; slug: string }>;
  is_in_stock?: boolean;
};

// Always use the same-origin Node proxy. It calls WooCommerce server-to-server
// and avoids browser CORS restrictions between preview.legafashion.com and shop.legafashion.com.
export const storeApiBase = "/api/store";

const configuredCartUrl = import.meta.env.VITE_WOOCOMMERCE_CART_URL?.trim();
export const storeCartUrl = configuredCartUrl || "/cart/";

// Match the LEGA navigation labels to the category names already present in
// the user's WooCommerce store. This avoids creating duplicate categories.
const categoryAliases: Record<string, string[]> = {
  shoes: ["shoe", "sneaker"],
  bags: ["bag", "handbag"],
  dresses: ["dress"],
  "indian-wear": ["indian wear", "indian suit", "suit", "salwar", "ethnic"],
  bridal: ["bridal", "wedding"],
  "limited-edition": ["limited", "exclusive"],
};

export function isApprovedLegaProduct(product: WooCommerceProduct): boolean {
  // Only publish products explicitly identified with a LEGA SKU. This keeps
  // the nine legacy/demo WooCommerce records out of the public storefront.
  return Boolean(product.sku?.trim().toUpperCase().startsWith("LEGA-"));
}

export function matchesStoreCategory(
  product: WooCommerceProduct,
  requestedCategory?: string,
): boolean {
  if (!requestedCategory) return true;

  const requested = requestedCategory.trim().toLowerCase();
  const aliases = categoryAliases[requested];

  return (
    product.categories?.some((item) => {
      const slug = item.slug.trim().toLowerCase();
      const name = item.name.trim().toLowerCase();

      if (aliases) {
        return aliases.some((alias) => slug.includes(alias) || name.includes(alias));
      }

      return slug === requested || name === requested;
    }) ?? false
  );
}

export async function fetchStoreProducts(category?: string): Promise<WooCommerceProduct[]> {
  // The public storefront is gated by a private-to-the-business approval tag.
  // A product must be explicitly published through the LEGA Product Manager
  // before it can enter the public catalogue; a LEGA SKU alone is not enough.
  const tagsResponse = await fetch(`${storeApiBase}/products/tags?search=LEGA%20Approved&per_page=100`, {
    headers: { Accept: "application/json" },
  });

  if (!tagsResponse.ok) {
    throw new Error(`The LEGA catalogue approval status could not be checked (HTTP ${tagsResponse.status}).`);
  }

  const tagsData: unknown = await tagsResponse.json();
  if (!Array.isArray(tagsData)) {
    throw new Error("WooCommerce returned an unexpected product-tag response.");
  }

  const approvedTag = (tagsData as Array<{ id: number; slug: string }>).find(
    (tag) => tag.slug === "lega-approved",
  );

  // No approval tag means no customer-facing products. Never fall back to
  // displaying every published LEGA SKU.
  if (!approvedTag) return [];

  const params = new URLSearchParams({
    per_page: "100",
    tag: String(approvedTag.id),
  });

  const response = await fetch(`${storeApiBase}/products?${params.toString()}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `The LEGA product catalogue could not be loaded (HTTP ${response.status}). Check the WooCommerce Store API and confirm that WooCommerce is active.`,
    );
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("WooCommerce returned an unexpected product catalogue response.");
  }

  const products = (data as WooCommerceProduct[]).filter(isApprovedLegaProduct);
  return category ? products.filter((product) => matchesStoreCategory(product, category)) : products;
}

export function formatStorePrice(product: WooCommerceProduct): string {
  const rawPrice = product.prices?.price;
  if (rawPrice === undefined || rawPrice === null || rawPrice === "") {
    return "Price available on product page";
  }

  const minorUnit = product.prices?.currency_minor_unit ?? 2;
  const currency = product.prices?.currency_code || "INR";
  const amount = Number(rawPrice) / 10 ** minorUnit;

  if (!Number.isFinite(amount)) return "Price available on product page";

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: minorUnit,
    }).format(amount);
  } catch {
    return `${product.prices?.currency_symbol || ""}${amount.toFixed(minorUnit)}`.trim();
  }
}

export function productImage(product: WooCommerceProduct, fallback: string): string {
  return product.images?.[0]?.src || fallback;
}

export function productCategory(product: WooCommerceProduct): string {
  return product.categories?.[0]?.name || "LEGA Collection";
}
