"use client";
import Link from "next/link";
import { Reveal } from "@/components/ui";
const SECTIONS = [
  { id: "kosakata", kanji: "語", label: "I. Kosa Kata", desc: "Daftar kata baru Bab 1 beserta terjemahan Indonesia." },
  { id: "terjemahan", kanji: "訳", label: "II. Terjemahan", desc: "Terjemahan kalimat contoh dan dialog dari buku utama." },
  { id: "referensi", kanji: "参", label: "III. Referensi & Informasi", desc: "Catatan budaya, konteks pemakaian, dan informasi tambahan." },
  { id: "tatabahasa", kanji: "文", label: "IV. Keterangan Tata Bahasa", desc: "Penjelasan pola kalimat lengkap dengan rumus dan contoh." }
];
export default function BabSatuClient() {
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">皆</span> Minna no Nihongo I · Bab 1</p>
        <h1>Bab 1 — wadah materi pelajaran pertama</h1>
        <p className="lead">Halaman ini menyiapkan struktur Bab 1 mengikuti empat seksi standar Minna no Nihongo. Materinya belum diisi — akan ditambahkan bertahap di update berikutnya, dengan pengelompokan yang sama seperti halaman Materi.</p>
        <div className="head-row">
          <span className="chip gold static">4 seksi</span>
          <span className="chip static">Materi menyusul</span>
          <Link href="/minna" className="chip">← Kembali ke Minna</Link>
        </div>
      </Reveal>
      <nav className="rule-nav" aria-label="Navigasi seksi">
        {SECTIONS.map(s => <a key={s.id} href={`#b1-${s.id}`} className="rule-anchor">{s.label}</a>)}
      </nav>
      {SECTIONS.map(s => (
        <section key={s.id} id={`b1-${s.id}`} className="rule-sec">
          <div className="sec-head"><span className="kanji-badge">{s.kanji}</span><div><h2>{s.label}</h2><p>{s.desc}</p></div></div>
          <div className="empty">Materi {s.label} untuk Bab 1 akan ditambahkan di update berikutnya.</div>
        </section>
      ))}
      <Reveal delay={100}>
        <p className="trap" style={{ marginTop: 18 }}>
          <b>⚠ Catatan:</b> halaman ini baru kerangka. Pengelompokan semua bab nantinya mengikuti pola dropdown bergrup seperti halaman Materi. Materi Bab 1 belum diisi sesuai permintaan.
        </p>
      </Reveal>
    </>
  );
}