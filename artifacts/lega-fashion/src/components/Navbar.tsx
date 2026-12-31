import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Menu, Sparkles, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-primary/20 py-2"
          : "bg-transparent border-transparent py-3"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link href="/">
          <span className="flex items-center cursor-pointer group" aria-label="LEGA Fashion home">
            <img
              src="/images/lega-logo.svg"
              alt="LEGA — Live Everyday With Glamour And Authenticity"
              className="h-[76px] w-[76px] sm:h-24 sm:w-24 object-contain transition-transform duration-300 group-hover:scale-105"
              fetchPriority="high"
            />
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          <NavLink href="/collections">Collections</NavLink>
          <NavLink href="/studio">Studio</NavLink>
          <NavLink href="/shoes">Shoes</NavLink>
          <NavLink href="/bags">Bags</NavLink>
          <NavLink href="/dresses">Dresses</NavLink>
          <NavLink href="/bridal">Bridal</NavLink>
          <NavLink href="/limited">Limited</NavLink>
          <NavLink href="/about">About</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/ai-stylist">
            <Button variant="ghost" size="icon" className="text-primary hover:text-primary hover:bg-primary/10 transition-colors">
              <Sparkles className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/membership">
            <Button variant="outline" className="hidden sm:flex border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              <Diamond className="w-4 h-4 mr-2" />
              VIP
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden text-foreground hover:text-primary" aria-label="Open navigation menu">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}>
      <span className="text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors cursor-pointer relative group">
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
      </span>
    </Link>
  );
}
