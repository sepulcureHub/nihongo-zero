"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "./ThemeToggle";
import { supabaseEnabled } from "@/lib/supabase/env";

const BULLETS = [
  { k: "仮", t: "208 kana", d: "Hiragana, katakana, dakuten, yōon — dengar, tulis, hafal." },
  { k: "助", t: "9 partikel inti", d: "Aturan pakai lengkap + kalimat percakapan berdialog." },
  { k: "復", t: "Jadwal tinjauan", d: "SRS Leitner 5 kotak yang nahan lupa, bukan cuma kuis." },
  { k: "録", t: "Progres jujur", d: "Streak, target harian, heatmap, dan 26 achievement." }
];
export default function AuthCard({
  kanji, title, subtitle, children, footer
}: { kanji: string; title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="auth-wrap">
      <div className="auth-top">
        <Link href="/login" className="brand" aria-label="NIHONGO ZERO">
          <span className="seal">零</span>
          <span className="brand-t"><b>NIHONGO ZERO</b><small>日本語・ゼロから</small></span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="auth-grid">
        <aside className="auth-brand card seigaiha">
          <span className="auth-mark jp" aria-hidden>{kanji}</span>
          <p className="eyebrow"><span className="kanji-badge">零</span> Fase 1 &amp; 2 sudah dibuka</p>
          <h1 className="auth-h1">Mulai dari <span style={{ color: "var(--red)" }}>nol banget</span>, sampai siap kerja ke Jepang.</h1>
          <p className="muted" style={{ marginTop: 12, fontSize: 14 }}>
            Satu akun buat nyimpen progres belajar lu — kana, kosakata, partikel, jadwal tinjauan, sampai achievement.
          </p>
          <div className="auth-bullets">
            {BULLETS.map(b => (
              <div key={b.t} className="auth-bullet">
                <span className="kanji-badge">{b.k}</span>
                <span className="auth-bullet-t"><b>{b.t}</b><small>{b.d}</small></span>
              </div>
            ))}
          </div>
          <p className="auth-kotowaza jp">継続は力なり。<small>kegigihan adalah kekuatan</small></p>
        </aside>

        <section className="auth-panel card">
          <div className="auth-head">
            <span className="kanji-badge auth-kanji">{kanji}</span>
            <div><h2>{title}</h2><p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{subtitle}</p></div>
          </div>
          {!supabaseEnabled && (
            <p className="auth-err">
              <b>Supabase belum diset.</b> Isi <code>.env.local</code> dengan <code>NEXT_PUBLIC_SUPABASE_URL</code> dan <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, lalu restart <code>npm run dev</code>.
            </p>
          )}
          {children}
          <div className="auth-alt">{footer}</div>
        </section>
      </div>

      <p className="auth-foot">
        Audio: Web Speech API bawaan browser · Akun: Supabase Auth · Progres belajar: localStorage browser ini, dipisah per akun ·
        Dibangun buat pemula Indonesia yang mau kerja ke Jepang — <b className="no-purple">nol ungu</b>.
      </p>
    </div>
  );
}