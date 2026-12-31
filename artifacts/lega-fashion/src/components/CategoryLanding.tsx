import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

type CategoryLandingProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  note?: string;
};

export function CategoryLanding({ eyebrow, title, description, image, imageAlt, note }: CategoryLandingProps) {
  const enquiryUrl = "https://wa.me/918420446661?text=" + encodeURIComponent("Hello LEGA, I would like to enquire about " + title + ".");
  return (
    <main className="min-h-screen bg-background pt-28 pb-20">
      <section className="container mx-auto px-5 sm:px-8">
        <div className="grid min-h-[65vh] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="order-2 lg:order-1">
            <p className="mb-5 text-xs tracking-[0.3em] uppercase text-primary">{eyebrow}</p>
            <h1 className="mb-6 font-serif text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mb-8 max-w-xl text-base leading-8 text-muted-foreground">{description}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">
                <Button className="h-13 w-full rounded-none bg-primary px-7 text-primary-foreground tracking-widest uppercase sm:w-auto">
                  <MessageCircle className="mr-2 h-4 w-4" /> Enquire on WhatsApp
                </Button>
              </a>
              <Link href="/contact">
                <a>
                  <Button variant="outline" className="h-13 w-full rounded-none border-primary/50 px-7 text-primary tracking-widest uppercase sm:w-auto">
                    Contact LEGA <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </Link>
            </div>
            <p className="mt-8 max-w-lg border-l border-primary/40 pl-4 text-xs leading-6 text-muted-foreground">
              {note || "Our team can help with current availability, pricing, sizes and personalised requests. Product details are confirmed directly before an order is placed."}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }} className="order-1 relative aspect-[4/5] overflow-hidden border border-primary/20 lg:order-2">
            <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.28em] uppercase text-white/90">LEGA · Live with authenticity</span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
