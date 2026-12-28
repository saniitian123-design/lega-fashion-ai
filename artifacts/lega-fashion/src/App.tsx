import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingAI } from "@/components/FloatingAI";
import { LuxuryCursor } from "@/components/LuxuryCursor";

import Home from "@/pages/Home";
import Collections from "@/pages/Collections";
import Studio from "@/pages/Studio";
import VirtualTryon from "@/pages/VirtualTryon";
import Shoes from "@/pages/Shoes";
import Bags from "@/pages/Bags";
import Dresses from "@/pages/Dresses";
import IndianWear from "@/pages/IndianWear";
import Bridal from "@/pages/Bridal";
import Limited from "@/pages/Limited";
import AIStylist from "@/pages/AIStylist";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Membership from "@/pages/Membership";
import AdminCatalog from "@/pages/AdminCatalog";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  const isPrivateCatalogue = location === "/admin/catalog";

  return (
    <div className="flex flex-col min-h-[100dvh]">
      {!isPrivateCatalogue && <Navbar />}
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/admin/catalog" component={AdminCatalog} />
          <Route path="/collections" component={Collections} />
          <Route path="/studio" component={Studio} />
          <Route path="/virtual-tryon" component={VirtualTryon} />
          <Route path="/shoes" component={Shoes} />
          <Route path="/bags" component={Bags} />
          <Route path="/dresses" component={Dresses} />
          <Route path="/indian-wear" component={IndianWear} />
          <Route path="/bridal" component={Bridal} />
          <Route path="/limited" component={Limited} />
          <Route path="/ai-stylist" component={AIStylist} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/membership" component={Membership} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {!isPrivateCatalogue && <Footer />}
      {!isPrivateCatalogue && <FloatingAI />}
      {!isPrivateCatalogue && <LuxuryCursor />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
