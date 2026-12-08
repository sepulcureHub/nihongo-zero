"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HIRA } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const STEPS = [
  { no: "LANGKAH 01", t: "Kenali dan dengar", p: "Buka tabel kana, klik satu huruf, dengar bunyinya, baca cara mengingatnya.", href: "/materi?sub=1.2", cta: "Buka Tabel Kana" },
  { no: "LANGKAH 02", t: "Tulis dengan tangan", p: "Trace di kanvas. Tangan yang ikut menulis bikin huruf lebih cepat nempel.", href: "/materi?sub=1.4", cta: "Latihan Menulis" },
  { no: "LANGKAH 03", t: "Uji ingatan sendiri", p: "Flashcard: tebak dulu, baru buka jawabannya. Nilai jujur, yang belum diulang.", href: "/materi?sub=1.5", cta: "Buka Flashcard" },
  { no: "LANGKAH 04", t: "Ukur dengan kuis", p: "Skor dan soal yang salah dicatat, jadi lu tahu harus mengulang bagian mana.", href: "/latihan", cta: "Mulai Latihan" }
];
export default function Home() {
  const [i, setI] = useState(0);
  const openKana = useUI(s => s.openKana);
  const vocab = useStore(s => s.vocab);
  const markRef = useRef<HTMLSpanElement>(null);
  const k = HIRA[i];

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { if (markRef.current) markRef.current.style.transform = `translateY(${window.scrollY * 0.14}px)`; });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <section className="hero card seigaiha">
        <span className="hero-mark jp" ref={markRef} aria-hidden>零</span>
        <Reveal className="hero-l">
          <p className="eyebrow"><span className="kanji-badge">零</span> Pelajaran 00 · Orientasi</p>
          <h1>Tiga sistem huruf Jepang, dan kenapa kita mulai dari kana</h1>
          <p className="lead">Baca halaman ini sekali saja. Setelah itu masuk ke <b>Materi</b> — isinya tersusun per bab dan sub-bab, jadi lu selalu tahu sedang belajar apa dan habis ini ke mana. Kalau mau langsung mengukur kemampuan, buka <b>Latihan</b>.</p>
          <div className="head-row">
            <span className="chip green static">● Fase 1 sedang berjalan</span>
            <span className="chip gold static">Perkiraan <b>2–4 minggu</b></span>
          </div>
        </Reveal>
        <Reveal delay={140} className="first-kana">
          <p className="mini-label">Kana pertama lu — klik untuk mendengar</p>
          <button className="fk jp" onClick={() => speak(k.jp)} aria-label={`Dengar ${k.romaji}`}>{k.jp}</button>
          <span className="fr">{k.romaji}</span>
          <div className="fk-btns">
            <button className="btn btn-primary btn-sm" onClick={() => speak(k.jp)}>🔊 Dengar</button>
            <button className="btn btn-sm" onClick={() => setI(Math.floor(Math.random() * 46))}>⇄ Huruf lain</button>
            <button className="btn btn-sm" onClick={() => openKana("h", i)}>Lihat detail →</button>
          </div>
          <div className="row-strip">
            {HIRA.slice(0, 5).map((x, xi) => (
              <button key={x.id} onClick={() => { setI(xi); speak(x.jp); }} aria-label={x.romaji}>{x.jp}</button>
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal delay={80}>
        <section className="welcome card">
          <span className="hajime jp">はじめまして<em>。</em></span>
          <div>
            <h2>Dari nol, sampai siap kerja di Jepang.</h2>
            <p className="muted" style={{ marginTop: 8 }}>Bahasa Jepang memakai <b>tiga sistem huruf</b> yang bercampur dalam satu kalimat. Fase 1 menyelesaikan dua yang wajib lebih dulu: <b>Hiragana dan Katakana, 92 kana</b>. Belum menyentuh JLPT atau JFT — tanpa kana, lu belum bisa membaca apa pun.</p>
            <div className="cta-row">
              <Link href="/materi" className="btn btn-primary">📚 Masuk ke Materi</Link>
              <Link href="/latihan" className="btn">🎯 Langsung Latihan</Link>
              <Link href="/progres" className="btn">📈 Lihat Progres</Link>
            </div>
            <div className="grid g3" style={{ marginTop: 18 }}>
              <div className="card stat"><b>92</b><span>kana dasar (46×2)</span></div>
              <div className="card stat"><b>+58</b><span>dakuten &amp; yōon per aksara</span></div>
              <div className="card stat"><b>{vocab.length}</b><span>kata siap pakai</span></div>
            </div>
          </div>
        </section>
      </Reveal>

      <div className="grid g4">
        {STEPS.map((s, si) => (
          <Reveal key={s.no} delay={si * 90}>
            <div className="card step" style={{ height: "100%" }}>
              <span className="step-no">{s.no}</span>
              <h3>{s.t}</h3><p>{s.p}</p>
              <Link href={s.href}>{s.cta} →</Link>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}