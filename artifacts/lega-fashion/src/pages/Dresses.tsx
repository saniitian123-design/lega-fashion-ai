import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";

const dressProducts = [
  { id: "d1", name: "Obsidian Velvet Evening Gown", image: "/images/product-dress-1.png", price: "$2,450", tier: "HIGH LUXURY", category: "Evening" },
  { id: "d2", name: "Silk Slip Dress", image: "/images/product-dress-1.png", price: "$450", tier: "LOW LUXURY", category: "Slip" },
  { id: "d3", name: "Aura AI-Generated Gown", image: "/images/product-dress-1.png", price: "$3,800", tier: "HIGH LUXURY", category: "AI Generated" },
  { id: "d4", name: "Midnight Sequin Cocktail", image: "/images/product-dress-1.png", price: "$1,250", tier: "MID LUXURY", category: "Cocktail" },
] as const;

export default function Dresses() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-4"
          >
            Designer Dresses
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Impeccably tailored dresses that make a statement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {dressProducts.map((product, index) => (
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
