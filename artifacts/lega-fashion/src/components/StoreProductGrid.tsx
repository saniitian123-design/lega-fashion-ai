import { ProductCard } from "@/components/ProductCard";
import { useStoreProducts } from "@/hooks/useStoreProducts";
import {
  formatStorePrice,
  productCategory,
  productImage,
  type WooCommerceProduct,
} from "@/lib/woocommerce";
import { getFlipkartProductUrl } from "@/lib/flipkart-links";

type StoreProductGridProps = {
  title: string;
  description: string;
  category?: string;
};

function StoreProduct({ product }: { product: WooCommerceProduct }) {
  const fallback =
    product.categories?.some((item) => item.slug.includes("bag"))
      ? "/images/bags-featured.png"
      : product.categories?.some((item) => item.slug.includes("shoe"))
        ? "/images/shoes-featured.png"
        : "/images/dress-featured.png";

  return (
    <ProductCard
      id={String(product.id)}
      name={product.name}
      image={productImage(product, fallback)}
      price={formatStorePrice(product)}
      tier="MID LUXURY"
      category={productCategory(product)}
      permalink={product.permalink}
      flipkartUrl={getFlipkartProductUrl(product.sku)}
      isInStock={product.is_in_stock !== false}
      sku={product.sku}
    />
  );
}

export function StoreProductGrid({ title, description, category }: StoreProductGridProps) {
  const { data, isLoading, isError, error } = useStoreProducts(category);

  return (
    <section className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-7xl text-foreground mb-4">{title}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">{description}</p>
        </div>

        {isLoading && (
          <p className="py-20 text-center text-muted-foreground" role="status">
            Loading the LEGA collection…
          </p>
        )}

        {isError && (
          <div className="mx-auto max-w-2xl border border-primary/20 bg-card p-8 text-center">
            <h2 className="font-serif text-2xl text-foreground mb-3">Our collection is being prepared</h2>
            <p className="text-sm text-muted-foreground">
              The live WooCommerce catalogue is not responding yet. Please check that WooCommerce is
              active and that VITE_WOOCOMMERCE_STORE_API_URL points to its Store API endpoint.
            </p>
            {error instanceof Error && (
              <p className="mt-3 text-xs text-muted-foreground">{error.message}</p>
            )}
          </div>
        )}

        {!isLoading && !isError && data?.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            No published products are available in this collection yet.
          </p>
        )}

        {!!data?.length && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {data.map((product) => (
              <StoreProduct key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
