import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { LayoutDashboard, Users, Building2, Wrench, LogOut, Menu, X, ShieldCheck, Mic, Mail, Link2, BarChart3 } from "lucide-react";
import logoPath from "@assets/GovTechSmartCities_LOGO_1_1782278443923.png";

const navItems = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/registrations", label: "Registrations", icon: Users },
  { path: "/admin/sponsorships", label: "Sponsorships", icon: Building2 },
  { path: "/admin/speaker-proposals", label: "Speaker Proposals", icon: Mic },
  { path: "/admin/subscribers", label: "Subscribers", icon: Mail },
  { path: "/admin/logistics", label: "Logistics", icon: Wrench },
  { path: "/admin/utm-builder", label: "UTM Link Builder", icon: Link2 },
  { path: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout } = useAdminAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-56 bg-[#0A1F44] flex flex-col transform transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:relative md:flex`}>
        <div className="p-4 border-b border-white/10">
          <img src={logoPath} alt="GovTech SF" className="h-8 brightness-0 invert mb-1" />
          <div className="flex items-center gap-1.5 text-white/40 text-xs">
            <ShieldCheck size={11} />
            <span>Admin Portal</span>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link key={path} href={path}>
              <a
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location === path ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`}
              >
                <Icon size={16} />
                {label}
              </a>
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 w-full transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-border px-4 h-14 flex items-center gap-3 md:hidden">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-slate-100">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <span className="font-bold text-[#0A1F44]">Admin</span>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
