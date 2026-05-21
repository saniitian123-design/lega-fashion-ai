import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const bridalProducts = [
  { id: "br1", name: "Bridal Ivory Cascade", image: "/images/bridal-hero.png", price: "$5,200", tier: "HIGH LUXURY", category: "Gown" },
  { id: "br2", name: "Pearl Embroidered Silk", image: "/images/bridal-hero.png", price: "$4,800", tier: "HIGH LUXURY", category: "Gown" },
  { id: "br3", name: "Champagne Lace Train", image: "/images/bridal-hero.png", price: "$6,500", tier: "HIGH LUXURY", category: "Gown" },
  { id: "br4", name: "Minimalist Satin Bridal", image: "/images/bridal-hero.png", price: "$3,200", tier: "MID LUXURY", category: "Dress" },
] as const;

export default function Bridal() {
  return (
    <div className="min-h-screen bg-background">
      {/* Bridal Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <img 
          src="/images/bridal-hero.png" 
          alt="Bridal Elegance" 
          className="w-full h-full object-cover absolute inset-0 opacity-80"
        />
        <div className="relative z-20 text-center">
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
            Your perfect day deserves a masterpiece crafted with precision and passion.
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-24">
          {bridalProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        {/* Consultation Form */}
        <div className="bg-card border border-primary/20 p-10 max-w-3xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
          <h2 className="font-serif text-3xl text-foreground mb-6 text-center">Book a Bridal Consultation</h2>
          <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" placeholder="First Name" className="bg-background border-b border-primary/30 p-3 text-sm focus:outline-none focus:border-primary text-foreground" />
              <input type="text" placeholder="Last Name" className="bg-background border-b border-primary/30 p-3 text-sm focus:outline-none focus:border-primary text-foreground" />
              <input type="email" placeholder="Email Address" className="bg-background border-b border-primary/30 p-3 text-sm focus:outline-none focus:border-primary text-foreground md:col-span-2" />
              <input type="date" placeholder="Wedding Date" className="bg-background border-b border-primary/30 p-3 text-sm focus:outline-none focus:border-primary text-foreground md:col-span-2" />
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 tracking-widest uppercase mt-4">
              Request Appointment
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
