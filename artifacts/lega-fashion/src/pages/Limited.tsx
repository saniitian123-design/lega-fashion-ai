import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const limitedProducts = [
  { id: "l1", name: "24K Gold Thread Cape", image: "/images/product-dress-1.png", price: "$12,000", tier: "HIGH LUXURY", category: "Outerwear" },
  { id: "l2", name: "Meteorite Beaded Clutch", image: "/images/product-bag-1.png", price: "$8,500", tier: "HIGH LUXURY", category: "Bags" },
] as const;

export default function Limited() {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 45, seconds: 20 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary text-sm tracking-[0.3em] uppercase mb-4 animate-pulse">The Drop</h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-12"
          >
            Limited Edition
          </motion.h1>
          
          {/* Countdown */}
          <div className="flex justify-center gap-4 md:gap-8 mb-16">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center border border-primary/30 bg-card text-2xl md:text-4xl font-serif text-primary shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                  {value.toString().padStart(2, '0')}
                </div>
                <span className="text-[10px] tracking-widest uppercase text-muted-foreground mt-3">{unit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-24">
          {limitedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground px-3 py-1 text-[10px] tracking-widest uppercase font-bold shadow-lg">
                Only {3 - index} Left
              </div>
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        {/* Waitlist */}
        <div className="max-w-xl mx-auto text-center border-t border-primary/20 pt-16">
          <h3 className="font-serif text-2xl text-foreground mb-4">Join the Exclusive Waitlist</h3>
          <p className="text-muted-foreground text-sm mb-6">Be the first to know when our next extremely limited collection drops.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Your Email Address" className="flex-1 bg-secondary/50 border border-primary/30 p-4 text-sm text-foreground focus:outline-none focus:border-primary" />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-8 tracking-widest uppercase text-xs">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
