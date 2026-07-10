import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic, CheckCircle2, Lightbulb, Users, Globe } from "lucide-react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

const SESSION_FORMATS = [
  "Keynote",
  "Panel Discussion",
  "Fireside Chat",
  "Workshop",
  "Debate",
  "Lightning Talk",
  "Case Study",
  "Other",
];

const TOPIC_TRACKS = [
  "AI in Government",
  "Smart Cities & Infrastructure",
  "Digital Public Services",
  "GovTech & FinTech",
  "Data, Privacy & Security",
  "Responsible & Ethical AI",
  "Sustainability & Climate Tech",
  "Civic Innovation & Participation",
  "Other",
];

const initial = {
  fullName: "",
  email: "",
  organization: "",
  jobTitle: "",
  country: "",
  linkedinUrl: "",
  sessionTitle: "",
  sessionFormat: "",
  topicTrack: "",
  abstract: "",
  speakerBio: "",
  priorSpeaking: "",
};

export default function CallForSpeakers() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const payload = {
        ...form,
        country: form.country || undefined,
        linkedinUrl: form.linkedinUrl || undefined,
        priorSpeaking: form.priorSpeaking || undefined,
      };
      const res = await fetch(`${BASE}/api/speaker-proposals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 md:px-8 max-w-2xl text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-primary" size={32} />
          </div>
          <h1 className="text-4xl font-black font-serif text-sidebar mb-4">Proposal received</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for your interest in speaking at GovTech Smart Cities 2026. Our programme team
            reviews every submission and will be in touch about next steps. Keep an eye on your inbox.
          </p>
          <Button
            onClick={() => {
              setForm(initial);
              setStatus("idle");
            }}
            variant="outline"
            className="rounded-full"
          >
            Submit another proposal
          </Button>
        </div>
      </div>
    );
  }

  const inputClass = "";
  const labelClass = "block text-sm font-semibold text-foreground mb-1.5";

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            <Mic size={15} /> Call for Speakers
          </div>
          <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Share your ideas on stage</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We're building a programme that reflects the sharpest thinking in government technology
            and civic innovation. If you have a story, a breakthrough, or a bold idea worth sharing,
            we want to hear from you.
          </p>
        </div>

        {/* Why speak */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            { icon: Users, title: "Reach decision-makers", text: "Present to public-sector leaders, innovators, and industry from around the world." },
            { icon: Lightbulb, title: "Shape the conversation", text: "Help set the agenda for AI and smart cities in the public interest." },
            { icon: Globe, title: "Grow your profile", text: "Join a global stage spanning government, academia, and industry." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-slate-50 rounded-2xl p-6">
              <Icon className="text-primary mb-3" size={24} />
              <h3 className="font-bold text-sidebar mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={submit} className="bg-white border border-border rounded-2xl p-6 md:p-10 shadow-sm space-y-8">
          <section>
            <h2 className="text-xl font-bold font-serif text-sidebar mb-5">About you</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Full name *</label>
                <Input required value={form.fullName} onChange={(e) => set("fullName", e.target.value)} className={inputClass} data-testid="input-cfs-name" />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <Input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} data-testid="input-cfs-email" />
              </div>
              <div>
                <label className={labelClass}>Organization *</label>
                <Input required value={form.organization} onChange={(e) => set("organization", e.target.value)} data-testid="input-cfs-org" />
              </div>
              <div>
                <label className={labelClass}>Job title *</label>
                <Input required value={form.jobTitle} onChange={(e) => set("jobTitle", e.target.value)} data-testid="input-cfs-title" />
              </div>
              <div>
                <label className={labelClass}>Country</label>
                <Input value={form.country} onChange={(e) => set("country", e.target.value)} data-testid="input-cfs-country" />
              </div>
              <div>
                <label className={labelClass}>LinkedIn / website</label>
                <Input value={form.linkedinUrl} onChange={(e) => set("linkedinUrl", e.target.value)} placeholder="https://" data-testid="input-cfs-linkedin" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold font-serif text-sidebar mb-5">Your session</h2>
            <div className="space-y-5">
              <div>
                <label className={labelClass}>Proposed session title *</label>
                <Input required value={form.sessionTitle} onChange={(e) => set("sessionTitle", e.target.value)} data-testid="input-cfs-session-title" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Preferred format *</label>
                  <select
                    required
                    value={form.sessionFormat}
                    onChange={(e) => set("sessionFormat", e.target.value)}
                    className="w-full border border-input bg-background rounded-md px-3 py-2 text-sm"
                    data-testid="select-cfs-format"
                  >
                    <option value="" disabled>Select a format…</option>
                    {SESSION_FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Topic track *</label>
                  <select
                    required
                    value={form.topicTrack}
                    onChange={(e) => set("topicTrack", e.target.value)}
                    className="w-full border border-input bg-background rounded-md px-3 py-2 text-sm"
                    data-testid="select-cfs-track"
                  >
                    <option value="" disabled>Select a track…</option>
                    {TOPIC_TRACKS.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Session abstract *</label>
                <textarea
                  required
                  rows={5}
                  value={form.abstract}
                  onChange={(e) => set("abstract", e.target.value)}
                  placeholder="Describe your session, the key takeaways, and why it matters to this audience."
                  className="w-full border border-input bg-background rounded-md px-3 py-2 text-sm resize-none"
                  data-testid="textarea-cfs-abstract"
                />
              </div>
              <div>
                <label className={labelClass}>Speaker bio *</label>
                <textarea
                  required
                  rows={4}
                  value={form.speakerBio}
                  onChange={(e) => set("speakerBio", e.target.value)}
                  placeholder="A short professional biography (150–200 words)."
                  className="w-full border border-input bg-background rounded-md px-3 py-2 text-sm resize-none"
                  data-testid="textarea-cfs-bio"
                />
              </div>
              <div>
                <label className={labelClass}>Prior speaking experience</label>
                <textarea
                  rows={3}
                  value={form.priorSpeaking}
                  onChange={(e) => set("priorSpeaking", e.target.value)}
                  placeholder="Links to past talks, events you've spoken at, or recordings (optional)."
                  className="w-full border border-input bg-background rounded-md px-3 py-2 text-sm resize-none"
                  data-testid="textarea-cfs-prior"
                />
              </div>
            </div>
          </section>

          {status === "error" && (
            <p className="text-sm text-red-600">Something went wrong submitting your proposal. Please try again.</p>
          )}

          <Button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full text-base"
            data-testid="button-cfs-submit"
          >
            {status === "loading" ? "Submitting…" : "Submit proposal"}
          </Button>
        </form>
      </div>
    </div>
  );
}
