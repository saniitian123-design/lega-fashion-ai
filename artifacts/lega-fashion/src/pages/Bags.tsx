import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";

const bagProducts = [
  { id: "b1", name: "Noir Leather Clutch", image: "/images/product-bag-1.png", price: "$1,200", tier: "MID LUXURY", category: "Clutch" },
  { id: "b2", name: "Champagne Crossbody", image: "/images/product-bag-1.png", price: "$650", tier: "LOW LUXURY", category: "Crossbody" },
  { id: "b3", name: "Obsidian Tote Bag", image: "/images/product-bag-1.png", price: "$2,100", tier: "HIGH LUXURY", category: "Tote" },
  { id: "b4", name: "Gold Hardware Mini", image: "/images/product-bag-1.png", price: "$950", tier: "MID LUXURY", category: "Mini" },
] as const;

export default function Bags() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-4"
          >
            Premium Bags
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Carry authenticity with our exclusive collection of luxury handbags.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {bagProducts.map((product, index) => (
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
