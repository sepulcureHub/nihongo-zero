"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isAuthRoute } from "@/lib/supabase/env";
import { useStore } from "@/lib/store";
import { useAuth } from "./AuthProvider";
import Shell, { SiteFooter } from "./Shell";
import CommandPalette from "./CommandPalette";
import KanaModal from "./KanaModal";

export default function AppFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { ready, enabled } = useAuth();
  const fontSize = useStore(s => s.prefs.fontSize);
  const density = useStore(s => s.prefs.density);
  const reduceMotion = useStore(s => s.prefs.reduceMotion);

  useEffect(() => {
    const el = document.documentElement;
    el.dataset.fs = fontSize;
    el.dataset.density = density;
    el.dataset.motion = reduceMotion ? "off" : "on";
  }, [fontSize, density, reduceMotion]);

  useEffect(() => {
    if (!document.documentElement.dataset.theme) document.documentElement.dataset.theme = "light";
  }, []);

  if (isAuthRoute(path)) return <>{children}</>;
  if (enabled && !ready) {
    return (
      <div className="boot">
        <span className="seal">零</span>
        <p className="jp">読み込み中…</p>
        <small className="muted">Menyiapkan ruang belajar lu</small>
      </div>
    );
  }
  return (
    <>
      <Shell />
      <main className="main"><div className="wrap">{children}</div></main>
      <SiteFooter />
      <CommandPalette />
      <KanaModal />
    </>
  );
}