import { useState } from "react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, ShieldCheck } from "lucide-react";
import logoPath from "@assets/GovTechSmartCities_LOGO_1_1782278443923.png";

export default function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const { login } = useAdminAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await login(password);
    setLoading(false);
    if (ok) {
      onSuccess();
    } else {
      setError("Incorrect password. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-[#0A1F44] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img src={logoPath} alt="GovTech SF" className="h-12 mx-auto mb-4 brightness-0 invert" />
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm mb-1">
            <ShieldCheck size={14} />
            <span>Administration Portal</span>
          </div>
          <h1 className="text-2xl font-black text-white">Admin Login</h1>
        </div>
        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <div>
            <label className="text-white/70 text-sm font-medium block mb-1.5">Admin Password</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-[#3FAE49]"
                autoFocus
              />
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <Button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-[#3FAE49] hover:bg-[#3FAE49]/90 text-white font-bold"
          >
            {loading ? "Signing in…" : "Sign In"}
          </Button>
        </form>
        <p className="text-center text-white/30 text-xs mt-6">GovTech SF 2026 · Restricted Access</p>
      </div>
    </div>
  );
}
