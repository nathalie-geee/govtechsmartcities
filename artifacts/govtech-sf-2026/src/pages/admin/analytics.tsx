import { useCallback, useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BarChart3,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertCircle,
  Settings2,
} from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface Cards {
  activeUsers: number;
  sessions: number;
  views: number;
  registrationClicks: number;
  sponsorInquiries: number;
  newsletterSignups: number;
  contactSubmissions: number;
}

interface TableRow {
  dimensions: string[];
  metrics: number[];
}

interface AnalyticsResponse {
  configured: boolean;
  dateRange?: { startDate: string; endDate: string };
  previousRange?: { startDate: string; endDate: string };
  current?: Cards;
  previous?: Cards;
  tables?: {
    sessionsBySourceMedium: TableRow[];
    usersByCampaign: TableRow[];
    keyEventsByCampaign: TableRow[];
    topLandingPages: TableRow[];
    topEvents: TableRow[];
    usersByCountry: TableRow[];
    usersByDevice: TableRow[];
  };
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

function DeltaBadge({ current, previous }: { current: number; previous: number }) {
  if (previous === 0 && current === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
        <Minus size={12} /> —
      </span>
    );
  }
  if (previous === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
        <TrendingUp size={12} /> New
      </span>
    );
  }
  const pct = Math.round(((current - previous) / previous) * 100);
  if (pct === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
        <Minus size={12} /> 0%
      </span>
    );
  }
  const up = pct > 0;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${up ? "text-emerald-600" : "text-red-600"}`}>
      {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {up ? "+" : ""}
      {pct}%
    </span>
  );
}

function DataTable({
  title,
  headers,
  rows,
  formatDimension,
}: {
  title: string;
  headers: string[];
  rows: TableRow[];
  formatDimension?: (dims: string[]) => string[];
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold text-[#0A1F44]">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">No data for this period.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-muted-foreground border-b border-border">
                  {headers.map((h, i) => (
                    <th key={i} className={`py-2 pr-3 font-medium ${i >= headers.length - 1 ? "text-right" : ""}`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const dims = formatDimension ? formatDimension(row.dimensions) : row.dimensions;
                  return (
                    <tr key={i} className="border-b border-border/40 last:border-0">
                      {dims.map((d, j) => (
                        <td key={j} className="py-2 pr-3 text-[#0A1F44] break-all">
                          {d || "(not set)"}
                        </td>
                      ))}
                      {row.metrics.slice(0, headers.length - dims.length).map((m, j) => (
                        <td key={`m${j}`} className="py-2 pr-3 text-right font-medium tabular-nums">
                          {m.toLocaleString()}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AdminAnalytics() {
  const [startDate, setStartDate] = useState(daysAgo(30));
  const [endDate, setEndDate] = useState(daysAgo(0));
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ startDate, endDate });
      if (source.trim()) params.set("source", source.trim());
      if (medium.trim()) params.set("medium", medium.trim());
      if (campaign.trim()) params.set("campaign", campaign.trim());
      const res = await fetch(`${BASE}/api/admin/analytics?${params.toString()}`, {
        credentials: "include",
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Request failed (${res.status})`);
      }
      setData(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong loading analytics.");
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate, source, medium, campaign]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cards = useMemo(() => {
    if (!data?.current || !data?.previous) return [];
    const c = data.current;
    const p = data.previous;
    return [
      { label: "Active Users", cur: c.activeUsers, prev: p.activeUsers },
      { label: "Sessions", cur: c.sessions, prev: p.sessions },
      { label: "Views", cur: c.views, prev: p.views },
      { label: "Registration Clicks", cur: c.registrationClicks, prev: p.registrationClicks },
      { label: "Sponsor Inquiries", cur: c.sponsorInquiries, prev: p.sponsorInquiries },
      { label: "Newsletter Signups", cur: c.newsletterSignups, prev: p.newsletterSignups },
      { label: "Contact Submissions", cur: c.contactSubmissions, prev: p.contactSubmissions },
    ];
  }, [data]);

  const presets = [
    { label: "7 days", days: 7 },
    { label: "30 days", days: 30 },
    { label: "90 days", days: 90 },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black text-[#0A1F44] flex items-center gap-2">
            <BarChart3 size={22} className="text-primary" /> Analytics
          </h1>
          <p className="text-muted-foreground text-sm">
            Website traffic and campaign performance from Google Analytics
          </p>
        </div>
        <button
          onClick={load}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-slate-50 transition-colors"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
            <div className="space-y-1">
              <Label htmlFor="an-start" className="text-xs">From</Label>
              <Input id="an-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="an-end" className="text-xs">To</Label>
              <Input id="an-end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="an-source" className="text-xs">Source</Label>
              <Input id="an-source" placeholder="e.g. linkedin" value={source} onChange={(e) => setSource(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="an-medium" className="text-xs">Medium</Label>
              <Input id="an-medium" placeholder="e.g. social" value={medium} onChange={(e) => setMedium(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="an-campaign" className="text-xs">Campaign</Label>
              <Input id="an-campaign" placeholder="e.g. early_bird_2026" value={campaign} onChange={(e) => setCampaign(e.target.value)} />
            </div>
            <Button onClick={load} disabled={loading} className="w-full">
              Apply
            </Button>
          </div>
          <div className="flex gap-2 mt-3">
            {presets.map((p) => (
              <button
                key={p.days}
                onClick={() => {
                  setStartDate(daysAgo(p.days));
                  setEndDate(daysAgo(0));
                }}
                className="text-xs px-3 py-1 rounded-full border border-border text-muted-foreground hover:bg-slate-50 transition-colors"
              >
                Last {p.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex items-center justify-center py-24 text-muted-foreground gap-3">
          <div className="w-6 h-6 border-2 border-border border-t-primary rounded-full animate-spin" />
          Loading analytics…
        </div>
      )}

      {!loading && error && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-5 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold mb-1">Couldn't load analytics</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && data && !data.configured && (
        <Card>
          <CardContent className="py-14 text-center">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Settings2 className="text-primary" size={26} />
            </div>
            <h2 className="text-lg font-bold text-[#0A1F44] mb-2">Google Analytics isn't connected yet</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              To activate this dashboard, add the <code className="font-mono">GA4_PROPERTY_ID</code> and{" "}
              <code className="font-mono">GA_SERVICE_ACCOUNT_JSON</code> secrets to the project. Once set, traffic and
              campaign data will appear here automatically.
            </p>
          </CardContent>
        </Card>
      )}

      {!loading && !error && data?.configured && data.current && (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {cards.map((c) => (
              <Card key={c.label}>
                <CardContent className="pt-5">
                  <p className="text-xs text-muted-foreground mb-1">{c.label}</p>
                  <div className="flex items-end justify-between gap-2">
                    <p className="text-2xl font-black text-[#0A1F44] tabular-nums">{c.cur.toLocaleString()}</p>
                    <DeltaBadge current={c.cur} previous={c.prev} />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    vs. {c.prev.toLocaleString()} previous period
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <DataTable
              title="Sessions by Source / Medium"
              headers={["Source / Medium", "Sessions", "Users"]}
              rows={(data.tables?.sessionsBySourceMedium ?? []).map((r) => ({
                dimensions: [`${r.dimensions[0] || "(direct)"} / ${r.dimensions[1] || "(none)"}`],
                metrics: r.metrics,
              }))}
            />
            <DataTable
              title="Users by Campaign"
              headers={["Campaign", "Users", "Sessions"]}
              rows={data.tables?.usersByCampaign ?? []}
            />
            <DataTable
              title="Key Events by Campaign"
              headers={["Campaign", "Event", "Count"]}
              rows={data.tables?.keyEventsByCampaign ?? []}
            />
            <DataTable
              title="Top Landing Pages"
              headers={["Landing Page", "Sessions", "Users"]}
              rows={data.tables?.topLandingPages ?? []}
            />
            <DataTable
              title="Top Events"
              headers={["Event Name", "Count"]}
              rows={data.tables?.topEvents ?? []}
            />
            <DataTable
              title="Users by Country"
              headers={["Country", "Users"]}
              rows={data.tables?.usersByCountry ?? []}
            />
            <DataTable
              title="Users by Device"
              headers={["Device", "Users"]}
              rows={data.tables?.usersByDevice ?? []}
            />
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            Comparing {data.dateRange?.startDate} → {data.dateRange?.endDate} against{" "}
            {data.previousRange?.startDate} → {data.previousRange?.endDate}. Data is aggregated — no personal
            information is shown.
          </p>
        </>
      )}
    </div>
  );
}
