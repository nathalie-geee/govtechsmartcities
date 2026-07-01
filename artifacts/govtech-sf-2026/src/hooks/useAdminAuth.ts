import { useState, useEffect, useCallback } from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  const check = useCallback(async () => {
    try {
      const res = await fetch(`${BASE}/api/admin/me`, { credentials: "include" });
      setIsAdmin(res.ok);
    } catch {
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => { check(); }, [check]);

  const login = async (password: string) => {
    const res = await fetch(`${BASE}/api/admin/login`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) { setIsAdmin(true); return true; }
    return false;
  };

  const logout = async () => {
    await fetch(`${BASE}/api/admin/logout`, { method: "POST", credentials: "include" });
    setIsAdmin(false);
  };

  return { isAdmin, login, logout, check };
}
