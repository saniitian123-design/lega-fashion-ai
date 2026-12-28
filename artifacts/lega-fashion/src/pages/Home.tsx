import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Footprints,
  Shirt,
  Gem,
  ShieldCheck,
  PackageCheck,
  Headphones,
  CreditCard,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";
import { ProductCard } from "@/components/ProductCard";
import { useStoreProducts } from "@/hooks/useStoreProducts";
import { formatStorePrice, productCategory, productImage, type WooCommerceProduct } from "@/lib/woocommerce";
import { getFlipkartProductButtonLabel, getFlipkartProductUrl } from "@/lib/flipkart-links";

const collections = [
  { title: "Bags", subtitle: "Statement pieces", image: "/images/bags-featured.png", href: "/bags", icon: ShoppingBag },
  { title: "Shoes", subtitle: "Distinctive steps", image: "/images/shoes-featured.png", href: "/shoes", icon: Footprints },
  { title: "Dresses", subtitle: "The modern edit", image: "/images/dress-featured.png", href: "/dresses", icon: Shirt },
  { title: "Indian Wear", subtitle: "Occasion dressing", image: "/images/bridal-hero.png", href: "/indian-wear", icon: Gem },
  { title: "Bridal", subtitle: "Made for your moment", image: "/images/bridal-hero.png", href: "/bridal", icon: Sparkles },
];

