import { useLocation, Switch, Route } from "wouter";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import AdminLogin from "./login";
import AdminLayout from "./layout";
import AdminDashboard from "./dashboard";
import AdminRegistrations from "./registrations";
import AdminSponsorships from "./sponsorships";
import AdminSpeakerProposals from "./speaker-proposals";
import AdminSubscribers from "./subscribers";
import AdminLogistics from "./logistics";
import AdminUtmBuilder from "./utm-builder";
import AdminAnalytics from "./analytics";

export default function AdminPortal() {
  const { isAdmin, check } = useAdminAuth();
  const [location, setLocation] = useLocation();

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <AdminLogin
        onSuccess={async () => {
          await check();
          setLocation("/admin/dashboard");
        }}
      />
    );
  }

  if (location === "/admin") {
    setLocation("/admin/dashboard");
    return null;
  }

  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/admin/registrations" component={AdminRegistrations} />
        <Route path="/admin/sponsorships" component={AdminSponsorships} />
        <Route path="/admin/speaker-proposals" component={AdminSpeakerProposals} />
        <Route path="/admin/subscribers" component={AdminSubscribers} />
        <Route path="/admin/logistics" component={AdminLogistics} />
        <Route path="/admin/utm-builder" component={AdminUtmBuilder} />
        <Route path="/admin/analytics" component={AdminAnalytics} />
      </Switch>
    </AdminLayout>
  );
}
