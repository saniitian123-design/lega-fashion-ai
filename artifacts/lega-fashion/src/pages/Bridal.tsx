import { motion } from "framer-motion";
import { StoreProductGrid } from "@/components/StoreProductGrid";
import { Button } from "@/components/ui/button";

export default function Bridal() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img
          src="/images/bridal-hero.png"
          alt="LEGA bridal collection"
          className="w-full h-full object-cover absolute inset-0 opacity-80"
        />
        <div className="relative z-20 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-primary mb-4 shadow-black drop-shadow-2xl"
          >
            Bridal Elegance
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white text-lg max-w-2xl mx-auto drop-shadow-md"
          >
            Discover bridal designs and occasionwear from the LEGA collection.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-16">
        <StoreProductGrid
          title="Bridal Collection"
          description="Explore bridal products published in the live LEGA store catalogue."
          category="bridal"
        />

        <div className="bg-card border border-primary/20 p-10 max-w-3xl mx-auto relative overflow-hidden mt-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
          <h2 className="font-serif text-3xl text-foreground mb-6 text-center">
            Book a Bridal Consultation
          </h2>
          <p className="text-center text-sm text-muted-foreground">
            Contact our team to enquire about bridal styling and availability.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-flex w-full items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 tracking-widest uppercase text-sm font-medium"
          >
            Contact LEGA
          </a>
        </div>
      </div>
    </div>
  );
}
