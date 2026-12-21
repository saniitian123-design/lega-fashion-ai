import { Link } from "wouter";
import { SiInstagram, SiFacebook } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10 pt-20 pb-10 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/">
              <img
                src="/images/lega-original-logo.webp"
                alt="LEGA — Live Everyday With Glamour And Authenticity"
                className="h-20 w-auto max-w-[180px] object-contain cursor-pointer"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Live Everyday With Glamour And Authenticity. The future of luxury fashion infused with artificial intelligence.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/legafashion__/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/17bZqn2gyi/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <SiFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-wider text-foreground">Discover</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/about">About LEGA</FooterLink></li>
              <li><FooterLink href="/studio">AI Fashion Studio</FooterLink></li>
              <li><FooterLink href="/virtual-tryon">Virtual Try-On</FooterLink></li>
              <li><FooterLink href="/membership">VIP Membership</FooterLink></li>
              <li><FooterLink href="/ai-stylist">AI Stylist</FooterLink></li>
            </ul>
          </div>

          {/* Collections */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-wider text-foreground">Collections</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/dresses">Luxury Dresses</FooterLink></li>
              <li><FooterLink href="/indian-wear">Indian Wear</FooterLink></li>
              <li><FooterLink href="/shoes">Designer Shoes</FooterLink></li>
              <li><FooterLink href="/bags">Premium Bags</FooterLink></li>
              <li><FooterLink href="/bridal">Bridal Elegance</FooterLink></li>
              <li><FooterLink href="/limited">Limited Edition</FooterLink></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="font-serif text-xl tracking-wider text-foreground">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>B-220, CR Park</li>
              <li>New Delhi-110019</li>
              <li>Care@legafashion.com</li>
              <li>8420446661, 8240054247</li>
            </ul>
            
            <div className="pt-4 space-y-3">
              <h5 className="text-sm font-medium tracking-wider uppercase text-foreground">Join The LEGA World</h5>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-secondary/50 border-primary/30 focus-visible:ring-primary/50 placeholder:text-muted-foreground"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Join
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs tracking-wider uppercase">
            © 2025 LEGA Fashion. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}>
      <span className="text-muted-foreground hover:text-primary transition-colors text-sm cursor-pointer relative group inline-block">
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
      </span>
    </Link>
  );
}
