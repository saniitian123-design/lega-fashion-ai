import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

const mockProducts = [
  { id: "1", name: "Obsidian Velvet Evening Gown", image: "/images/product-dress-1.png", price: "$2,450", tier: "HIGH LUXURY", category: "Dresses" },
  { id: "2", name: "Gold Accent Stilettos", image: "/images/product-shoe-1.png", price: "$850", tier: "MID LUXURY", category: "Shoes" },
  { id: "3", name: "Noir Leather Clutch", image: "/images/product-bag-1.png", price: "$1,200", tier: "MID LUXURY", category: "Bags" },
  { id: "4", name: "Silk Slip Dress", image: "/images/product-dress-1.png", price: "$450", tier: "LOW LUXURY", category: "Dresses" },
  { id: "5", name: "Aura AI-Generated Gown", image: "/images/product-dress-1.png", price: "$3,800", tier: "HIGH LUXURY", category: "AI Generated" },
  { id: "6", name: "Champagne Crossbody", image: "/images/product-bag-1.png", price: "$650", tier: "LOW LUXURY", category: "Bags" },
  { id: "7", name: "Midnight Satin Pumps", image: "/images/product-shoe-1.png", price: "$1,100", tier: "HIGH LUXURY", category: "Shoes" },
  { id: "8", name: "Bridal Ivory Cascade", image: "/images/bridal-hero.png", price: "$5,200", tier: "HIGH LUXURY", category: "Bridal" },
] as const;

const filters = ["All", "Dresses", "Shoes", "Bags", "Bridal", "Evening", "Limited", "AI Generated"];

export default function Collections() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts = activeFilter === "All" 
    ? mockProducts 
    : mockProducts.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-foreground mb-6"
            style={{ textShadow: "0 0 30px rgba(212, 175, 55, 0.2)" }}
          >
            Luxury Collections
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Explore our meticulously curated pieces. Every garment is a statement of authenticity, designed to empower.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 text-xs tracking-widest uppercase transition-all duration-300 border ${
                activeFilter === filter 
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
                  : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Toolbar */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
          <span className="text-sm text-muted-foreground">{filteredProducts.length} Results</span>
          <Button variant="ghost" className="text-foreground hover:text-primary text-sm tracking-wider">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Sort / Filter
          </Button>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <div className="py-32 text-center text-muted-foreground">
            <p className="text-xl mb-4">No products found in this category.</p>
            <Button variant="outline" onClick={() => setActiveFilter("All")} className="border-primary text-primary">
              View All Collections
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
