"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase/client";
import { supabaseEnabled } from "@/lib/supabase/env";
import { scopeToUser } from "@/lib/userScope";
import { useStore } from "@/lib/store";

interface AuthCtx {
  user: User | null;
  ready: boolean;
  enabled: boolean;
  signOut: () => Promise<void>;
}
const Ctx = createContext<AuthCtx>({ user: null, ready: false, enabled: false, signOut: async () => {} });
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(!supabaseEnabled);
  const scoped = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    let alive = true;

    const pullName = (uid: string) => {
      window.setTimeout(() => {
        void sb.from("profiles").select("display_name").eq("id", uid).maybeSingle().then(({ data }) => {
          const n = data?.display_name;
          if (typeof n === "string" && n.trim() && useStore.getState().name === "Pembelajar") useStore.getState().setName(n);
        });
      }, 0);
    };
    const apply = async (u: User | null) => {
      const uid = u?.id ?? null;
      if (scoped.current !== uid) {
        scoped.current = uid;
        await scopeToUser(uid);
        if (uid) pullName(uid);
      }
      if (!alive) return;
      setUser(u);
      setReady(true);
    };

    void sb.auth.getSession().then(({ data }) => void apply(data.session?.user ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => { void apply(session?.user ?? null); });
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);

  const signOut = useCallback(async () => {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
    scoped.current = null;
    await scopeToUser(null);
    setUser(null);
    router.replace("/login");
    router.refresh();
  }, [router]);

  return <Ctx.Provider value={{ user, ready, enabled: supabaseEnabled, signOut }}>{children}</Ctx.Provider>;
}