import { useEffect, useState } from "react";
import { Users, Building2, Wrench, TrendingUp, RefreshCw, Mic, Mail } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface Stats {
  registrations: number;
  sponsorships: number;
  logistics: number;
  speakerProposals: number;
  subscribers: number;
  byParticipation: { type: string; count: number }[];
  byTier: { tier: string; count: number }[];
  recentRegistrations: any[];
}

const PARTICIPATION_LABELS: Record<string, string> = {
  "general-admission": "General Admission",
  "sponsor": "Sponsor",
  "vendor-booth": "Vendor Booth",
  "workshop": "Workshop",
  "hackathon": "Hackathon",
  "volunteer": "Volunteer",
  "other": "Other",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch(`${BASE}/api/admin/stats`, { credentials: "include" });
    if (res.ok) setStats(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#0A1F44]">Dashboard</h1>
          <p className="text-muted-foreground text-sm">GovTech SF 2026 — Event Overview</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-slate-50 transition-colors">
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: "Total Registrations", value: stats?.registrations ?? 0, icon: Users, color: "text-[#005A9E]", bg: "bg-[#005A9E]/10" },
          { label: "Sponsorship Applications", value: stats?.sponsorships ?? 0, icon: Building2, color: "text-[#008C95]", bg: "bg-[#008C95]/10" },
          { label: "Speaker Proposals", value: stats?.speakerProposals ?? 0, icon: Mic, color: "text-[#0A1F44]", bg: "bg-[#0A1F44]/10" },
          { label: "Email Subscribers", value: stats?.subscribers ?? 0, icon: Mail, color: "text-[#8CC63F]", bg: "bg-[#8CC63F]/10" },
          { label: "Logistics Items", value: stats?.logistics ?? 0, icon: Wrench, color: "text-[#3FAE49]", bg: "bg-[#3FAE49]/10" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="border-0 shadow-sm">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={22} className={color} />
              </div>
              <div>
                <div className="text-3xl font-black text-[#0A1F44]">{loading ? "—" : value}</div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Registrations by type */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <h2 className="font-bold text-[#0A1F44] mb-4 flex items-center gap-2"><TrendingUp size={16} /> Registrations by Type</h2>
            {loading ? (
              <div className="space-y-2">{[...Array(4)].map((_, i) => <div key={i} className="h-6 bg-slate-100 rounded animate-pulse" />)}</div>
            ) : stats?.byParticipation.length ? (
              <div className="space-y-3">
                {stats.byParticipation.map(({ type, count }) => {
                  const total = stats.registrations || 1;
                  const pct = Math.round((Number(count) / total) * 100);
                  return (
                    <div key={type}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{PARTICIPATION_LABELS[type] ?? type}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#005A9E] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-4">No registrations yet</p>
            )}
          </CardContent>
        </Card>

        {/* Sponsorships by tier */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <h2 className="font-bold text-[#0A1F44] mb-4 flex items-center gap-2"><Building2 size={16} /> Sponsorships by Tier</h2>
            {loading ? (
              <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-6 bg-slate-100 rounded animate-pulse" />)}</div>
            ) : stats?.byTier.length ? (
              <div className="space-y-3">
                {stats.byTier.map(({ tier, count }) => {
                  const total = stats.sponsorships || 1;
                  const pct = Math.round((Number(count) / total) * 100);
                  return (
                    <div key={tier}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium capitalize">{tier.replace(/-/g, " ")}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#008C95] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-4">No applications yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent registrations */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-5">
          <h2 className="font-bold text-[#0A1F44] mb-4">Recent Registrations</h2>
          {loading ? (
            <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />)}</div>
          ) : stats?.recentRegistrations.length ? (
            <div className="space-y-2">
              {stats.recentRegistrations.map((r: any) => (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 text-sm">
                  <div>
                    <span className="font-semibold text-[#0A1F44]">{r.firstName} {r.lastName}</span>
                    <span className="text-muted-foreground ml-2">{r.organization}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs bg-white border border-border px-2 py-0.5 rounded-full capitalize">
                      {PARTICIPATION_LABELS[r.participationType] ?? r.participationType}
                    </span>
                    <span className="text-xs text-muted-foreground hidden sm:block">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-sm text-center py-4">No registrations yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
