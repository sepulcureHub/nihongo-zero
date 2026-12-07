"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { baseKnown, fase2Pct } from "@/lib/stats";
import { Reveal } from "@/components/ui";

const PHASES: { no: string; title: string; jp: string; body: ReactNode; items?: ReactNode[] }[] = [
  { no: "FASE 01", title: "Kana: Hiragana + Katakana", jp: "仮名",
    body: <>92 kana dasar + dakuten + yōon + aturan baca. Selesai kalau latihan campur udah stabil di <b>90%+</b>.</> },
  { no: "FASE 02", title: "Kosakata & tata bahasa dasar", jp: "文法",
    body: <>Fondasi kalimat sehari-hari. <b>9 partikel inti</b>, <b>aturan pemakaian</b>, dan <b>kalimat percakapan berdialog</b> udah kebuka di Materi BAB 2. Progres fase ini dihitung dari partikel yang dipahami, kalimat yang dihafal, dan sub-bab yang lu tandai paham.</>,
    items: ["9 partikel inti: は・が・を・に・で・へ・と・も・の", "Aturan pemakaian: syarat pakai, kombinasi, urutan blok, 7 langkah menyusun kalimat", "Kalimat percakapan + dialog A→B yang bisa diputar dan ditambah sendiri", "Pola です/ます dan konjugasi dasar — menyusul", "Angka, jam, tanggal, counter (〜つ・〜人・〜枚) — menyusul", "Kata kerja ます／ません／ました + bentuk て — menyusul", "±300 kosakata harian & 30 kanji pertama — menyusul"] },
  { no: "FASE 03", title: "Target tes: JFT-Basic / JLPT N5–N4", jp: "試験対策",
    body: <><b>JFT-Basic (A2)</b> dipakai buat jalur Tokutei Ginō; <b>JLPT N5–N4</b> buat banyak program kerja &amp; sekolah.</>,
    items: ["Drill soal per bagian + pembahasan", "Simulasi ujian dengan timer", "Latihan listening bertingkat", "Analisis kelemahan otomatis dari riwayat salah"] },
  { no: "FASE 04", title: "Jalur kerja ke Jepang", jp: "特定技能・技能実習",
    body: <>Bedah visa dan syarat nyata, bukan mitos agen.</>,
    items: [<><b>Tokutei Ginō</b> (特定技能) — 12 sektor, tes skill + JFT</>, <><b>Ginō Jisshū</b> (技能実習) — magang teknis, plus-minusnya</>, <><b>Gijinkoku</b> (技術・人文知識・国際業務) — jalur lulusan D3/S1</>, "Dokumen, biaya realistis, dan cara cek agen resmi"] },
  { no: "FASE 05", title: "Survival kerja & budaya", jp: "報連相",
    body: <>Bahasa Jepang yang dipakai di tempat kerja, bukan di buku teks.</>,
    items: [<><b>Hōrensō</b> (報連相): lapor — kabar — konsultasi</>, "Keigo dasar: sonkeigo & kenjōgo yang kepakai", "Etika wawancara (mensetsu) dan jikoshōkai", "Kehidupan sehari-hari: bank, apartemen, rumah sakit"] }
];
export default function KeJepang() {
  const [open, setOpen] = useState(0);
  const memorized = useStore(s => s.memorized);
  const g = useStore(s => s.grammarKnown);
  const conversations = useStore(s => s.conversations);
  const convKnown = useStore(s => s.convKnown);
  const subRead = useStore(s => s.subRead);
  const kanaPct = Math.round(baseKnown(memorized) / 92 * 100);
  const f2 = fase2Pct(g, conversations, convKnown, subRead);
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">道</span> Peta Jalan · 日本への道</p>
        <h1>Dari nol → kerja ke Jepang — ini rutenya</h1>
        <p className="lead">Fase 1 dan <b>fase 2 udah kebuka</b>. Tetap urut: fondasi kana yang goyah bikin semua fase setelahnya lambat. Klik tiap fase buat lihat isinya.</p>
      </Reveal>
      <div className="grid" style={{ gap: 12 }}>
        {PHASES.map((p, i) => {
          const active = i <= 1;
          const prog = i === 0 ? kanaPct : i === 1 ? f2 : 0;
          return (
            <Reveal key={p.no} delay={i * 70}>
              <div className={`card phase ${active ? "active" : ""}`}>
                <button className="phase-head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <div><p className="phase-no">{p.no}</p>
                    {active
                      ? <span className="chip green static" style={{ fontSize: 10 }}>AKTIF{i === 1 ? " · SEBAGIAN DIBUKA" : " · LU DI SINI"}</span>
                      : <span className="chip static" style={{ fontSize: 10 }}>MENYUSUL</span>}
                  </div>
                  <div className="phase-title"><b>{p.title}</b><span>{p.jp}</span></div>
                  <span className={`chev ${open === i ? "open" : ""}`}>▾</span>
                </button>
                {open === i && (
                  <div className="phase-body">
                    <p className="muted" style={{ fontSize: 13 }}>{p.body}</p>
                    {p.items && <ul>{p.items.map((it, ii) => <li key={ii}>{it}</li>)}</ul>}
                    {active && (
                      <div style={{ marginTop: 14 }}>
                        <span className="track"><span className="fill" style={{ width: `${prog}%`, background: i === 0 ? "linear-gradient(90deg,var(--red),var(--gold))" : "linear-gradient(90deg,var(--teal),var(--green))" }} /></span>
                        <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>{prog}% dikuasai{i === 1 ? " · partikel 40% + kalimat 30% + sub-bab dibaca 30%" : ""}</p>
                        <Link href={i === 0 ? "/materi?sub=1.2" : "/materi?sub=2.1"} className="btn btn-sm" style={{ marginTop: 10 }}>
                          {i === 0 ? "Lanjut kana →" : "Buka tata bahasa →"}
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={120}>
        <div className="card closing seigaiha" style={{ marginTop: 20 }}>
          <span className="seal">零</span>
          <h2>Gerbangnya masih jauh, tapi jalannya lurus.</h2>
          <p className="muted" style={{ maxWidth: 560, margin: "10px auto 0", fontSize: 14 }}>Setiap kana yang lu hafal hari ini adalah satu anak tangga. Nggak ada jalan pintas — tapi ada jalan yang efisien, dan lu lagi di jalurnya.</p>
          <p className="ganbatte jp">がんばって！<small>ganbatte · semangat!</small></p>
          <p className="kotowaza jp">継続は力なり。</p>
        </div>
      </Reveal>
    </>
  );
}