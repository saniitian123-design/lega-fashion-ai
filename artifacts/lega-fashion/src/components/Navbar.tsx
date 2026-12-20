import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Menu, Sparkles, Diamond, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storeCartUrl } from "@/lib/woocommerce";

const navigation = [
  { href: "/collections", label: "Collections" },
  { href: "/studio", label: "Studio" },
  { href: "/shoes", label: "Shoes" },
  { href: "/bags", label: "Bags" },
  { href: "/dresses", label: "Dresses" },
  { href: "/indian-wear", label: "Indian Wear" },
  { href: "/bridal", label: "Bridal" },
  { href: "/limited", label: "Limited" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-primary/20 py-3"
          : "bg-black/20 backdrop-blur-sm border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between gap-4">
        <Link href="/">
          <img
            src="/images/lega-original-logo.webp"
            alt="LEGA — Live Everyday With Glamour And Authenticity"
            className="h-12 sm:h-14 w-auto max-w-[132px] object-contain cursor-pointer"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navigation.map((item) => (
            <NavLink key={item.href} href={item.href}>{item.label}</NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/ai-stylist">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10" title="LEGA AI Stylist">
              <Sparkles className="w-5 h-5" />
            </Button>
          </Link>
          <a
            href={storeCartUrl}
            aria-label="Open LEGA shopping cart"
            title="Shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center text-primary hover:bg-primary/10 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </a>
          <Link href="/membership">
            <Button variant="outline" className="hidden sm:flex border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground">
              <Diamond className="w-4 h-4 mr-2" /> VIP
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground hover:text-primary"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-primary/20 bg-background/95 backdrop-blur-md px-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <span onClick={() => setMobileOpen(false)} className="block py-2 text-xs tracking-widest uppercase text-foreground hover:text-primary">
                  {item.label}
                </span>
              </Link>
            ))}
            <a href={storeCartUrl} className="col-span-2 py-2 text-xs tracking-widest uppercase text-primary">
              Shopping Bag / Checkout
            </a>
          </div>
        </div>
      )}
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
