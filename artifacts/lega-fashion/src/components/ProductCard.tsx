import { motion } from "framer-motion";
import { Heart, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: string;
  tier: "LOW LUXURY" | "MID LUXURY" | "HIGH LUXURY";
  category?: string;
}

export function ProductCard({ id, name, image, price, tier, category }: ProductCardProps) {
  const getTierColor = (t: string) => {
    switch(t) {
      case "LOW LUXURY": return "border-white/20 text-white/70";
      case "MID LUXURY": return "border-primary/50 text-primary/80";
      case "HIGH LUXURY": return "border-primary bg-primary/10 text-primary";
      default: return "border-primary/30 text-primary";
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group relative flex flex-col bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 overflow-hidden"
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30">
        {/* Placeholder image block */}
        <div className="absolute inset-0 bg-zinc-900 animate-pulse"></div>
        <img 
          src={image} 
          alt={name} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
        />
        
        <div className="absolute top-3 left-3">
          <Badge variant="outline" className={`text-[10px] tracking-wider ${getTierColor(tier)} backdrop-blur-md`}>
            {tier}
          </Badge>
        </div>
        
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-background/50 backdrop-blur-sm border border-primary/20 text-foreground hover:text-primary hover:bg-background">
            <Heart className="w-4 h-4" />
          </Button>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between gap-2">
          <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-10 text-xs tracking-wider uppercase">
            Quick Add
          </Button>
          <Link href="/studio">
            <Button variant="outline" className="flex-none rounded-none border-primary text-primary hover:bg-primary/10 h-10 w-10 p-0" title="Customize in AI Studio">
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        {category && <span className="text-xs text-muted-foreground tracking-widest uppercase mb-1">{category}</span>}
        <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">{name}</h3>
        <p className="text-sm text-muted-foreground mt-auto">{price}</p>
      </div>
    </motion.div>
  );
}
