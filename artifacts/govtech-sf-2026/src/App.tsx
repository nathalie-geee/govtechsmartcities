import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { initGA, trackPageView, trackEvent } from "@/lib/ga";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageLayout from "@/components/layout/PageLayout";

import Home from "@/pages/home";
import About from "@/pages/about";
import Keynotes from "@/pages/keynotes";
import Program from "@/pages/program";
import ConferenceElements from "@/pages/conference-elements";
import Tickets from "@/pages/tickets";
import Sponsorship from "@/pages/sponsorship";
import Volunteer from "@/pages/volunteer";
import Accommodation from "@/pages/accommodation";
import Location from "@/pages/location";
import CallForSpeakers from "@/pages/call-for-speakers";
import CodeOfConduct from "@/pages/code-of-conduct";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import NotFound from "@/pages/not-found";
import AdminPortal from "@/pages/admin/index";

const queryClient = new QueryClient();

function AnalyticsTracker() {
  const [location] = useLocation();
  useEffect(() => {
    initGA();
    // Track "Pre-Registration" clicks anywhere on the site via one delegated listener.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href*='#pre-register']");
      if (anchor) trackEvent("registration_click", { location: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    trackPageView(location);
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      {/* Admin portal — no public PageLayout */}
      <Route path="/admin" component={AdminPortal} />
      <Route path="/admin/:rest*" component={AdminPortal} />

      {/* Public site */}
      <Route>
        <PageLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/keynotes" component={Keynotes} />
            <Route path="/program" component={Program} />
            <Route path="/conference-elements" component={ConferenceElements} />
            <Route path="/tickets" component={Tickets} />
            <Route path="/sponsorship" component={Sponsorship} />
            <Route path="/volunteer" component={Volunteer} />
            <Route path="/accommodation" component={Accommodation} />
            <Route path="/location" component={Location} />
            <Route path="/call-for-speakers" component={CallForSpeakers} />
            <Route path="/code-of-conduct" component={CodeOfConduct} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/terms" component={Terms} />
            <Route component={NotFound} />
          </Switch>
        </PageLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AnalyticsTracker />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
