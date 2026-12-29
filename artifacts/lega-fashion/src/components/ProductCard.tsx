import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: string;
  tier?: "LOW LUXURY" | "MID LUXURY" | "HIGH LUXURY";
  category?: string;
  permalink?: string;
  flipkartUrl?: string;
  flipkartLabel?: string;
  isInStock?: boolean;
  sku?: string;
}

export function ProductCard({
  id,
  name,
  image,
  price,
  tier,
  category,
  permalink,
  flipkartUrl,
  flipkartLabel,
  isInStock = true,
  sku,
}: ProductCardProps) {
  const tierClass =
    tier === "HIGH LUXURY"
      ? "border-primary bg-primary/10 text-primary"
      : tier === "LOW LUXURY"
        ? "border-white/20 text-white/70"
        : "border-primary/50 text-primary/80";

  return (
    <motion.article
      whileHover={{ y: -8, rotateX: 1.5, rotateY: -1.5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 210, damping: 19 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group relative flex flex-col bg-card border border-border hover:border-primary/60 hover:shadow-[0_28px_65px_rgba(0,0,0,0.24),0_0_28px_rgba(212,175,55,0.12)] transition-colors duration-500 overflow-hidden [transform-style:preserve-3d]"
      aria-labelledby={`product-${id}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/30">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.075]"
        />

        {tier && (
          <div className="absolute top-3 left-3">
            <Badge variant="outline" className={`text-[10px] tracking-wider ${tierClass} backdrop-blur-md`}>
              {tier}
            </Badge>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-[10px] uppercase tracking-wider backdrop-blur-md ${isInStock ? "bg-black/60 text-white" : "bg-black/80 text-amber-200"}`}>
            {isInStock ? "Available" : "Out of stock"}
          </span>
        </div>
        <div className="pointer-events-none absolute inset-3 border border-white/0 transition-all duration-700 group-hover:border-primary/45" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent opacity-60" />
      </div>

      <div className="p-5 flex flex-col flex-1 [transform:translateZ(16px)]">
        {category && (
          <span className="text-xs text-muted-foreground tracking-widest uppercase mb-1">
            {category}
          </span>
        )}
        <h3 id={`product-${id}`} className="font-serif text-lg text-foreground mb-2 line-clamp-2">
          {name}
        </h3>
        {sku && <p className="text-[10px] text-muted-foreground mb-2">SKU: {sku}</p>}
        <p className="text-sm text-foreground font-medium mt-auto mb-4">{price}</p>

        <div className="grid gap-2">
          {permalink && (
            <a
              href={permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 bg-primary text-primary-foreground hover:bg-primary/90 text-[11px] font-semibold tracking-widest uppercase transition-colors"
            >
              Shop on LEGA <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {flipkartUrl && (
            <a
              href={flipkartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-10 px-4 border border-primary/50 text-primary hover:bg-primary/10 text-[10px] tracking-widest uppercase transition-colors"
            >
              {flipkartLabel || "Find on Flipkart"} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {!permalink && (
            <span className="text-center text-xs text-muted-foreground py-2">
              Online purchase details coming soon
            </span>
          )}
          {!isInStock && (
            <span className="text-center text-[10px] text-amber-200 uppercase tracking-wider">
              Currently unavailable
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
