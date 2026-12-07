"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore, useUI } from "@/lib/store";
import { baseKnown } from "@/lib/stats";
import { calcStreak } from "@/lib/dates";
import { srsDue } from "@/lib/srs";
import { initAudio } from "@/lib/audio";
import { Ring } from "./ui";

const NAV = [
  { href: "/", kanji: "零", label: "Mulai di Sini", jp: "はじめまして" },
  { href: "/materi", kanji: "材", label: "Materi", jp: "章と節" },
  { href: "/kamus", kanji: "辞", label: "Kamus", jp: "ことば帳" },
  { href: "/latihan", kanji: "練", label: "Latihan", jp: "小テスト" },
  { href: "/progres", kanji: "六", label: "Progres", jp: "学習記録" },
  { href: "/ke-jepang", kanji: "七", label: "Ke Jepang", jp: "日本への道" }
];
const SIDE_KEY = "nihongo-zero-sidebar";
const THEME_KEY = "nihongo-zero-theme";

export default function Shell() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [sideOpen, setSideOpen] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const memorized = useStore(s => s.memorized);
  const activityLog = useStore(s => s.activityLog);
  const srs = useStore(s => s.srs);
  const audio = useStore(s => s.audio);
  const setAudio = useStore(s => s.setAudio);
  const setPalette = useUI(s => s.setPalette);
  const known = baseKnown(memorized);
  const pct = Math.round(known / 92 * 100);
  const streak = calcStreak(activityLog);
  const due = srsDue(srs).length;

  useEffect(() => {
    void useStore.persist.rehydrate();
    const cleanup = initAudio();
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    let open = window.innerWidth >= 1024;
    try {
      const sv = localStorage.getItem(SIDE_KEY);
      if (sv === "1") open = true; else if (sv === "0") open = false;
    } catch { /* private mode */ }
    setSideOpen(open);
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    return () => { cleanup(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("side-closed", !sideOpen);
    document.body.classList.toggle("side-open", sideOpen);
  }, [sideOpen]);

  const toggleSide = () => setSideOpen(o => {
    try { localStorage.setItem(SIDE_KEY, o ? "0" : "1"); } catch { /* skip */ }
    return !o;
  });
  const toggleTheme = () => setTheme(t => {
    const n = t === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = n;
    try { localStorage.setItem(THEME_KEY, n); } catch { /* skip */ }
    return n;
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
        <button className="searchbtn" onClick={() => setPalette(true)} aria-label="Cari kana, kata, halaman">
          <span>🔍</span><span className="searchtxt">Cari kana, kata, halaman…</span><kbd>Ctrl K</kbd>
        </button>
        <div className="top-right">
          <Link href="/materi?sub=1.5&deck=review" className={`pill due-pill ${due > 0 ? "hot" : ""}`}
            title={due > 0 ? `${due} kartu jatuh tempo hari ini` : "Nggak ada tinjauan jatuh tempo"}>
            🗓<b>{due}</b>
          </Link>
          <span className="pill streak-pill" title="Streak belajar harian">🔥<b>{streak}</b></span>
          <button className="pillbtn" onClick={toggleTheme} title="Ganti tema" aria-label="Ganti tema">
            {theme === "light" ? <>☀️<span>Terang</span></> : <>🌙<span>Gelap</span></>}
          </button>
          <Link href="/progres" className="pill" title="Lihat progres"><b>{known}/92</b><span>kana</span></Link>
          <button className={`pillbtn ${audio ? "on" : ""}`} onClick={() => setAudio(!audio)} aria-pressed={audio}
            title={audio ? "Matikan semua suara" : "Nyalakan suara"}>
            {audio ? "🔊" : "🔇"} <span>{audio ? "ON" : "OFF"}</span>
          </button>
        </div>
      </header>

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
            <span><b>{due} kartu</b><small>jatuh tempo hari ini</small></span>
            <span className="side-due-go">→</span>
          </Link>
        )}
        <div className="side-card card">
          <Ring pct={pct} size={56} stroke={6} />
          <div><b>{known}/92</b><small>kana hafal</small></div>
          <p>Fase 1 beres kalau latihan campur stabil <b>90%+</b>. 🔥 Streak <b>{streak}</b> hari.</p>
        </div>
      </aside>

      <nav className="bottombar" aria-label="Navigasi">
        {NAV.map(n => (
          <Link key={n.href} href={n.href} className={`bottom-link ${path === n.href ? "on" : ""}`}>
            <span>{n.kanji}</span><small>{n.label === "Mulai di Sini" ? "Mulai" : n.label}</small>
          </Link>
        ))}
      </nav>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="footer">
      <p>Audio: Web Speech API bawaan browser · Progres &amp; kata buatan lu: localStorage browser ini · Romaji: sistem Hepburn ·
        Dibangun buat pemula Indonesia yang mau kerja ke Jepang — <b className="no-purple">nol ungu</b>.</p>
      <button className="btn btn-ghost" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑ Balik ke awal</button>
    </footer>
  );
}