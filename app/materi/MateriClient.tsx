"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { baseKnown } from "@/lib/stats";
import { Reveal } from "@/components/ui";
import { Intro, Rules } from "./sections";
import KanaTable from "./KanaTable";
import WritePractice from "./WritePractice";
import Flashcards from "./Flashcards";

export const SUBS = [
  { id: "1.1", code: "BAB 1 · SUB 1.1", kanji: "零", title: "Pengenalan 3 Huruf", desc: "Kenapa hiragana & katakana wajib duluan, dan kanji nyusul belakangan." },
  { id: "1.2", code: "BAB 1 · SUB 1.2", kanji: "一", title: "Tabel Kana", desc: "五十音 gojūon — klik sel buat dengar, baca mnemonik, tandai hafal." },
  { id: "1.3", code: "BAB 1 · SUB 1.3", kanji: "二", title: "Aturan Baca", desc: "Dakuten, yōon, sokuon, vokal panjang, partikel spesial, kana kembar." },
  { id: "1.4", code: "BAB 1 · SUB 1.4", kanji: "三", title: "Latihan Menulis", desc: "書き練習 — trace di kanvas, kecilin opacity, tulis dari ingatan." },
  { id: "1.5", code: "BAB 1 · SUB 1.5", kanji: "四", title: "Flashcard", desc: "暗記カード — tebak, balik, nilai jujur. Yang belum diulang." }
];
export const CHAPTERS = [
  { id: "bab1", label: "BAB 1", title: "Hiragana & Katakana", jp: "仮名", ids: ["1.1", "1.2", "1.3", "1.4", "1.5"] }
];
export default function MateriClient() {
  const sp = useSearchParams();
  const subRaw = sp.get("sub") ?? "1.1";
  const sub = SUBS.some(s => s.id === subRaw) ? subRaw : "1.1";
  const idx = SUBS.findIndex(s => s.id === sub);
  const memorized = useStore(s => s.memorized);
  const known = baseKnown(memorized);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const active = SUBS[idx];
  const bab = CHAPTERS[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setDropOpen(false); };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { setDropOpen(false); }, [sub]);

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">材</span> Materi · 章と節 — Bab &amp; Sub-bab</p>
        <h1>Materi — kurikulum Bab &amp; Sub-bab</h1>
        <div className="head-row">
          <span className="chip static">BAB 1 · Hiragana &amp; Katakana</span>
          <span className="chip static">1 bab · 5 sub-bab</span>
          <span className="chip gold static">Progres <b>{known}/92</b></span>
        </div>
      </Reveal>

      <nav className="chapter-nav" aria-label="Navigasi bab dan sub-bab">
        <div className="chap-drop" ref={dropRef}>
          <button className="chap-btn" onClick={() => setDropOpen(o => !o)} aria-expanded={dropOpen} aria-haspopup="true">
            <span className="kanji-badge">{active.kanji}</span>
            <span className="chap-btn-t">
              <small>{bab.label} · {bab.title} · <i className="jp" style={{ fontStyle: "normal" }}>{bab.jp}</i></small>
              <b>{active.title}</b>
            </span>
            <span className={`chev ${dropOpen ? "open" : ""}`}>▾</span>
          </button>
          <div className={`drop-body ${dropOpen ? "open" : ""}`} role="menu" aria-label="Daftar sub-bab">
            <div className="drop-panel">
              {bab.ids.map(id => {
                const s = SUBS.find(x => x.id === id)!;
                return (
                  <Link key={id} href={`/materi?sub=${id}`} role="menuitem" className={`chap ${sub === id ? "on" : ""}`}>
                    <span className="chap-kanji">{s.kanji}</span>
                    <span className="chap-t"><small>{s.code}</small><b>{s.title}</b><span>{s.desc}</span></span>
                    {sub === id && <span className="chap-check">✓</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="chap-side">
          <Link href="/kamus" className="chip">辞 Kamus →</Link>
        </div>
      </nav>

      <section>
        {sub === "1.1" && <Intro />}
        {sub === "1.2" && <KanaTable initialRow={sp.get("row")} initialScript={sp.get("script")} />}
        {sub === "1.3" && <Rules />}
        {sub === "1.4" && <WritePractice />}
        {sub === "1.5" && <Flashcards />}
        <div className="sub-nav">
          {idx > 0
            ? <Link className="btn" href={`/materi?sub=${SUBS[idx - 1].id}`}>← Sebelumnya</Link>
            : <span />}
          {idx < SUBS.length - 1 && <Link className="btn btn-primary" href={`/materi?sub=${SUBS[idx + 1].id}`}>Berikutnya →</Link>}
        </div>
      </section>
    </>
  );
}