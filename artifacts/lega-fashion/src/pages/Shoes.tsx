import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";

const shoeProducts = [
  { id: "s1", name: "Midnight Satin Pumps", image: "/images/product-shoe-1.png", price: "$1,100", tier: "HIGH LUXURY", category: "Pumps" },
  { id: "s2", name: "Gold Accent Stilettos", image: "/images/product-shoe-1.png", price: "$850", tier: "MID LUXURY", category: "Stilettos" },
  { id: "s3", name: "Obsidian Leather Boots", image: "/images/product-shoe-1.png", price: "$1,450", tier: "HIGH LUXURY", category: "Boots" },
  { id: "s4", name: "Champagne Strappy Heels", image: "/images/product-shoe-1.png", price: "$750", tier: "LOW LUXURY", category: "Heels" },
] as const;

export default function Shoes() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-4"
          >
            Luxury Shoes
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Step into elegance with our handcrafted footwear collection.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {shoeProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
