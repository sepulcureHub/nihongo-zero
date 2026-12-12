"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore, useUI } from "@/lib/store";
import { baseKnown } from "@/lib/stats";
import { calcStreak } from "@/lib/dates";
import { srsDue } from "@/lib/srs";
import { initAudio } from "@/lib/audio";
import { supabaseEnabled } from "@/lib/supabase/env";
import { useAuth } from "./AuthProvider";
import ThemeToggle from "./ThemeToggle";
import { Ring } from "./ui";
import TopbarClock from "./TopbarClock";

const NAV = [
  { href: "/", kanji: "零", label: "Mulai di Sini", jp: "はじめまして" },
  { href: "/materi", kanji: "材", label: "Materi", jp: "章と節" },
  { href: "/kamus", kanji: "辞", label: "Kamus", jp: "ことば帳" },
  { href: "/latihan", kanji: "練", label: "Latihan", jp: "小テスト" },
  { href: "/progres", kanji: "六", label: "Progres", jp: "学習記録" },
  { href: "/ke-jepang", kanji: "七", label: "Ke Jepang", jp: "日本への道" },
  { href: "/minna", kanji: "皆", label: "Minna no Nihongo", jp: "みんなの日本語" }
];
const SIDE_KEY = "nihongo-zero-sidebar";

