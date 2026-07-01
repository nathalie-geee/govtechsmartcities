import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, RefreshCw, Trash2, Pencil, X, Check } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const CATEGORIES = ["Venue", "Catering", "A/V & Tech", "Accommodation", "Transport", "Marketing", "Staffing", "Security", "Speakers", "Sponsors", "Other"];
const STATUS_OPTIONS = ["pending", "in-progress", "done", "blocked"];
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  "in-progress": "bg-blue-100 text-blue-700",
  done: "bg-green-100 text-green-700",
  blocked: "bg-red-100 text-red-700",
};

interface LogItem {
  id: number;
  category: string;
  title: string;
  description?: string;
  status: string;
  assignedTo?: string;
  dueDate?: string;
  notes?: string;
  createdAt: string;
}

const EMPTY = { category: "Venue", title: "", description: "", status: "pending", assignedTo: "", dueDate: "", notes: "" };

export default function AdminLogistics() {
  const [items, setItems] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<LogItem | null>(null);
  const [filterCat, setFilterCat] = useState("All");

  async function load() {
    setLoading(true);
    const res = await fetch(`${BASE}/api/admin/logistics`, { credentials: "include" });
    if (res.ok) setItems(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function save() {
    setSaving(true);
    if (editing) {
      await fetch(`${BASE}/api/admin/logistics/${editing.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`${BASE}/api/admin/logistics`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setSaving(false);
    setShowForm(false);
    setEditing(null);
    setForm({ ...EMPTY });
    load();
  }

  async function del(id: number) {
    if (!confirm("Delete this item?")) return;
    await fetch(`${BASE}/api/admin/logistics/${id}`, { method: "DELETE", credentials: "include" });
    load();
  }

  function startEdit(item: LogItem) {
    setEditing(item);
    setForm({ category: item.category, title: item.title, description: item.description ?? "", status: item.status, assignedTo: item.assignedTo ?? "", dueDate: item.dueDate ?? "", notes: item.notes ?? "" });
    setShowForm(true);
  }

  const categories = ["All", ...Array.from(new Set(items.map(i => i.category)))];
  const filtered = filterCat === "All" ? items : items.filter(i => i.category === filterCat);

  const grouped = filtered.reduce<Record<string, LogItem[]>>((acc, item) => {
    (acc[item.category] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#0A1F44]">Event Logistics</h1>
          <p className="text-muted-foreground text-sm">{items.length} tracked items</p>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg border border-border hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          </button>
          <Button
            onClick={() => { setEditing(null); setForm({ ...EMPTY }); setShowForm(true); }}
            className="bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white gap-2 text-sm"
          >
            <Plus size={15} />
            Add Item
          </Button>
        </div>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1 rounded-full text-sm font-medium border transition-colors ${filterCat === cat ? "bg-[#0A1F44] text-white border-[#0A1F44]" : "bg-white text-muted-foreground border-border hover:border-[#0A1F44]/40"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Progress summary */}
      {items.length > 0 && (
        <div className="grid grid-cols-4 gap-2 mb-4">
          {STATUS_OPTIONS.map(s => {
            const cnt = items.filter(i => i.status === s).length;
            return (
              <Card key={s} className="border-0 shadow-sm">
                <CardContent className="p-3 text-center">
                  <div className="text-xl font-black text-[#0A1F44]">{cnt}</div>
                  <div className={`text-xs font-semibold capitalize px-2 py-0.5 rounded-full inline-block mt-1 ${STATUS_COLORS[s]}`}>{s}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-muted-foreground">Loading…</div>
      ) : filtered.length === 0 ? (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No logistics items yet.</p>
            <Button onClick={() => { setShowForm(true); }} className="bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white gap-2">
              <Plus size={15} /> Add your first item
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([cat, catItems]) => (
            <div key={cat}>
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{cat}</h2>
              <div className="space-y-2">
                {catItems.map(item => (
                  <Card key={item.id} className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="font-semibold text-[#0A1F44]">{item.title}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS_COLORS[item.status] ?? "bg-slate-100 text-slate-600"}`}>
                              {item.status}
                            </span>
                          </div>
                          {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
                            {item.assignedTo && <span>👤 {item.assignedTo}</span>}
                            {item.dueDate && <span>📅 {item.dueDate}</span>}
                            {item.notes && <span className="truncate max-w-xs">📝 {item.notes}</span>}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button onClick={() => startEdit(item)} className="p-1.5 text-muted-foreground hover:text-[#005A9E] rounded transition-colors">
                            <Pencil size={14} />
                          </button>
                          <button onClick={() => del(item.id)} className="p-1.5 text-muted-foreground hover:text-red-500 rounded transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setShowForm(false); setEditing(null); }} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-black text-[#0A1F44]">{editing ? "Edit Item" : "Add Logistics Item"}</h2>
              <button onClick={() => { setShowForm(false); setEditing(null); }}><X size={18} className="text-muted-foreground" /></button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full border border-border rounded-lg px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                    className="w-full border border-border rounded-lg px-3 py-2 text-sm"
                  >
                    {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Title <span className="text-red-500">*</span></label>
                <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Confirm catering headcount" />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Description</label>
                <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={2} placeholder="Details…" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1">Assigned To</label>
                  <Input value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo: e.target.value }))} placeholder="Name or team" />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1">Due Date</label>
                  <Input type="date" value={form.dueDate} onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">Notes</label>
                <Textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} rows={2} placeholder="Any additional notes…" />
              </div>
              <div className="flex gap-2 pt-1">
                <Button onClick={() => { setShowForm(false); setEditing(null); }} variant="outline" className="flex-1">Cancel</Button>
                <Button onClick={save} disabled={saving || !form.title} className="flex-1 bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white gap-2">
                  <Check size={14} />
                  {saving ? "Saving…" : editing ? "Save Changes" : "Add Item"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
