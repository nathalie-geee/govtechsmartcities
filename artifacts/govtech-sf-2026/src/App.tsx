import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import PageLayout from "@/components/layout/PageLayout";

import Home from "@/pages/home";
import About from "@/pages/about";
import Programme from "@/pages/programme";
import Keynotes from "@/pages/keynotes";
import ConferenceElements from "@/pages/conference-elements";
import Tickets from "@/pages/tickets";
import Register from "@/pages/register";
import Sponsorship from "@/pages/sponsorship";
import Exhibition from "@/pages/exhibition";
import Volunteer from "@/pages/volunteer";
import Accommodation from "@/pages/accommodation";
import Location from "@/pages/location";
import FAQ from "@/pages/faq";
import CallForSpeakers from "@/pages/call-for-speakers";
import CodeOfConduct from "@/pages/code-of-conduct";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import NotFound from "@/pages/not-found";
import AdminPortal from "@/pages/admin/index";

const queryClient = new QueryClient();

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
            <Route path="/programme" component={Programme} />
            <Route path="/keynotes" component={Keynotes} />
            <Route path="/conference-elements" component={ConferenceElements} />
            <Route path="/tickets" component={Tickets} />
            <Route path="/register" component={Register} />
            <Route path="/sponsorship" component={Sponsorship} />
            <Route path="/exhibition" component={Exhibition} />
            <Route path="/volunteer" component={Volunteer} />
            <Route path="/accommodation" component={Accommodation} />
            <Route path="/location" component={Location} />
            <Route path="/faq" component={FAQ} />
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
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
