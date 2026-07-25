import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download, Search, RefreshCw, ChevronDown } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const STATUS_OPTIONS = ["pending", "confirmed", "waitlisted", "cancelled"];
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-green-100 text-green-700",
  waitlisted: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
};

const PARTICIPATION_LABELS: Record<string, string> = {
  "general-admission": "General Admission",
  "sponsor": "Sponsor",
  "vendor-booth": "Vendor Booth",
  "workshop": "Workshop",
  "hackathon": "Hackathon",
  "community-partner": "Community Partner",
  "pitch": "Pitch",
  "volunteer": "Volunteer",
  "other": "Other",
};

export default function AdminRegistrations() {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [updating, setUpdating] = useState(false);
  const [editStatus, setEditStatus] = useState("");
  const [editNotes, setEditNotes] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetch(`${BASE}/api/admin/registrations`, { credentials: "include" });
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
    await fetch(`${BASE}/api/admin/registrations/${selected.id}/status`, {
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
      r.firstName?.toLowerCase().includes(q) ||
      r.lastName?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q) ||
      r.organization?.toLowerCase().includes(q) ||
      r.participationType?.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#0A1F44]">Registrations</h1>
          <p className="text-muted-foreground text-sm">{rows.length} total submissions</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <a
            href={`${BASE}/api/admin/registrations/export`}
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
              placeholder="Search by name, email, organization, or type…"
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
            <div className="p-8 text-center text-muted-foreground">No registrations found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-slate-50">
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Name</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden md:table-cell">Organization</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden lg:table-cell">Type</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden lg:table-cell">Sector</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground">Status</th>
                    <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">Date</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} className="border-b border-border last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#0A1F44]">{r.firstName} {r.lastName}</div>
                        <div className="text-xs text-muted-foreground">{r.email}</div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell text-muted-foreground">{r.organization}</td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="bg-slate-100 text-[#0A1F44] px-2 py-0.5 rounded-full text-xs font-medium">
                          {PARTICIPATION_LABELS[r.participationType] ?? r.participationType}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground text-xs">{r.sector}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[r.status] ?? "bg-slate-100 text-slate-600"}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-muted-foreground text-xs">
                        {new Date(r.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => openDetail(r)}
                          className="text-xs text-[#005A9E] hover:underline font-medium"
                        >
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

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSelected(null)} />
          <div className="relative ml-auto w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h2 className="font-black text-[#0A1F44] text-lg">Registration #{selected.id}</h2>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground text-xl font-light">×</button>
            </div>
            <div className="p-5 space-y-4">
              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Personal</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  {[
                    ["Name", `${selected.firstName} ${selected.lastName}`],
                    ["Email", selected.email],
                    ["Phone", selected.phone],
                    ["LinkedIn", selected.linkedinUrl || "—"],
                    ["Organization", selected.organization],
                    ["Job Title", selected.jobTitle],
                    ["Country", selected.country],
                    ["Sector", selected.sector],
                  ].map(([label, val]) => (
                    <div key={label as string}>
                      <dt className="text-muted-foreground text-xs">{label as string}</dt>
                      <dd className="font-medium text-[#0A1F44] break-all">{val as string}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Participation</h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <dt className="text-muted-foreground text-xs">Type</dt>
                    <dd className="font-medium capitalize">{PARTICIPATION_LABELS[selected.participationType] ?? selected.participationType}</dd>
                  </div>
                  {selected.otherParticipation && <div><dt className="text-muted-foreground text-xs">Details</dt><dd>{selected.otherParticipation}</dd></div>}
                  {selected.workshopTitle && <div className="col-span-2"><dt className="text-muted-foreground text-xs">Workshop Title</dt><dd>{selected.workshopTitle}</dd></div>}
                  {selected.hackathonTeamName && <div><dt className="text-muted-foreground text-xs">Team</dt><dd>{selected.hackathonTeamName}</dd></div>}
                  {selected.boothCompanyName && <div><dt className="text-muted-foreground text-xs">Booth Company</dt><dd>{selected.boothCompanyName}</dd></div>}
                  {selected.boothWebsite && <div><dt className="text-muted-foreground text-xs">Booth Website</dt><dd>{selected.boothWebsite}</dd></div>}
                  {selected.hackathonCountry && <div><dt className="text-muted-foreground text-xs">Country Representing</dt><dd>{selected.hackathonCountry}</dd></div>}
                  {selected.workshopPreviousPresentations && <div className="col-span-2"><dt className="text-muted-foreground text-xs">Previous Presentations</dt><dd className="whitespace-pre-wrap">{selected.workshopPreviousPresentations}</dd></div>}
                  {selected.partnerOrgName && <div><dt className="text-muted-foreground text-xs">Organization / Group</dt><dd>{selected.partnerOrgName}</dd></div>}
                  {selected.partnerLink && <div><dt className="text-muted-foreground text-xs">Group Link</dt><dd>{selected.partnerLink}</dd></div>}
                  {selected.partnerAlignment && <div className="col-span-2"><dt className="text-muted-foreground text-xs">Alignment with Conference</dt><dd className="whitespace-pre-wrap">{selected.partnerAlignment}</dd></div>}
                  {selected.partnerSupport && <div className="col-span-2"><dt className="text-muted-foreground text-xs">How They Want to Support</dt><dd className="whitespace-pre-wrap">{selected.partnerSupport}</dd></div>}
                  {selected.pitchStartupName && <div><dt className="text-muted-foreground text-xs">Start-up / Project</dt><dd>{selected.pitchStartupName}</dd></div>}
                  {selected.pitchStage && <div><dt className="text-muted-foreground text-xs">State of Development</dt><dd>{selected.pitchStage}</dd></div>}
                  {selected.pitchWebsite && <div><dt className="text-muted-foreground text-xs">Pitch Website</dt><dd>{selected.pitchWebsite}</dd></div>}
                  {selected.pitchDescription && <div className="col-span-2"><dt className="text-muted-foreground text-xs">Pitch</dt><dd className="whitespace-pre-wrap">{selected.pitchDescription}</dd></div>}
                  {selected.pitchAlignment && <div className="col-span-2"><dt className="text-muted-foreground text-xs">Alignment with Conference</dt><dd className="whitespace-pre-wrap">{selected.pitchAlignment}</dd></div>}
                </dl>
                {(selected.boothLogoPath || selected.partnerLogoPath || selected.pitchLogoPath || selected.workshopPhotoPath) && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {([
                      [selected.boothLogoPath, "Booth Logo"],
                      [selected.partnerLogoPath, "Partner Logo"],
                      [selected.pitchLogoPath, "Pitch Logo"],
                      [selected.workshopPhotoPath, "Workshop Photo"],
                    ] as const).filter(([p]) => p).map(([path, label]) => (
                      <a
                        key={label}
                        href={`${BASE}/api/admin/sponsor-file?path=${encodeURIComponent(path as string)}`}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[#005A9E] text-[#005A9E] hover:bg-[#005A9E] hover:text-white transition-colors font-medium"
                      >
                        <Download size={13} /> {label}
                      </a>
                    ))}
                  </div>
                )}
              </section>

              <section>
                <h3 className="font-semibold text-xs text-muted-foreground uppercase tracking-widest mb-2">Preferences</h3>
                <div className="text-sm space-y-1">
                  {Array.isArray(selected.interestAreas) && selected.interestAreas.length > 0 && (
                    <div>
                      <span className="text-muted-foreground text-xs block mb-1">Interest Areas</span>
                      <div className="flex flex-wrap gap-1">
                        {selected.interestAreas.map((a: string) => (
                          <span key={a} className="bg-slate-100 text-xs px-2 py-0.5 rounded-full">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {selected.dietaryRequirements && <div><span className="text-muted-foreground text-xs">Dietary: </span>{selected.dietaryRequirements}</div>}
                  {selected.accessibilityNeeds && <div><span className="text-muted-foreground text-xs">Accessibility: </span>{selected.accessibilityNeeds}</div>}
                  <div className="flex gap-4 mt-1">
                    {selected.networkingOptIn && <span className="text-xs text-green-600">✓ Networking directory</span>}
                    {selected.mediaCredential && <span className="text-xs text-blue-600">✓ Media credential</span>}
                    {selected.photoVideoConsent && <span className="text-xs text-green-600">✓ Photo consent</span>}
                  </div>
                </div>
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
                      placeholder="Admin notes (not visible to registrant)…"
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
