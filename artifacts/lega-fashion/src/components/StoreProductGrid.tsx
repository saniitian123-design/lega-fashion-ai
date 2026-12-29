import { ProductCard } from "@/components/ProductCard";
import { useStoreProducts } from "@/hooks/useStoreProducts";
import {
  formatStorePrice,
  productCategory,
  productImage,
  type WooCommerceProduct,
} from "@/lib/woocommerce";
import { getFlipkartProductButtonLabel, getFlipkartProductUrl } from "@/lib/flipkart-links";

type StoreProductGridProps = {
  title: string;
  description: string;
  category?: string;
};

function collectionArtwork(category?: string): { src: string; alt: string } {
  switch ((category || "").toLowerCase()) {
    case "bags":
      return { src: "/images/bags-featured.png", alt: "LEGA featured handbag collection" };
    case "shoes":
      return { src: "/images/shoes-featured.png", alt: "LEGA featured footwear collection" };
    case "dresses":
      return { src: "/images/dress-featured.png", alt: "LEGA featured designer dresses" };
    case "indian-wear":
      return { src: "/images/bridal-hero.png", alt: "LEGA Indian wear and occasionwear collection" };
    case "bridal":
      return { src: "/images/bridal-hero.png", alt: "LEGA bridal collection editorial" };
    case "limited-edition":
      return { src: "/images/hero-bg.png", alt: "LEGA limited edition editorial" };
    default:
      return { src: "/images/hero-bg.png", alt: "LEGA fashion editorial" };
  }
}

function StoreProduct({ product }: { product: WooCommerceProduct }) {
  const fallback =
    product.categories?.some((item) => item.slug.toLowerCase().includes("bag") || item.name.toLowerCase().includes("handbag"))
      ? "/images/bags-featured.png"
      : product.categories?.some((item) => item.slug.toLowerCase().includes("shoe") || item.slug.toLowerCase().includes("sneaker"))
        ? "/images/shoes-featured.png"
        : product.categories?.some((item) => item.slug.toLowerCase().includes("indian") || item.name.toLowerCase().includes("suit"))
          ? "/images/bridal-hero.png"
          : "/images/dress-featured.png";

  return (
    <ProductCard
      id={String(product.id)}
      name={product.name}
      image={productImage(product, fallback)}
      price={formatStorePrice(product)}
      category={productCategory(product)}
      permalink={product.permalink}
      flipkartUrl={getFlipkartProductUrl(product.sku, product.name)}
      flipkartLabel={getFlipkartProductButtonLabel(product.sku)}
      isInStock={product.is_in_stock !== false}
      sku={product.sku}
    />
  );
}

export function StoreProductGrid({ title, description, category }: StoreProductGridProps) {
  const { data, isLoading, isError, error } = useStoreProducts(category);
  const artwork = collectionArtwork(category);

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
              The LEGA product service could not return the store catalogue. Please verify that the
              Hostinger Node.js app is running and that its same-origin /api/store proxy is deployed.
            </p>
            {error instanceof Error && (
              <p className="mt-3 text-xs text-muted-foreground">{error.message}</p>
            )}
          </div>
        )}

        {!isLoading && !isError && data?.length === 0 && (
          <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-primary/20 bg-card">
              <div className="min-h-[320px] md:min-h-[460px] bg-black/5">
                <img
                  src={artwork.src}
                  alt={artwork.alt}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="flex flex-col items-center justify-center p-8 md:p-12 text-center">
                <p className="text-xs uppercase tracking-[0.28em] text-primary mb-4">LEGA Collection</p>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                  New pieces are being curated
                </h2>
                <p className="text-sm leading-7 text-muted-foreground max-w-md">
                  This collection is being prepared. Product photographs, prices and availability
                  will appear here once the genuine LEGA items are added to our store.
                </p>
              </div>
            </div>
          </div>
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
