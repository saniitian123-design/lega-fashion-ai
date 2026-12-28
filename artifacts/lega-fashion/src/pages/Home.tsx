import { useEffect } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoldParticles } from "@/components/GoldParticles";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const marqueeValues = [
    "Luxury", "Authenticity", "Confidence", "Premium Craftsmanship", 
    "AI Innovation", "Personalization", "Elegance", "Timeless Design"
  ];

  const modelStories = [
    {
      image: "/images/lega-model-1.webp",
      alt: "LEGA floral dress editorial",
      title: "The Floral Edit",
      description: "Soft florals and effortless elegance",
      href: "/dresses",
    },
    {
      image: "/images/lega-model-3.webp",
      alt: "LEGA outdoor styling in pale blue",
      title: "The Garden Edit",
      description: "Fresh looks with a relaxed spirit",
      href: "/dresses",
    },
    {
      image: "/images/lega-model-5.webp",
      alt: "LEGA outdoor casual styling",
      title: "Casual Signature",
      description: "Easy style, the LEGA way",
      href: "/collections",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* LEGA Editorial Hero — model portrait is the primary visual */}
      <section className="relative min-h-screen w-full overflow-hidden bg-[#080706] pt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid min-h-[78vh] grid-cols-1 overflow-hidden border border-primary/20 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="relative min-h-[62vh] overflow-hidden bg-secondary lg:min-h-[78vh]"
            >
              <img
                src="/images/lega-model-1.webp"
                alt="LEGA fashion model wearing a floral dress"
                className="absolute inset-0 h-full w-full object-cover object-[center_24%] [image-rendering:auto]"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
              <div className="absolute bottom-6 left-6 z-10">
                <span className="text-[10px] uppercase tracking-[0.32em] text-white/90">
                  The LEGA Woman
                </span>
              </div>
            </motion.div>

            <div className="relative flex flex-col items-center justify-center px-7 py-16 text-center md:px-14 lg:px-16">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12),transparent_58%)]" />
              <GoldParticles />
              <div className="relative z-10 flex max-w-xl flex-col items-center">
                <span className="mb-5 text-[10px] uppercase tracking-[0.34em] text-primary">
                  Fashion that defines you
                </span>
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="mb-5 font-serif text-6xl font-bold tracking-[0.12em] text-primary md:text-8xl"
                  style={{ textShadow: "0 0 36px rgba(212, 175, 55, 0.28)" }}
                >
                  LEGA
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2 }}
                  className="mb-5 font-serif text-xl italic leading-relaxed text-foreground md:text-2xl"
                >
                  Live Everyday With Glamour And Authenticity
                </motion.p>
                <p className="mb-10 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Bags · Shoes · Dresses · Indian Wear
                </p>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.45 }}
                  className="flex w-full flex-col justify-center gap-4 sm:flex-row"
                >
                  <Link href="/collections">
                    <Button size="lg" className="h-14 w-full rounded-none bg-primary px-8 text-xs tracking-[0.16em] text-primary-foreground hover:bg-primary/90 sm:w-auto">
                      Enter The LEGA World
                    </Button>
                  </Link>
                  <Link href="/studio">
                    <Button variant="outline" size="lg" className="h-14 w-full rounded-none border-primary px-8 text-xs tracking-[0.16em] text-primary hover:bg-primary/10 sm:w-auto">
                      Design Your Style With AI
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px border-x border-b border-primary/15 bg-primary/15 sm:grid-cols-4">
            <div className="bg-[#0a0908] px-3 py-5 text-center">
              <span className="block font-serif text-lg text-primary">Bags</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Statement pieces</span>
            </div>
            <div className="bg-[#0a0908] px-3 py-5 text-center">
              <span className="block font-serif text-lg text-primary">Shoes</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Distinctive steps</span>
            </div>
            <div className="bg-[#0a0908] px-3 py-5 text-center">
              <span className="block font-serif text-lg text-primary">Dresses</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-muted-foreground">The modern edit</span>
            </div>
            <div className="bg-[#0a0908] px-3 py-5 text-center">
              <span className="block font-serif text-lg text-primary">Indian Wear</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Occasion dressing</span>
            </div>
          </div>
          <div className="py-7 text-center">
            <span className="text-[10px] uppercase tracking-[0.34em] text-primary/65">
              Discover the LEGA collection
            </span>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Curated Elegance</h2>
              <p className="text-muted-foreground max-w-lg">Discover pieces crafted with precision, designed to elevate your everyday authenticity.</p>
            </div>
            <Link href="/collections">
              <Button variant="ghost" className="text-primary hover:bg-primary/10 hidden md:flex items-center gap-2 tracking-widest uppercase text-xs">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            <FeaturedCard 
              title="Dresses" 
              image="/images/dress-featured.png" 
              href="/dresses"
              delay={0}
            />
            <FeaturedCard 
              title="Shoes" 
              image="/images/shoes-featured.png" 
              href="/shoes"
              delay={0.2}
            />
            <FeaturedCard 
              title="Bags" 
              image="/images/bags-featured.png" 
              href="/bags"
              delay={0.4}
            />
            <FeaturedCard
              title="Indian Wear"
              image="/images/bridal-hero.png"
              href="/indian-wear"
              delay={0.6}
            />
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <Link href="/collections">
              <Button variant="outline" className="border-primary/50 text-primary w-full tracking-widest uppercase text-xs h-12 rounded-none">
                View All Collections
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* LEGA Model Lookbook */}
      <section className="py-24 md:py-28 bg-card/30 border-y border-primary/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="block text-primary text-xs uppercase tracking-[0.28em] mb-4">
                The LEGA Lookbook
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
                Style in Every Moment
              </h2>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Discover the LEGA mood — from everyday florals and relaxed outdoor looks
                to graceful occasion styling.
              </p>
            </div>
            <Link href="/collections">
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 tracking-widest uppercase text-xs h-12 rounded-none">
                Explore Collections <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {modelStories.map((story, index) => (
              <motion.div
                key={story.image}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <Link href={story.href}>
                  <div className="group h-full overflow-hidden border border-primary/15 bg-background hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="aspect-[4/5] overflow-hidden bg-secondary">
                      <img
                        src={story.image}
                        alt={story.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 md:p-5">
                      <h3 className="font-serif text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">
                        {story.title}
                      </h3>
                      <p className="mt-2 text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {story.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Studio Teaser */}
      <section className="py-32 relative border-y border-primary/10 bg-secondary/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />
        <div className="container mx-auto px-6 text-center max-w-3xl relative z-10">
          <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase mb-4 block">The Future Of Fashion</span>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground mb-8">Experience AI-Powered Design</h2>
          <p className="text-muted-foreground text-lg mb-10">
            Step into our virtual atelier. Describe your dream outfit, customize every detail, and let our AI bring your vision to life before it's meticulously crafted for you.
          </p>
          <Link href="/studio">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 text-sm tracking-widest uppercase rounded-none shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              Enter The Studio
            </Button>
          </Link>
        </div>
      </section>

      {/* Price Tiers */}
      <section className="py-32 container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">Luxury For Every Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Three distinct collections designed to accompany you through every stage of your style evolution.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <TierCard 
            title="LOW LUXURY" 
            subtitle="Affordable Premium"
            desc="Accessible elegance for the modern everyday wardrobe. Premium materials with subtle design notes."
            color="border-white/10"
            glow="rgba(255,255,255,0.05)"
          />
          <TierCard 
            title="MID LUXURY" 
            subtitle="Elite Collection"
            desc="The core LEGA experience. Distinctive silhouettes, advanced fabrics, and unmistakable presence."
            color="border-primary/40"
            glow="rgba(212,175,55,0.15)"
            featured
          />
          <TierCard 
            title="HIGH LUXURY" 
            subtitle="Ultra Premium Designer"
            desc="Our most exclusive pieces. Haute couture craftsmanship, rare materials, and visionary design."
            color="border-primary"
            glow="rgba(212,175,55,0.3)"
          />
        </div>
      </section>

      {/* Marquee */}
      <div className="py-8 bg-primary text-primary-foreground overflow-hidden flex border-y border-primary/50">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {[...marqueeValues, ...marqueeValues].map((val, i) => (
            <div key={i} className="flex items-center">
              <span className="text-lg md:text-2xl font-serif tracking-wider uppercase px-8">{val}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/50 mx-4"></span>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
}

function FeaturedCard({ title, image, href, delay }: { title: string, image: string, href: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
    >
      <Link href={href}>
        <div className="group relative aspect-[3/4] overflow-hidden bg-secondary border border-border hover:border-primary/50 transition-colors cursor-pointer">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-110 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
            <h3 className="font-serif text-3xl text-foreground group-hover:text-primary transition-colors">{title}</h3>
            <span className="text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ArrowRight className="w-6 h-6" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function TierCard({ title, subtitle, desc, color, glow, featured = false }: any) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`relative p-10 border ${color} bg-card flex flex-col items-center text-center transition-all duration-500`}
      style={{ boxShadow: featured ? `0 0 40px ${glow}` : 'none' }}
    >
      {featured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-[10px] tracking-widest uppercase font-bold">
          Signature
        </div>
      )}
      <h3 className="text-sm text-primary tracking-[0.2em] mb-2">{title}</h3>
      <h4 className="font-serif text-2xl text-foreground mb-6">{subtitle}</h4>
      <div className={`w-12 h-[1px] bg-primary/30 mb-6`} />
      <p className="text-muted-foreground text-sm leading-relaxed mb-8">{desc}</p>
      <Button variant={featured ? "default" : "outline"} className={`mt-auto w-full rounded-none ${featured ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border-primary/50 text-primary hover:bg-primary/10'}`}>
        Explore Tier
      </Button>
    </motion.div>
  );
}