const benefits = [
  { icon: ShieldCheck, title: "Shop directly with LEGA", detail: "Product pages and checkout" },
  { icon: PackageCheck, title: "Purchase assistance", detail: "Help with your order" },
  { icon: CreditCard, title: "Payment options", detail: "Shown during checkout" },
  { icon: Headphones, title: "Personal assistance", detail: "care@legafashion.com" },
];

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-[#080706] text-[#f4eee1]">
      <section className="relative px-4 pb-8 pt-28 sm:px-6 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_38%,rgba(194,153,65,0.13),transparent_38%)]" />
        <div className="relative mx-auto grid max-w-[1440px] overflow-hidden border border-[#b99542]/30 bg-[#0d0b09] lg:min-h-[660px] lg:grid-cols-[1.03fr_0.97fr]">
          <motion.div
            initial={{ opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="relative min-h-[470px] overflow-hidden bg-[#17130f] sm:min-h-[580px] lg:min-h-[660px]"
          >
            <img
              src="/images/lega-model-1.webp"
              alt="The LEGA woman — editorial fashion portrait"
              className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <div className="absolute bottom-7 left-7">
              <span className="text-[10px] uppercase tracking-[0.36em] text-white/90">The LEGA Woman</span>
              <p className="mt-2 font-serif text-2xl text-white">Elegance, without effort.</p>
            </div>
            <div className="absolute left-6 top-6 border border-white/35 bg-black/20 px-3 py-2 backdrop-blur-sm">
              <span className="text-[9px] uppercase tracking-[0.28em] text-white">The new editorial</span>
            </div>
          </motion.div>

          <div className="relative flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12 xl:px-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.11),transparent_62%)]" />
            <GoldParticles />
            <div className="relative z-10">
              <p className="mb-4 text-center text-[10px] uppercase tracking-[0.38em] text-[#d8b65f]">Fashion that defines you</p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85 }}
                className="text-center font-serif text-6xl font-semibold tracking-[0.14em] text-[#d8b65f] sm:text-7xl xl:text-8xl"
                style={{ textShadow: "0 0 34px rgba(212,175,55,.22)" }}
              >
                LEGA
              </motion.h1>
              <p className="mt-3 text-center font-serif text-lg italic leading-relaxed text-[#f3ead8] sm:text-xl">
                Live Everyday With Glamour And Authenticity
              </p>
              <div className="mx-auto my-7 h-px w-16 bg-[#b99542]/70" />
              <p className="text-center text-[10px] uppercase tracking-[0.32em] text-[#b9ad98]">
                Bags · Shoes · Dresses · Indian Wear · Bridal
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/collections">
                  <Button size="lg" className="h-12 w-full rounded-none bg-[#c9a64a] px-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-black hover:bg-[#e1c46e] sm:w-auto">
                    Enter The LEGA World <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/studio">
                  <Button variant="outline" size="lg" className="h-12 w-full rounded-none border-[#b99542]/70 bg-transparent px-7 text-[10px] uppercase tracking-[0.18em] text-[#e4c878] hover:bg-[#b99542]/10 sm:w-auto">
                    <WandSparkles className="mr-2 h-4 w-4" /> Design With AI
                  </Button>
                </Link>
              </div>

              <div className="mt-10 border border-[#b99542]/30 bg-black/35 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center border border-[#b99542]/50 text-[#d8b65f]"><Sparkles className="h-4 w-4" /></span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e7cc82]">LEGA Product Manager</p>
                      <p className="mt-1 text-[10px] text-white/45">Private chat-based catalogue control</p>
                    </div>
                  </div>
                  <span className="border border-[#b99542]/40 px-2 py-1 text-[8px] uppercase tracking-[0.16em] text-[#d8b65f]">Beta</span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  <div className="border border-white/10 bg-white/[0.035] px-2 py-3">
                    <ShoppingBag className="mx-auto mb-2 h-4 w-4 text-[#d8b65f]" />
                    <span className="text-[9px] uppercase tracking-wider text-white/70">Add product</span>
                  </div>
                  <div className="border border-white/10 bg-white/[0.035] px-2 py-3">
                    <CreditCard className="mx-auto mb-2 h-4 w-4 text-[#d8b65f]" />
                    <span className="text-[9px] uppercase tracking-wider text-white/70">Update price</span>
                  </div>
                  <div className="border border-white/10 bg-white/[0.035] px-2 py-3">
                    <PackageCheck className="mx-auto mb-2 h-4 w-4 text-[#d8b65f]" />
                    <span className="text-[9px] uppercase tracking-wider text-white/70">Manage stock</span>
                  </div>
                </div>
                <p className="mt-3 text-[10px] leading-5 text-white/45">
                  Add new products, change prices, manage stock or remove catalogue entries from one private workspace.
                </p>
                <Link href="/admin/catalog">
                  <Button variant="outline" className="mt-3 h-10 w-full rounded-none border-[#b99542]/60 text-[9px] uppercase tracking-[0.18em] text-[#e3c56d] hover:bg-[#b99542]/10">
                    Open Product Manager <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#b99542]/20 bg-[#100e0b]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#b99542]/15 sm:grid-cols-4 sm:divide-y-0">
          {benefits.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-center gap-3 px-4 py-5 sm:px-5 lg:justify-center">
              <Icon className="h-5 w-5 shrink-0 text-[#c9a64a]" />
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#e7d8b6] sm:text-[10px]">{title}</p>
                <p className="mt-1 text-[9px] text-white/45 sm:text-[10px]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-28">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.34em] text-[#c9a64a]">Discover your signature</p>
            <h2 className="font-serif text-4xl text-[#f4eee1] sm:text-5xl">The LEGA Collections</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">Curated fashion for every expression — from everyday statements to unforgettable occasions.</p>
          </div>
          <Link href="/collections" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#d8b65f] hover:text-white">
            View all collections <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-5">
          {collections.map(({ title, subtitle, image, href, icon: Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <Link href={href}>
                <div className="group relative aspect-[4/5] cursor-pointer overflow-hidden border border-[#b99542]/20 bg-[#17130f]">
                  <img src={image} alt={`LEGA ${title} collection`} loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/5 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    <Icon className="mb-3 h-4 w-4 text-[#d8b65f]" />
                    <h3 className="font-serif text-xl text-white sm:text-2xl">{title}</h3>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.13em] text-white/60">{subtitle}</p>
                    <span className="mt-3 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-[#e3c56d]">Explore <ArrowRight className="h-3 w-3" /></span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#b99542]/20 bg-[#100e0b]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-0 lg:grid-cols-2">
          <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px]">
            <img src="/images/lega-model-3.webp" alt="LEGA fashion lookbook editorial" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#100e0b]/35" />
          </div>
          <div className="px-7 py-14 sm:px-12 lg:px-16">
            <p className="mb-4 text-[10px] uppercase tracking-[0.34em] text-[#c9a64a]">The LEGA Atelier</p>
            <h2 className="font-serif text-4xl leading-tight text-[#f4eee1] sm:text-5xl">Your style.<br />Your story.<br /><span className="italic text-[#d8b65f]">Your LEGA.</span></h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-white/55">Explore the fashion studio, discover styling inspiration and shape a look that feels entirely your own.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/studio"><Button className="h-12 rounded-none bg-[#c9a64a] px-7 text-[10px] uppercase tracking-[0.18em] text-black hover:bg-[#e1c46e]">Explore the Studio <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
              <Link href="/ai-stylist"><Button variant="outline" className="h-12 rounded-none border-[#b99542]/60 px-7 text-[10px] uppercase tracking-[0.18em] text-[#e3c56d] hover:bg-[#b99542]/10">Meet the Stylist</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-20 text-center sm:px-6 lg:py-24">
        <p className="text-[10px] uppercase tracking-[0.36em] text-[#c9a64a]">Live Everyday With Glamour And Authenticity</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl leading-tight text-[#f4eee1] sm:text-5xl">Fashion is not what you wear.<br /><span className="italic text-[#d8b65f]">It is how you define yourself.</span></h2>
        <Link href="/collections">
          <Button variant="outline" className="mt-9 h-12 rounded-none border-[#b99542]/60 px-8 text-[10px] uppercase tracking-[0.2em] text-[#e3c56d] hover:bg-[#b99542]/10">Discover LEGA <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </Link>
      </section>
    </div>
  );
}

function NewArrivals() {
  const { data, isLoading, isError } = useStoreProducts();
  const products = (data || []).slice(0, 4);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:py-24">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-[10px] uppercase tracking-[0.34em] text-[#c9a64a]">Fresh from the atelier</p>
          <h2 className="font-serif text-4xl text-[#f4eee1] sm:text-5xl">New Arrivals</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/50">Discover the latest pieces added to the LEGA collection.</p>
        </div>
        <Link href="/collections" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#d8b65f] hover:text-white">
          View all products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {isLoading && <p className="py-12 text-center text-sm text-white/45">Loading the latest LEGA pieces…</p>}
      {isError && <p className="py-12 text-center text-sm text-white/45">The collection is temporarily unavailable. Please visit the collections page again shortly.</p>}
      {!isLoading && !isError && products.length === 0 && (
        <div className="border border-[#b99542]/25 bg-[#100e0b] px-6 py-12 text-center">
          <Sparkles className="mx-auto h-6 w-6 text-[#d8b65f]" />
          <h3 className="mt-4 font-serif text-2xl text-[#f4eee1]">The next LEGA edit is being prepared</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/50">
            New arrivals will appear here once genuine LEGA products with verified SKUs, photographs, prices and stock are published.
          </p>
          <Link href="/collections">
            <Button variant="outline" className="mt-6 h-11 rounded-none border-[#b99542]/60 px-6 text-[10px] uppercase tracking-[0.18em] text-[#e3c56d] hover:bg-[#b99542]/10">
              Explore collections <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      )}
      {!!products.length && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <HomeStoreProduct key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

function HomeStoreProduct({ product }: { product: WooCommerceProduct }) {
  const category = product.categories?.[0]?.slug || "";
  const fallback = category.includes("bag")
    ? "/images/bags-featured.png"
    : category.includes("shoe")
      ? "/images/shoes-featured.png"
      : category.includes("indian") || category.includes("bridal")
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
