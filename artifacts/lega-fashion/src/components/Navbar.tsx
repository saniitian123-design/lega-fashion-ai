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
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-[#b99542]/25 bg-[#080706]/95 backdrop-blur-xl">
      <div className="hidden border-b border-[#b99542]/15 bg-[#100e0b] sm:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2 text-[9px] uppercase tracking-[0.17em] text-white/50">
          <span>A BharatGlobalX brand</span>
          <span aria-hidden="true" className="hidden text-[#d8b65f] sm:inline"> </span>
          <a href="mailto:care@legafashion.com" className="transition hover:text-[#e3c56d]">care@legafashion.com</a>
        </div>
      </div>

      <div className={`mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 transition-all duration-300 sm:px-6 ${scrolled ? "py-2" : "py-3 sm:py-4"}`}>
        <Link href="/">
          <img
            src="/images/lega-original-logo.webp"
            alt="LEGA — Live Everyday With Glamour And Authenticity"
            className="h-11 w-auto max-w-[112px] cursor-pointer object-contain sm:h-14 sm:max-w-[140px]"
          />
        </Link>

        <div className="hidden items-center gap-4 xl:flex 2xl:gap-5">
          {navigation.map((item) => (
            <NavLink key={item.href} href={item.href}>{item.label}</NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/ai-stylist">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-[#d8b65f] hover:bg-[#b99542]/10" title="LEGA AI Stylist">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </Link>
          <a href={storeCartUrl} aria-label="Open LEGA shopping cart" title="Shopping bag" className="inline-flex h-9 w-9 items-center justify-center text-[#d8b65f] transition hover:bg-[#b99542]/10 sm:h-10 sm:w-10">
            <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
          </a>
          <Link href="/membership">
            <Button variant="outline" className="hidden h-9 border-[#b99542]/50 px-3 text-[9px] uppercase tracking-[0.15em] text-[#d8b65f] hover:bg-[#b99542]/10 sm:flex">
              <Diamond className="mr-2 h-3.5 w-3.5" /> VIP
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="h-9 w-9 text-[#e9dfca] hover:text-[#d8b65f] xl:hidden" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#b99542]/20 bg-[#090807] px-5 py-4 xl:hidden">
          <div className="grid grid-cols-2 gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                <span onClick={() => setMobileOpen(false)} className="block cursor-pointer border-b border-white/5 py-3 text-[10px] uppercase tracking-[0.16em] text-white/75 transition hover:text-[#d8b65f]">{item.label}</span>
              </Link>
            ))}
            <a href={storeCartUrl} className="col-span-2 py-3 text-[10px] uppercase tracking-[0.16em] text-[#d8b65f]">Shopping Bag / Checkout</a>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href}>
      <span className="group relative cursor-pointer whitespace-nowrap text-[10px] uppercase tracking-[0.14em] text-white/65 transition hover:text-[#e3c56d] 2xl:text-[11px]">
        {children}
        <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#d8b65f] transition-all duration-300 group-hover:w-full" />
      </span>
    </Link>
  );
}
