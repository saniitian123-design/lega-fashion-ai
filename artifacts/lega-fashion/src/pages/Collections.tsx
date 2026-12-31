import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

const categories = [
  { title: "Dresses", detail: "Expressive silhouettes for every occasion", image: "/images/dress-featured.png", href: "/dresses" },
  { title: "Shoes", detail: "A confident finish, from day to evening", image: "/images/shoes-featured.png", href: "/shoes" },
  { title: "Bags", detail: "Considered details and statement shapes", image: "/images/bags-featured.png", href: "/bags" },
  { title: "Bridal", detail: "A personal approach to your special day", image: "/images/bridal-hero.png", href: "/bridal" },
];

export default function Collections() {
  return (
    <main className="min-h-screen bg-background pt-32 pb-24">
      <section className="container mx-auto px-5 sm:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-5 text-xs tracking-[0.3em] uppercase text-primary">The LEGA edit</p>
          <h1 className="mb-6 font-serif text-5xl text-foreground sm:text-6xl md:text-7xl">Discover Your Signature</h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Explore the worlds of LEGA. Choose a collection to discover its style story and enquire about current pieces, sizes and availability.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div key={category.href} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.08 }}>
              <Link href={category.href}>
                <span className="group relative block aspect-[5/4] overflow-hidden border border-primary/15 bg-card">
                  <img src={category.image} alt={`LEGA ${category.title} collection`} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" loading="lazy" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <span className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 sm:p-8">
                    <span>
                      <span className="mb-2 block text-[10px] tracking-[0.25em] uppercase text-primary">{category.detail}</span>
                      <span className="block font-serif text-3xl text-white sm:text-4xl">{category.title}</span>
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/70 text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </span>
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-6 text-muted-foreground">
          Product availability and final pricing are confirmed by the LEGA team before purchase. We are preparing the online catalogue for direct product browsing and checkout.
        </p>
      </section>
    </main>
  );
}
