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

const configuredStoreApi = import.meta.env.VITE_WOOCOMMERCE_STORE_API_URL?.trim();
export const storeApiBase = (configuredStoreApi || "/wp-json/wc/store/v1").replace(/\/+$/, "");

const configuredCartUrl = import.meta.env.VITE_WOOCOMMERCE_CART_URL?.trim();
export const storeCartUrl = configuredCartUrl || "/cart/";

export async function fetchStoreProducts(category?: string): Promise<WooCommerceProduct[]> {
  const params = new URLSearchParams({ per_page: "100" });
  if (category) params.set("category", category);

  const response = await fetch(`${storeApiBase}/products?${params.toString()}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `The LEGA product catalogue could not be loaded (HTTP ${response.status}). Check the WooCommerce Store API URL and that WooCommerce is active.`,
    );
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("WooCommerce returned an unexpected product catalogue response.");
  }

  return data as WooCommerceProduct[];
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
