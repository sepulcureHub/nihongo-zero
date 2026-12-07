"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HIRA } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const STEPS = [
  { no: "STEP 01", t: "Kenali & dengar", p: "Buka tabel, klik kana, dengar bunyi + mnemonik.", href: "/materi?sub=1.2", cta: "Materi → Tabel Kana" },
  { no: "STEP 02", t: "Tulis tangan", p: "Trace di kanvas — otot tangan bantu otak ingat.", href: "/materi?sub=1.4", cta: "Materi → Latihan Tulis" },
  { no: "STEP 03", t: "Hafal aktif", p: "Flashcard: tebak dulu, baru jujur nilai diri.", href: "/materi?sub=1.5", cta: "Materi → Flashcard" },
  { no: "STEP 04", t: "Uji di latihan", p: "Kuis: skor + review kesalahan, streak jalan.", href: "/latihan", cta: "Halaman Latihan →" }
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
          <p className="eyebrow"><span className="kanji-badge">零</span> Pelajaran 00 · Pengenalan Materi</p>
          <h1>Tiga sistem huruf Jepang, dan kenapa kita mulai dari kana</h1>
          <p className="lead">Ini halaman orientasi. Baca sekali, lalu masuk ke <b>Materi</b> — sekarang disusun pakai sistem <b>Bab &amp; Sub-bab</b> biar gampang ditambah materi baru nanti. Kalau mau langsung uji diri, masuk ke <b>Latihan</b>.</p>
          <div className="head-row">
            <span className="chip green static">● Fase 1 aktif</span>
            <span className="chip gold static">Target <b>2–4 minggu</b></span>
          </div>
        </Reveal>
        <Reveal delay={140} className="first-kana">
          <p className="mini-label">Kana pertama lu — klik buat dengar</p>
          <button className="fk jp" onClick={() => speak(k.jp)} aria-label={`Dengar ${k.romaji}`}>{k.jp}</button>
          <span className="fr">{k.romaji}</span>
          <div className="fk-btns">
            <button className="btn btn-primary btn-sm" onClick={() => speak(k.jp)}>🔊 Dengar</button>
            <button className="btn btn-sm" onClick={() => setI(Math.floor(Math.random() * 46))}>⇄ Acak</button>
            <button className="btn btn-sm" onClick={() => openKana("h", i)}>Bedah →</button>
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
            <h2>Mulai dari <span style={{ color: "var(--red)" }}>nol banget</span>, sampai siap kerja ke Jepang.</h2>
            <p className="muted" style={{ marginTop: 8 }}>Bahasa Jepang ditulis pakai <b>3 sistem huruf</b> yang dicampur dalam satu kalimat. Fase 1 kita kuasai dua yang wajib duluan: <b>Hiragana &amp; Katakana (92 kana)</b> — belum nyentuh JLPT/JFT, karena tanpa kana lu nggak bisa baca apa-apa.</p>
            <div className="cta-row">
              <Link href="/materi" className="btn btn-primary">📚 Masuk ke Materi</Link>
              <Link href="/latihan" className="btn">🎯 Langsung Latihan</Link>
              <Link href="/progres" className="btn">📈 Lihat Progres</Link>
            </div>
            <div className="grid g3" style={{ marginTop: 18 }}>
              <div className="card stat"><b>92</b><span>kana dasar (46×2)</span></div>
              <div className="card stat"><b>+58</b><span>dakuten &amp; yōon / aksara</span></div>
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
              <Link href={s.href}>{s.cta}</Link>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}