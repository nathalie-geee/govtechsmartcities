import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/ga";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

interface NewsletterSignupProps {
  source?: string;
  variant?: "light" | "dark";
  className?: string;
}

export default function NewsletterSignup({ source = "site", variant = "light", className = "" }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const isDark = variant === "dark";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch(`${BASE}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name: name || undefined, source }),
      });
      if (!res.ok) throw new Error("failed");
      trackEvent("newsletter_signup", { signup_source: source });
      setStatus("done");
      setEmail("");
      setName("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className={`flex items-center gap-3 ${isDark ? "text-white" : "text-foreground"} ${className}`}>
        <CheckCircle2 className="text-primary shrink-0" size={24} />
        <p className="font-medium">You're on the list — we'll email you the moment speakers and the full program are announced.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`w-full ${className}`}>
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          type="text"
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={isDark ? "bg-white/10 border-white/20 text-white placeholder:text-white/50" : ""}
          data-testid="input-newsletter-name"
        />
        <Input
          type="email"
          required
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={isDark ? "bg-white/10 border-white/20 text-white placeholder:text-white/50" : ""}
          data-testid="input-newsletter-email"
        />
        <Button
          type="submit"
          disabled={status === "loading"}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 rounded-full shrink-0"
          data-testid="button-newsletter-submit"
        >
          <Mail size={16} className="mr-2" />
          {status === "loading" ? "Signing up…" : "Keep me posted"}
        </Button>
      </div>
      {status === "error" && (
        <p className={`text-sm mt-2 ${isDark ? "text-red-300" : "text-red-600"}`}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
