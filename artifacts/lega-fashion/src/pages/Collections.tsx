import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { useStoreProducts } from "@/hooks/useStoreProducts";
import {
  formatStorePrice,
  productCategory,
  productImage,
  type WooCommerceProduct,
} from "@/lib/woocommerce";
import { getFlipkartProductUrl } from "@/lib/flipkart-links";

const filters = ["All", "Dresses", "Shoes", "Bags", "Bridal"];

function StoreProduct({ product }: { product: WooCommerceProduct }) {
  const firstCategory = product.categories?.[0]?.slug || "";
  const fallback = firstCategory.includes("bag")
    ? "/images/bags-featured.png"
    : firstCategory.includes("shoe")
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

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState("All");
  const { data, isLoading, isError, error } = useStoreProducts();

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    if (activeFilter === "All") return data;

    const selected = activeFilter.toLowerCase();
    return data.filter((product) =>
      product.categories?.some(
        (category) =>
          category.slug.toLowerCase().includes(selected) ||
          category.name.toLowerCase().includes(selected),
      ),
    );
  }, [activeFilter, data]);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-6"
          >
            Luxury Collections
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the LEGA collection. Product availability and prices are loaded from our live store.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`px-6 py-2 text-xs tracking-widest uppercase transition-all duration-300 border ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {isLoading && (
          <p className="py-20 text-center text-muted-foreground" role="status">
            Loading the LEGA collections…
          </p>
        )}

        {isError && (
          <div className="mx-auto max-w-2xl border border-primary/20 bg-card p-8 text-center">
            <h2 className="font-serif text-2xl mb-3">Our collection is being prepared</h2>
            <p className="text-sm text-muted-foreground">
              The live WooCommerce catalogue is not responding. Check the Store API endpoint and
              confirm that WooCommerce is active.
            </p>
            {error instanceof Error && (
              <p className="mt-3 text-xs text-muted-foreground">{error.message}</p>
            )}
          </div>
        )}

        {!isLoading && !isError && filteredProducts.length === 0 && (
          <p className="py-20 text-center text-muted-foreground">
            No published products are available in this collection yet.
          </p>
        )}

        {!!filteredProducts.length && (
          <>
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
              <span className="text-sm text-muted-foreground">{filteredProducts.length} Products</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">
                {activeFilter === "All" ? "All collections" : activeFilter}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {filteredProducts.map((product) => (
                <StoreProduct key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
