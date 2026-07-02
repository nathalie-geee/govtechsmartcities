import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, Search, RefreshCw, ChevronDown } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const STATUS_OPTIONS = ["pending", "in-review", "contracted", "paid", "declined"];
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  "in-review": "bg-blue-100 text-blue-700",
  contracted: "bg-purple-100 text-purple-700",
  paid: "bg-green-100 text-green-700",
  declined: "bg-red-100 text-red-700",
};

const TIER_COLORS: Record<string, string> = {
  "cognitive-visionary": "bg-[#0A1F44] text-white",
  "catalyst-accelerator": "bg-[#005A9E] text-white",
  "intelligence-cultivator": "bg-[#008C95] text-white",
  "innovation-pioneer": "bg-[#3FAE49] text-white",
  "civic-connector": "bg-[#8CC63F] text-[#0A1F44]",
};

export default function AdminSponsorships() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [updating, setUpdating] = useState(false);
  const [editStatus, setEditStatus] = useState("");
  const [editNotes, setEditNotes] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch(`${BASE}/api/admin/sponsorships`, { credentials: "include" });
    if (res.ok) setRows(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function openDetail(row: any) {
    setSelected(row);
    setEditStatus(row.status);
    setEditNotes(row.notes ?? "");
  }

  async function saveStatus() {
    if (!selected) return;
    setUpdating(true);
    await fetch(`${BASE}/api/admin/sponsorships/${selected.id}/status`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: editStatus, notes: editNotes }),
    });
    setUpdating(false);
    setSelected(null);
    load();
  }

  const filtered = rows.filter(r => {
    const q = search.toLowerCase();
    return (
      r.organizationName?.toLowerCase().includes(q) ||
      r.contactName?.toLowerCase().includes(q) ||
      r.contactEmail?.toLowerCase().includes(q) ||
      r.selectedTier?.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#0A1F44]">Sponsorships</h1>
          <p className="text-muted-foreground text-sm">{rows.length} total applications</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <a
            href={`${BASE}/api/admin/sponsorships/export`}
            className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg border border-[#0A1F44] text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white transition-colors font-medium"
          >
            <Download size={14} />
            Export CSV
          </a>
        </div>
      </div>

      <Card className="border-0 shadow-sm mb-4">
        <CardContent className="p-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by organization, contact, or tier…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">No sponsorship applications found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-slate-50">
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Organization</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Contact</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Tier</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden lg:table-cell">Payment</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">Date</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} className="border-b border-border last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#0A1F44]">{r.organizationName}</div>
                        {r.website && <div className="text-xs text-muted-foreground">{r.website}</div>}
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <div>{r.contactName}</div>
                        <div className="text-xs text-muted-foreground">{r.contactEmail}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${TIER_COLORS[r.selectedTier] ?? "bg-slate-100 text-slate-700"}`}>
                          {r.selectedTier?.replace(/-/g, " ")}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground text-xs capitalize">{r.paymentMethod ?? "—"}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[r.status] ?? "bg-slate-100 text-slate-600"}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => openDetail(r)} className="text-xs text-[#005A9E] hover:underline font-medium">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(null)} />
          <div className="relative ml-auto w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h2 className="font-black text-[#0A1F44] text-lg">Application #{selected.id}</h2>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground text-xl font-light">×</button>
            </div>
            <div className="p-5 space-y-4">
              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Organization</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {[
                    ["Organization", selected.organizationName],
                    ["Website", selected.website || "—"],
                    ["Industry", selected.industry || "—"],
                    ["HQ Location", selected.hqLocation || "—"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium text-[#0A1F44] break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
                {selected.companyDescription && (
                  <div className="mt-2">
                    <span className="text-muted-foreground text-xs block mb-1">Company Description</span>
                    <p className="text-sm bg-slate-50 p-3 rounded-lg whitespace-pre-wrap">{selected.companyDescription}</p>
                  </div>
                )}
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Primary Contact</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {[
                    ["Contact", selected.contactName],
                    ["Title", selected.contactTitle],
                    ["Email", selected.contactEmail],
                    ["Phone", selected.contactPhone],
                    ["Mailing Address", selected.mailingAddress || "—"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium text-[#0A1F44] break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Sponsorship Details</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <dt className="text-muted-foreground text-xs">Tier</dt>
                    <dd className="font-semibold capitalize">{selected.selectedTier?.replace(/-/g, " ")}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground text-xs">Custom Amount</dt>
                    <dd className="font-medium">{selected.customAmount || "—"}</dd>
                  </div>
                </dl>
                {Array.isArray(selected.additionalOpportunities) && selected.additionalOpportunities.length > 0 && (
                  <div className="mt-2">
                    <span className="text-muted-foreground text-xs block mb-1">Additional Opportunities</span>
                    <div className="flex flex-wrap gap-1">
                      {selected.additionalOpportunities.map((a: string) => (
                        <span key={a} className="bg-slate-100 text-xs px-2 py-0.5 rounded-full">{a}</span>
                      ))}
                    </div>
                  </div>
                )}
                {selected.strategicPartnerDetails && (
                  <div className="mt-2">
                    <span className="text-muted-foreground text-xs block mb-1">Strategic Partner Details</span>
                    <p className="text-sm bg-slate-50 p-3 rounded-lg whitespace-pre-wrap">{selected.strategicPartnerDetails}</p>
                  </div>
                )}
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Branding & Assets</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-2">
                  {[
                    ["LinkedIn", selected.linkedinUrl || "—"],
                    ["Social Handles", selected.socialMediaHandles || "—"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
                {selected.preferredCompanyDescription && (
                  <div className="mb-2">
                    <span className="text-muted-foreground text-xs block mb-1">Preferred Company Description</span>
                    <p className="text-sm bg-slate-50 p-3 rounded-lg whitespace-pre-wrap">{selected.preferredCompanyDescription}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {selected.logoObjectPath ? (
                    <a
                      href={`${BASE}/api/admin/sponsor-file?path=${encodeURIComponent(selected.logoObjectPath)}`}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[#005A9E] text-[#005A9E] hover:bg-[#005A9E] hover:text-white transition-colors font-medium"
                    >
                      <Download size={13} /> Logo{selected.logoFileName ? ` (${selected.logoFileName})` : ""}
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">No logo uploaded</span>
                  )}
                  {selected.guidelinesObjectPath && (
                    <a
                      href={`${BASE}/api/admin/sponsor-file?path=${encodeURIComponent(selected.guidelinesObjectPath)}`}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[#005A9E] text-[#005A9E] hover:bg-[#005A9E] hover:text-white transition-colors font-medium"
                    >
                      <Download size={13} /> Brand Guidelines{selected.guidelinesFileName ? ` (${selected.guidelinesFileName})` : ""}
                    </a>
                  )}
                </div>
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Attendees & Coordination</h3>
                <dl className="grid grid-cols-1 gap-y-2 text-sm">
                  {[
                    ["Primary Attendees", selected.primaryAttendeeNames || "—"],
                    ["VIP Reception Attendees", selected.vipReceptionAttendees || "—"],
                    ["Booth Contact", selected.boothContact || "—"],
                    ["Marketing Contact", selected.marketingContact || "—"],
                    ["Finance Contact", selected.financeContact || "—"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Payment & Billing</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {[
                    ["Payment Method", selected.paymentMethod ?? "—"],
                    ["PO Number", selected.poNumber || "—"],
                    ["A/P Contact", selected.apContactName || "—"],
                    ["A/P Email", selected.apContactEmail || "—"],
                    ["A/P Phone", selected.apContactPhone || "—"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium break-all capitalize">{val as string}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Authorization</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {[
                    ["Authorized Rep", selected.authorizedRepName || "—"],
                    ["Rep Title", selected.authorizedRepTitle || "—"],
                    ["Rep Company", selected.authorizedRepCompany || "—"],
                    ["Agreement Date", selected.agreementDate || "—"],
                    ["Digital Initial", selected.digitalInitial || "—"],
                    ["Certified", selected.certificationCheck ? "Yes" : "No"],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="border-t border-border pt-4">
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-3">Admin Actions</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium block mb-1">Status</label>
                    <div className="relative">
                      <select
                        value={editStatus}
                        onChange={e => setEditStatus(e.target.value)}
                        className="w-full border border-border rounded-lg px-3 py-2 text-sm appearance-none pr-8"
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-1">Internal Notes</label>
                    <textarea
                      value={editNotes}
                      onChange={e => setEditNotes(e.target.value)}
                      rows={3}
                      placeholder="Admin notes…"
                      className="w-full border border-border rounded-lg px-3 py-2 text-sm resize-none"
                    />
                  </div>
                  <Button onClick={saveStatus} disabled={updating} className="w-full bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white">
                    {updating ? "Saving…" : "Save Changes"}
                  </Button>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
