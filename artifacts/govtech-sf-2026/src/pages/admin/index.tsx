import { useEffect } from "react";
import { useLocation, Switch, Route } from "wouter";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import AdminLogin from "./login";
import AdminLayout from "./layout";
import AdminDashboard from "./dashboard";
import AdminRegistrations from "./registrations";
import AdminSponsorships from "./sponsorships";
import AdminLogistics from "./logistics";

export default function AdminPortal() {
  const { isAdmin, login, logout } = useAdminAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAdmin === false) {
      // stay on /admin to show login
    } else if (isAdmin === true) {
      // already authed, do nothing (Switch handles routing)
    }
  }, [isAdmin]);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return <AdminLogin onSuccess={() => setLocation("/admin/dashboard")} />;
  }

  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin" component={() => { setLocation("/admin/dashboard"); return null; }} />
        <Route path="/admin/dashboard" component={AdminDashboard} />
        <Route path="/admin/registrations" component={AdminRegistrations} />
        <Route path="/admin/sponsorships" component={AdminSponsorships} />
        <Route path="/admin/logistics" component={AdminLogistics} />
      </Switch>
    </AdminLayout>
  );
}
