"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase/client";
import { supabaseEnabled } from "@/lib/supabase/env";
import { scopeToUser } from "@/lib/userScope";
import { useStore } from "@/lib/store";
import { setActiveUser, loadFromCloud, scheduleSave, flushSave } from "@/lib/cloudSync";
import { enterDemoCookie, exitDemoCookie, isDemoCookie } from "@/lib/demoMode";

interface AuthCtx {
  user: User | null;
  ready: boolean;
  enabled: boolean;
  isDemo: boolean;
  signOut: (redirectTo?: string) => Promise<void>;
  enterDemo: () => Promise<void>;
}
const Ctx = createContext<AuthCtx>({
  user: null, ready: false, enabled: false, isDemo: false,
  signOut: async () => {}, enterDemo: async () => {}
});
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [ready, setReady] = useState(!supabaseEnabled);
  const scoped = useRef<string | null | undefined>(undefined);
  const unsubStore = useRef<(() => void) | null>(null);

  // Cloud sync: setiap perubahan state → jadwal simpan ke Supabase
  useEffect(() => {
    unsubStore.current = useStore.subscribe(() => { scheduleSave(); });
    return () => { unsubStore.current?.(); };
  }, []);

  // Flush simpan saat tab disembunyikan
  useEffect(() => {
    const onVisibility = () => { if (document.visibilityState === "hidden") void flushSave(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    // Demo mode: cek cookie dulu, sebelum Supabase auth
    if (isDemoCookie()) {
      void scopeToUser(null, true);
      setActiveUser(null);
      setIsDemo(true);
      setReady(true);
      return;
    }

    const sb = getSupabase();
    if (!sb) return;
    let alive = true;

    const pullName = (uid: string) => {
      window.setTimeout(() => {
        void sb.from("profiles").select("display_name").eq("id", uid).maybeSingle().then(({ data }) => {
          const n = data?.display_name;
          if (typeof n === "string" && n.trim() && useStore.getState().name === "Pembelajar") {
            useStore.getState().setName(n);
          }
        });
      }, 0);
    };

    const apply = async (u: User | null) => {
      const uid = u?.id ?? null;
      if (scoped.current === uid) return;
      scoped.current = uid;
      await scopeToUser(uid, false);
      if (uid) {
        setActiveUser(uid);
        await loadFromCloud(uid);
        pullName(uid);
      } else {
        setActiveUser(null);
      }
      if (!alive) return;
      setUser(u);
      setReady(true);
    };

    void sb.auth.getSession().then(({ data }) => void apply(data.session?.user ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      void apply(session?.user ?? null);
    });
    return () => { alive = false; sub.subscription.unsubscribe(); };
  }, []);

  const enterDemo = useCallback(async () => {
    enterDemoCookie();
    await scopeToUser(null, true);
    setActiveUser(null);
    setIsDemo(true);
    setReady(true);
    useStore.getState().setName("Tamu Demo");
    router.replace("/");
    router.refresh();
  }, [router]);

  const signOut = useCallback(async (redirectTo = "/login") => {
    if (isDemoCookie()) {
      exitDemoCookie();
      await scopeToUser(null, false);
      setActiveUser(null);
      setIsDemo(false);
    } else {
      await flushSave();
      const sb = getSupabase();
      if (sb) await sb.auth.signOut();
      setActiveUser(null);
      scoped.current = null;
      await scopeToUser(null, false);
    }
    setUser(null);
    router.replace(redirectTo);
    router.refresh();
  }, [router]);

  return (
    <Ctx.Provider value={{ user, ready, enabled: supabaseEnabled, isDemo, signOut, enterDemo }}>
      {children}
    </Ctx.Provider>
  );
}