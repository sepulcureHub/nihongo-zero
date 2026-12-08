"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { DESU_MATRIX, MASU_FORMS } from "@/lib/conjugation";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const NOUNS = [
  { jp: "がくせい", romaji: "gakusei", arti: "pelajar" },
  { jp: "せんせい", romaji: "sensei", arti: "guru" },
  { jp: "かいしゃいん", romaji: "kaisha-in", arti: "karyawan" },
  { jp: "しずか", romaji: "shizuka", arti: "tenang" }
];
export default function Conjugation() {
  const [polite, setPolite] = useState(true);
  const [ni, setNi] = useState(0);
  const noun = NOUNS[ni];
  const rows = useMemo(() => DESU_MATRIX.map(r => ({ ...r, value: polite ? r.polite : r.plain })), [polite]);

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">活</span>
        <div><h2>Konjugasi です dan ます — 活用</h2>
          <p>Satu tabel kecil yang membuka hampir semua kalimat Jepang. Ubah tingkat kesopanan dan lihat seluruh bentuknya berubah bersamaan.</p></div>
      </div>

      <div className="card prose">
        <p>Bahasa Jepang tidak mengubah kata kerja menurut orang atau jumlah. Yang berubah hanya dua hal: <b>waktu</b> (sekarang atau lampau) dan <b>tingkat kesopanan</b> (sopan atau biasa). Positif dan negatif ditambahkan di atas dua sumbu itu.</p>
        <p>Karena itu seluruh sistem bisa diringkas jadi satu tabel empat kotak, lalu ditambah beberapa ekor untuk ajakan, tawaran, keinginan, dan permintaan. Begitu lu memegang tabel ini, lu tidak perlu menghafal ratusan bentuk terpisah — cukup mengganti ekornya.</p>
        <p className="muted">Ini alat bantu untuk melihat pola, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Konjugasi</b>. Kata kerja dan bentuk て dibahas di <Link href="/materi?sub=2.16" style={{ color: "var(--blue)", fontWeight: 700 }}>sub-bab berikutnya</Link>.</p>
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <div className="seg">
          <button className={polite ? "on" : ""} onClick={() => setPolite(true)}>丁寧 Sopan</button>
          <button className={!polite ? "on" : ""} onClick={() => setPolite(false)}>普通 Biasa</button>
        </div>
        {NOUNS.map((x, i) => (
          <button key={x.jp} className={ni === i ? "chip on" : "chip"} onClick={() => setNi(i)}>
            <span className="jp">{x.jp}</span> {x.arti}
          </button>
        ))}
      </div>

      <div className="card">
        <p className="mini-label">です · {polite ? "bentuk sopan" : "bentuk biasa"} — klik untuk mendengar</p>
        <div className="vtbl">
          {rows.map(r => {
            const full = `${noun.jp} ${r.value}`;
            return (
              <button key={r.form} className="vrow" onClick={() => speak(full)}>
                <b className="vrow-a">{r.form}</b>
                <span className="jp vrow-b">{full}</span>
                <span className="vrow-c">{noun.romaji} {r.value}</span>
                <span className="vrow-n">{r.note ?? "🔊"}</span>
              </button>
            );
          })}
        </div>
        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>
          Bentuk biasa dipakai dengan teman dan keluarga, atau di dalam anak kalimat. Bentuk sopan dipakai dengan orang yang belum dekat, atasan, dan pelanggan. Untuk kata sifat い, tabel ini tidak berlaku — kata sifat punya konjugasi sendiri.
        </p>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">ます · sepuluh ekor yang paling sering dipakai</p>
        <p className="muted" style={{ fontSize: 12 }}>Semua contoh memakai たべる (makan). Klik baris untuk mendengar.</p>
        <div className="vtbl">
          {MASU_FORMS.map(f => (
            <button key={f.id} className="vrow" onClick={() => speak(f.example)}>
              <b className="vrow-a">{f.label}</b>
              <span className="jp vrow-b">{f.example}</span>
              <span className="vrow-c">{f.romaji} · {f.arti}</span>
              <span className="vrow-n">{f.suffix} — {f.use}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Urutan menempel ekor</p>
        <div className="slots">
          {[
            { n: 1, label: "Batang kata", mark: "たべ", note: "Buang る untuk grup 2, ubah -u jadi -i untuk grup 1." },
            { n: 2, label: "Ekor waktu", mark: "ます / ました", note: "Menentukan sekarang atau lampau." },
            { n: 3, label: "Ekor negatif", mark: "ません", note: "Mengganti ます, bukan ditambahkan setelahnya." },
            { n: 4, label: "Ekor nada", mark: "か / ね / よ", note: "Selalu paling ujung, setelah semua ekor lain." }
          ].map(s => (
            <div key={s.n} className="slot">
              <div className="slot-head"><span className="slot-n">{s.n}</span><b>{s.label}</b></div>
              <code className="slot-mark jp">{s.mark}</code>
              <p>{s.note}</p>
            </div>
          ))}
        </div>
        <div className="cta-row" style={{ marginTop: 16 }}>
          <Link href="/materi?sub=2.16" className="btn btn-primary">Lanjut ke kata kerja &amp; bentuk て →</Link>
          <Link href="/latihan" className="btn">練 Uji konjugasi →</Link>
        </div>
      </div>
    </Reveal>
  );
}