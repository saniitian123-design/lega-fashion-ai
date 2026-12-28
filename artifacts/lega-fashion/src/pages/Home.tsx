import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Sparkles, ShoppingBag,
  Footprints, Shirt, Gem, MoveUpRight, Play, Plus, Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useStoreProducts } from "@/hooks/useStoreProducts";
import {
  formatStorePrice, productCategory, productImage, type WooCommerceProduct,
} from "@/lib/woocommerce";
import { getFlipkartProductButtonLabel, getFlipkartProductUrl } from "@/lib/flipkart-links";

const collections = [
  { title: "Bags", kicker: "Objects of desire", image: "/images/bags-featured.png", href: "/bags", icon: ShoppingBag, number: "01" },
  { title: "Shoes", kicker: "A beautiful way forward", image: "/images/shoes-featured.png", href: "/shoes", icon: Footprints, number: "02" },
  { title: "Dresses", kicker: "The art of dressing", image: "/images/dress-featured.png", href: "/dresses", icon: Shirt, number: "03" },
  { title: "Indian Wear", kicker: "Tradition, reimagined", image: "/images/bridal-hero.png", href: "/indian-wear", icon: Gem, number: "04" },
];

const transition = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

export default function Home() {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "19%"]);
  const heroRotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const [activeLook, setActiveLook] = useState("dress");

  const lookDetails = {
    dress: { label: "The statement dress", copy: "Sculptural lines. Fluid movement. A silhouette that stays with you.", href: "/dresses", number: "01" },
    bag: { label: "The finishing touch", copy: "Considered shape, beautiful texture, and a little everyday theatre.", href: "/bags", number: "02" },
    shoes: { label: "The final step", copy: "The detail that changes the way the whole look feels.", href: "/shoes", number: "03" },
  } as const;
  const selectedLook = lookDetails[activeLook as keyof typeof lookDetails];

  return (
    <div className="min-h-screen overflow-hidden bg-[#090807] text-[#f5efe4]">
      <section ref={heroRef} className="relative isolate min-h-[92svh] overflow-hidden bg-[#0a0908] pt-24 sm:pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(185,145,72,.17),transparent_40%),linear-gradient(110deg,#090807_0%,#100e0b_48%,#21180f_100%)]" />
        <div className="absolute -right-28 top-28 h-[36rem] w-[36rem] rounded-full border border-[#c6a35b]/10" />
        <div className="absolute -right-12 top-44 h-[29rem] w-[29rem] rounded-full border border-[#c6a35b]/10" />
        <div className="relative mx-auto grid min-h-[calc(92svh-6rem)] max-w-[1600px] items-center gap-8 px-5 pb-14 sm:px-8 lg:grid-cols-[.88fr_1.12fr] lg:px-14 xl:px-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
            className="relative z-10 order-2 max-w-2xl pb-8 lg:order-1 lg:pb-0"
          >
            <p className="mb-6 flex items-center gap-3 text-[9px] uppercase tracking-[.42em] text-[#d7b66c]">
              <span className="h-px w-10 bg-[#c9a65b]" /> The new LEGA editorial
            </p>
            <h1 className="font-serif text-[clamp(4.4rem,10vw,9.6rem)] font-light leading-[.78] tracking-[-.065em] text-[#f4ead8]">
              Elegance
              <span className="mt-3 block pl-[.62em] italic text-[#c9a65b]">in motion.</span>
            </h1>
            <p className="mt-9 max-w-md text-sm font-light leading-7 text-white/55 sm:text-base">
              A considered world of bags, shoes and clothing. Discover pieces that make the everyday feel extraordinary.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/collections">
                <Button className="h-12 rounded-none bg-[#c9a65b] px-7 text-[9px] font-semibold uppercase tracking-[.22em] text-[#090807] hover:bg-[#e4ca8b]">
                  Explore the collection <ArrowUpRight className="ml-3 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/studio">
                <Button variant="outline" className="h-12 rounded-none border-white/25 bg-transparent px-6 text-[9px] uppercase tracking-[.2em] text-white/80 hover:border-[#c9a65b] hover:bg-white/5">
                  <Sparkles className="mr-2 h-3.5 w-3.5 text-[#c9a65b]" /> Enter the atelier
                </Button>
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-5 border-t border-white/10 pt-5 text-[9px] uppercase tracking-[.2em] text-white/35">
              <span>01 / 04</span><span className="h-px w-16 bg-[#c9a65b]/60" /><span>Live beautifully. Every day.</span>
            </div>
          </motion.div>

          <motion.div
            style={reduceMotion ? undefined : { y: heroY, rotateZ: heroRotate, scale: heroScale }}
            initial={reduceMotion ? false : { opacity: 0, scale: .94, rotateY: -8 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 relative mx-auto w-full max-w-[780px] [perspective:1400px] lg:order-2"
          >
            <div className="absolute -inset-4 rotate-[-3deg] border border-[#c9a65b]/25 sm:-inset-6" />
            <div className="relative aspect-[4/5] max-h-[760px] overflow-hidden bg-[#201910] shadow-[0_35px_100px_rgba(0,0,0,.55)] sm:aspect-[5/5.4]">
              <img
                src="/images/dress-featured.png"
                alt="LEGA luxury fashion editorial"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-[1600ms] hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
              <div className="absolute left-5 top-5 flex items-center gap-2 text-[8px] uppercase tracking-[.28em] text-white/75 sm:left-8 sm:top-8">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d9bb74]" /> LEGA / The campaign
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <p className="text-[8px] uppercase tracking-[.3em] text-white/70">Live everyday with</p>
                  <p className="mt-1 font-serif text-4xl italic text-white sm:text-6xl">Glamour.</p>
                </div>
                <Link href="/collections" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/20 text-white backdrop-blur-sm transition hover:bg-[#c9a65b] hover:text-black">
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 hidden bg-[#d9c7a5] px-5 py-4 text-[#17120c] shadow-xl sm:block">
              <p className="font-serif text-2xl italic">The art of being you.</p>
              <p className="mt-1 text-[8px] uppercase tracking-[.2em]">LEGA Fashion · New Delhi</p>
            </div>
          </motion.div>
        </div>
        <a href="#collections" className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-[8px] uppercase tracking-[.3em] text-white/40 lg:flex">
          Scroll to discover <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      <section id="collections" className="relative border-y border-[#c9a65b]/15 bg-[#f0e9dc] py-20 text-[#15120e] sm:py-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .3 }}
            transition={transition}
            className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-3 text-[9px] uppercase tracking-[.35em] text-[#987638]">Curated, not crowded</p>
              <h2 className="font-serif text-5xl font-light tracking-[-.04em] sm:text-7xl">A world of <i>LEGA.</i></h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#6e665b]">Discover the collections. Find the details that feel like they were made for you.</p>
          </motion.div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            {collections.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 35, rotateX: 5 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ ...transition, delay: index * .08 }}
                className="[perspective:1000px]"
              >
                <Link href={item.href}>
                  <div className="group relative aspect-[.78] cursor-pointer overflow-hidden bg-[#d5c9b7] shadow-[0_12px_35px_rgba(50,38,22,.08)]">
                    <img src={item.image} alt={"LEGA " + item.title} loading="lazy" className="h-full w-full object-cover transition duration-1000 group-hover:scale-110 group-hover:rotate-1" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/10 transition group-hover:from-black/85" />
                    <div className="absolute left-4 top-4 flex items-center gap-2 text-[8px] tracking-[.2em] text-white/80 sm:left-6 sm:top-6">
                      <span>{item.number}</span><span className="h-px w-7 bg-white/50" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white sm:bottom-7 sm:left-6 sm:right-6">
                      <item.icon className="mb-3 h-4 w-4 text-[#e5c982]" />
                      <h3 className="font-serif text-3xl sm:text-4xl">{item.title}</h3>
                      <p className="mt-1 text-[8px] uppercase tracking-[.17em] text-white/65">{item.kicker}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[8px] uppercase tracking-[.22em] text-[#ead39b]">Explore <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SpatialLookbook
        activeLook={activeLook}
        setActiveLook={setActiveLook}
        selectedLook={selectedLook}
        reduceMotion={Boolean(reduceMotion)}
      />

      <NewArrivals reduceMotion={Boolean(reduceMotion)} />

      <section className="relative overflow-hidden bg-[#11100e] py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(177,134,58,.18),transparent_55%)]" />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .35 }}
          transition={transition}
          className="relative mx-auto max-w-5xl px-5 text-center"
        >
          <p className="text-[9px] uppercase tracking-[.4em] text-[#c9a65b]">Live everyday with glamour and authenticity</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-5xl font-light leading-[.98] tracking-[-.04em] text-[#f5efe4] sm:text-7xl">
            Not just what you wear.
            <span className="mt-2 block italic text-[#c9a65b]">How you arrive.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-lg text-sm leading-7 text-white/45">Find your next signature piece in the LEGA collection.</p>
          <Link href="/collections">
            <Button className="mt-9 h-12 rounded-none bg-[#c9a65b] px-8 text-[9px] uppercase tracking-[.22em] text-[#090807] hover:bg-[#e4ca8b]">
              Discover LEGA <ArrowUpRight className="ml-3 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

function SpatialLookbook({ activeLook, setActiveLook, selectedLook, reduceMotion }: {
  activeLook: string;
  setActiveLook: (value: string) => void;
  selectedLook: { label: string; copy: string; href: string; number: string };
  reduceMotion: boolean;
}) {
  const lookOptions = [
    { id: "dress", label: "Dress", x: "49%", y: "43%" },
    { id: "bag", label: "Bag", x: "70%", y: "70%" },
    { id: "shoes", label: "Shoes", x: "47%", y: "88%" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#0b0a09] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16 lg:px-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: .3 }}
          transition={transition}
        >
          <p className="mb-4 text-[9px] uppercase tracking-[.38em] text-[#c9a65b]">Spatial browsing · Shop the look</p>
          <h2 className="font-serif text-5xl font-light leading-[.95] tracking-[-.04em] text-[#f4ead8] sm:text-7xl">
            Explore every
            <span className="block italic text-[#c9a65b]">detail.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">Tap the floating points to explore each part of the look. A more considered way to discover your next favourite piece.</p>
          <div className="mt-9 space-y-2">
            {lookOptions.map((option) => (
              <button key={option.id} onClick={() => setActiveLook(option.id)} className={"flex w-full items-center justify-between border-b py-4 text-left transition " + (activeLook === option.id ? "border-[#c9a65b]/60 text-[#e9d39e]" : "border-white/10 text-white/45 hover:text-white/80")}>
                <span className="flex items-center gap-4"><span className="font-serif text-sm italic opacity-60">{lookDetailsNumber(option.id)}</span><span className="text-[10px] uppercase tracking-[.2em]">{option.label}</span></span>
                {activeLook === option.id ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </button>
            ))}
          </div>
          <div className="mt-8 border-l border-[#c9a65b] pl-5">
            <p className="font-serif text-2xl italic text-[#e8d7b5]">{selectedLook.label}</p>
            <p className="mt-2 text-xs leading-6 text-white/45">{selectedLook.copy}</p>
            <Link href={selectedLook.href} className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.22em] text-[#d7b66c]">Discover this edit <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 45, rotateX: 8, scale: .96 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, amount: .25 }}
          transition={{ ...transition, duration: 1 }}
          className="relative mx-auto w-full max-w-[800px] [perspective:1600px]"
        >
          <div className="absolute -inset-3 rotate-2 border border-[#c9a65b]/25 sm:-inset-5" />
          <div className="relative aspect-[4/5] overflow-hidden bg-[#21180f] shadow-[0_40px_90px_rgba(0,0,0,.5)]">
            <img src="/images/bridal-hero.png" alt="LEGA editorial lookbook" loading="lazy" className="h-full w-full object-cover object-center transition duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />
            <div className="absolute left-5 top-5 text-[8px] uppercase tracking-[.25em] text-white/70">LEGA / Spatial lookbook</div>
            {lookOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setActiveLook(option.id)}
                aria-label={"Explore " + option.label}
                style={{ left: option.x, top: option.y }}
                className={"absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-sm transition-all " + (activeLook === option.id ? "scale-110 border-[#f0d99e] bg-[#c9a65b] text-black shadow-[0_0_0_8px_rgba(201,166,91,.18)]" : "border-white/75 bg-black/25 text-white hover:scale-110 hover:bg-[#c9a65b] hover:text-black")}
              >
                <Plus className="h-4 w-4" />
              </button>
            ))}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div><p className="text-[8px] uppercase tracking-[.28em] text-white/65">Selected detail</p><p className="mt-1 font-serif text-3xl italic">{selectedLook.label}</p></div>
              <span className="border border-white/40 px-3 py-2 text-[8px] uppercase tracking-[.18em]">Tap to explore</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function lookDetailsNumber(id: string) {
  return id === "dress" ? "01" : id === "bag" ? "02" : "03";
}

function NewArrivals({ reduceMotion }: { reduceMotion: boolean }) {
  const { data, isLoading, isError } = useStoreProducts();
  const products = useMemo(() => (data || []).slice(0, 4), [data]);
  return (
    <section className="bg-[#eee7da] py-20 text-[#15120e] sm:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={transition} className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[9px] uppercase tracking-[.35em] text-[#987638]">The latest edit</p>
            <h2 className="font-serif text-5xl font-light tracking-[-.04em] sm:text-7xl">New arrivals.</h2>
            <p className="mt-3 text-sm text-[#766d61]">Real products from the LEGA store. No sample products or invented prices.</p>
          </div>
          <Link href="/collections" className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[.2em] text-[#8d6d31]">View all products <ArrowUpRight className="h-4 w-4" /></Link>
        </motion.div>
        {isLoading && <p className="py-16 text-center text-sm text-[#766d61]">Discovering the latest LEGA pieces…</p>}
        {isError && <p className="py-16 text-center text-sm text-[#766d61]">The live catalogue is temporarily unavailable.</p>}
        {!isLoading && !isError && products.length === 0 && (
          <div className="border border-[#b99542]/30 bg-white/40 px-6 py-14 text-center">
            <p className="font-serif text-3xl italic">The next edit is being prepared.</p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-[#766d61]">New arrivals will appear here when genuine LEGA products are published in WooCommerce.</p>
            <Link href="/collections" className="mt-6 inline-flex items-center gap-2 text-[9px] uppercase tracking-[.2em] text-[#8d6d31]">Explore collections <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}
        {!!products.length && <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map((product) => <HomeStoreProduct key={product.id} product={product} />)}</div>}
      </div>
    </section>
  );
}

function HomeStoreProduct({ product }: { product: WooCommerceProduct }) {
  const category = product.categories?.[0]?.slug || "";
  const fallback = category.includes("bag") ? "/images/bags-featured.png" : category.includes("shoe") ? "/images/shoes-featured.png" : category.includes("indian") || category.includes("bridal") ? "/images/bridal-hero.png" : "/images/dress-featured.png";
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
