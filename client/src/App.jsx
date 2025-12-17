import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient.js";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster.jsx";
import { TooltipProvider } from "@/components/ui/tooltip.jsx";
import { ThemeProvider } from "@/components/ThemeProvider.jsx";
import "./lib/i18n.js";

import LandingPage from "@/pages/LandingPage.jsx";
import LanguageRedirect from "@/pages/LanguageRedirect.jsx";
import ProductCatalog from "@/pages/ProductCatalog.jsx";
import NotFound from "@/pages/not-found.jsx";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LanguageRedirect} />
      <Route path="/en">
        <LandingPage lang="en" />
      </Route>
      <Route path="/pl">
        <LandingPage lang="pl" />
      </Route>
      <Route path="/en/catalog">
        <ProductCatalog />
      </Route>
      <Route path="/pl/catalog">
        <ProductCatalog />
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
