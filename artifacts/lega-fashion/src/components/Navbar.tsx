import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, Sparkles, Diamond, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  ["/collections", "Collections"],
  ["/studio", "Studio"],
  ["/shoes", "Shoes"],
  ["/bags", "Bags"],
  ["/dresses", "Dresses"],
  ["/bridal", "Bridal"],
  ["/limited", "Limited"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-background/95 backdrop-blur-xl border-primary/20 py-1"
          : "bg-black/15 backdrop-blur-[2px] border-transparent py-2"
      }`}>
        <div className="container mx-auto px-4 sm:px-6 flex min-h-[76px] items-center justify-between gap-3">
          <Link href="/">
            <span className="flex shrink-0 items-center" aria-label="LEGA Fashion home">
              <img
                src="/images/lega-logo.svg"
                alt="LEGA — official gold monogram and wordmark"
                className="h-[68px] w-[68px] sm:h-[78px] sm:w-[78px] object-contain"
                width="78"
                height="78"
                fetchPriority="high"
              />
            </span>
          </Link>

          <div className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {links.map(([href, label]) => <NavLink key={href} href={href}>{label}</NavLink>)}
          </div>

          <div className="flex items-center gap-1 sm:gap-3">
            <Link href="/ai-stylist">
              <a aria-label="Open LEGA AI Stylist">
                <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                  <Sparkles className="w-5 h-5" />
                </Button>
              </span>
            </Link>
            <Link href="/membership">
              <span className="hidden sm:block">
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">
                  <Diamond className="w-4 h-4 mr-2" /> VIP
                </Button>
              </span>
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="xl:hidden text-foreground hover:text-primary"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="lega-mobile-navigation"
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div id="lega-mobile-navigation" className="fixed inset-x-0 top-[78px] bottom-0 z-40 overflow-y-auto border-t border-primary/20 bg-background/98 backdrop-blur-xl xl:hidden">
          <div className="container mx-auto max-w-xl px-6 py-8">
            <p className="mb-5 text-[10px] tracking-[0.3em] uppercase text-primary">Discover LEGA</p>
            <div className="grid grid-cols-2 gap-x-6">
              {links.map(([href, label]) => (
                <Link key={href} href={href}>
                  <span onClick={() => setMenuOpen(false)} className="block border-b border-primary/10 py-4 font-serif text-xl text-foreground hover:text-primary transition-colors">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
            <Link href="/membership">
              <span onClick={() => setMenuOpen(false)} className="mt-8 block">
                <Button className="w-full h-12 bg-primary text-primary-foreground tracking-widest uppercase">Explore VIP Membership</Button>
              </a>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}>
      <span className="text-[11px] 2xl:text-xs tracking-[0.16em] uppercase text-muted-foreground hover:text-primary transition-colors relative group whitespace-nowrap">
        {children}
        <span className="absolute -bottom-2 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
      </span>
    </Link>
  );
}