function UserMenu() {
  const { user, enabled, isDemo, signOut } = useAuth();
  const name = useStore(s => s.name);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  if (!enabled && !isDemo) return null;
  const initial = isDemo ? "D" : (name || user?.email || "零").trim().charAt(0).toUpperCase();
  return (
    <div className="user-menu" ref={ref}>
      <button className={`user-btn ${isDemo ? "demo" : ""} ${path === "/pengaturan" ? "here" : ""}`} onClick={() => setOpen(v => !v)}
        aria-expanded={open} aria-haspopup="true" title={isDemo ? "Mode Demo" : user?.email ?? "Akun"}>
        <span className="user-av">{initial}</span>
        <span className={`chev ${open ? "open" : ""}`}>▾</span>
      </button>
      {open && (
        <div className="user-pop card" role="menu">
          {isDemo ? (
            <>
              <p className="mini-label">Mode Demo</p>
              <b className="user-name">Tamu Demo</b>
              <p className="user-mail">Progres tidak disimpan. Habis begitu tab ditutup.</p>
              <Link href="/pengaturan" className={`user-item ${path === "/pengaturan" ? "on" : ""}`} role="menuitem" onClick={() => setOpen(false)}>
                <span className="kanji-badge">設</span>
                <span><b>Pengaturan</b><small>Tampilan, suara, latihan, data</small></span>
                <i>→</i>
              </Link>
              <button className="btn btn-sm btn-primary btn-block" style={{ marginTop: 10 }} role="menuitem"
                onClick={() => { setOpen(false); void signOut("/register"); }}>
                Buat akun supaya progres tersimpan →
              </button>
              <button className="btn btn-sm btn-danger btn-block" style={{ marginTop: 8 }} role="menuitem" disabled={busy}
                onClick={() => { setBusy(true); void signOut(); }}>
                {busy ? "Keluar…" : "⏻ Keluar dari demo"}
              </button>
            </>
          ) : (
            <>
              <p className="mini-label">Akun yang masuk</p>
              <b className="user-name">{name}</b>
              <p className="user-mail">{user?.email ?? "mode lokal"}</p>
              <Link href="/pengaturan" className={`user-item ${path === "/pengaturan" ? "on" : ""}`} role="menuitem" onClick={() => setOpen(false)}>
                <span className="kanji-badge">設</span>
                <span><b>Pengaturan</b><small>Tampilan, suara, latihan, data</small></span>
                <i>→</i>
              </Link>
              <Link href="/progres" className="user-item" role="menuitem" onClick={() => setOpen(false)}>
                <span className="kanji-badge">録</span>
                <span><b>Progres saya</b><small>Grafik, streak, pencapaian</small></span>
                <i>→</i>
              </Link>
              <button className="btn btn-sm btn-danger btn-block" style={{ marginTop: 10 }} role="menuitem" disabled={busy}
                onClick={() => { setBusy(true); void signOut(); }}>
                {busy ? "Keluar…" : "⏻ Keluar"}
              </button>
              <p className="user-note">Progres tersimpan di akun lu. Sebelum pindah perangkat, unduh cadangan dari Pengaturan.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function Shell() {
  const path = usePathname();
  const { isDemo, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [sideOpen, setSideOpen] = useState(true);
  const memorized = useStore(s => s.memorized);
  const activityLog = useStore(s => s.activityLog);
  const srs = useStore(s => s.srs);
  const audio = useStore(s => s.audio);
  const setAudio = useStore(s => s.setAudio);
  const sidebarDefault = useStore(s => s.prefs.sidebarDefault);
  const setPalette = useUI(s => s.setPalette);
  const known = baseKnown(memorized);
  const pct = Math.round(known / 92 * 100);
  const streak = calcStreak(activityLog);
  const due = srsDue(srs).length;

  useEffect(() => {
    if (!supabaseEnabled) void useStore.persist.rehydrate();
    const cleanup = initAudio();
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    let open = window.innerWidth >= 1024 && useStore.getState().prefs.sidebarDefault;
    try {
      const sv = localStorage.getItem(SIDE_KEY);
      if (sv === "1") open = true; else if (sv === "0") open = false;
    } catch { /* mode privat */ }
    setSideOpen(open);
    return () => {
      cleanup();
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("side-closed", "side-open");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("side-closed", !sideOpen);
    document.body.classList.toggle("side-open", sideOpen);
  }, [sideOpen]);

  useEffect(() => {
    if (window.innerWidth >= 1024) setSideOpen(sidebarDefault);
  }, [sidebarDefault]);

  const toggleSide = () => setSideOpen(o => {
    try { localStorage.setItem(SIDE_KEY, o ? "0" : "1"); } catch { /* lewati */ }
    return !o;
  });
  const navClick = () => { if (window.innerWidth < 1024) setSideOpen(false); };

  return (
    <>
      <header className={`topbar ${scrolled ? "scrolled" : ""}`}>
        <button className="side-toggle" onClick={toggleSide} aria-expanded={sideOpen} aria-controls="sidebar"
          aria-label={sideOpen ? "Sembunyikan sidebar" : "Tampilkan sidebar"} title={sideOpen ? "Sembunyikan sidebar" : "Tampilkan sidebar"}>
          <span className="st-ic">{sideOpen ? "❮" : "☰"}</span>
        </button>
        <Link href="/" className="brand" aria-label="NIHONGO ZERO — Mulai di Sini">
          <span className="seal">零</span>
          <span className="brand-t"><b>NIHONGO ZERO</b><small>日本語・ゼロから</small></span>
        </Link>
        {isDemo && <span className="demo-chip">🎮 DEMO</span>}
        <button className="searchbtn" onClick={() => setPalette(true)} aria-label="Cari kana, kata, kalimat, atau halaman">
          <span>🔍</span><span className="searchtxt">Cari kana, kata, kalimat, halaman…</span><kbd>Ctrl K</kbd>
        </button>
        <TopbarClock />
        <div className="top-right">
          <Link href="/materi?sub=1.5&deck=review" className={`pill due-pill ${due > 0 ? "hot" : ""}`}
            title={due > 0 ? `${due} kartu perlu ditinjau hari ini` : "Tidak ada tinjauan yang jatuh tempo"}>
            🗓<b>{due}</b>
          </Link>
          <span className="pill streak-pill" title="Hari belajar berturut-turut">🔥<b>{streak}</b></span>
          <ThemeToggle />
          <Link href="/progres" className="pill" title="Lihat progres"><b>{known}/92</b><span>kana</span></Link>
          <button className={`pillbtn ${audio ? "on" : ""}`} onClick={() => setAudio(!audio)} aria-pressed={audio}
            title={audio ? "Matikan semua suara" : "Nyalakan suara"}>
            {audio ? "🔊" : "🔇"} <span>{audio ? "ON" : "OFF"}</span>
          </button>
          <UserMenu />
        </div>
      </header>

      {isDemo && (
        <div className="demo-banner">
          <span>🎮 <b>MODE DEMO</b> — semua fitur bisa dicoba, tapi progres <b>tidak disimpan</b> dan hilang saat tab ditutup.</span>
          <button className="demo-banner-link" onClick={() => void signOut("/register")}>
            Buat akun supaya progres tersimpan →
          </button>
        </div>
      )}

      <div className="side-scrim" onClick={() => setSideOpen(false)} aria-hidden />
      <aside className="sidebar" id="sidebar" aria-label="Ruang belajar">
        <p className="side-label">RUANG BELAJAR</p>
        <nav className="side-nav">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={navClick} className={`side-link ${path === n.href ? "on" : ""}`}>
              <span className="kanji-badge">{n.kanji}</span>
              <span className="side-t"><b>{n.label}</b><small>{n.jp}</small></span>
            </Link>
          ))}
        </nav>
        {due > 0 && (
          <Link href="/materi?sub=1.5&deck=review" onClick={navClick} className="side-due">
            <span className="jp">復習</span>
            <span><b>{due} kartu</b><small>perlu ditinjau hari ini</small></span>
            <span className="side-due-go">→</span>
          </Link>
        )}
        <div className="side-card card">
          <Ring pct={pct} size={56} stroke={6} />
          <div><b>{known}/92</b><small>kana hafal</small></div>
          <p>Fase 1 selesai kalau latihan campur sudah stabil di <b>90%+</b>. 🔥 Streak <b>{streak}</b> hari.</p>
        </div>
      </aside>

      <nav className="bottombar" aria-label="Navigasi">
        {NAV.map(n => (
          <Link key={n.href} href={n.href} className={`bottom-link ${path === n.href ? "on" : ""}`}>
            <span>{n.kanji}</span><small>{n.label === "Mulai di Sini" ? "Mulai" : n.label === "Minna no Nihongo" ? "Minna" : n.label}</small>
          </Link>
        ))}
      </nav>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="footer">
      <p>Suara memakai Web Speech API bawaan browser · Akun lewat Supabase Auth · Progres belajar tersimpan per akun · Romaji sistem Hepburn ·
        Dibuat untuk pemula Indonesia yang mau kerja di Jepang — <b className="no-purple">tanpa ungu</b>.</p>
      <button className="btn btn-ghost" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Kembali ke atas</button>
    </footer>
  );
}