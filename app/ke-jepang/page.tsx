"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore, useUI } from "@/lib/store";
import { baseKnown, fase2Pct, fase3Gate } from "@/lib/stats";
import { Reveal } from "@/components/ui";
const PHASES: { no: string; title: string; jp: string; body: ReactNode; items?: ReactNode[] }[] = [
  { no: "FASE 01", title: "Kana: Hiragana dan Katakana", jp: "仮名",
    body: <>92 kana dasar, dakuten, yōon, dan aturan baca. Selesai kalau latihan campur sudah stabil di <b>90%+</b>.</> },
  { no: "FASE 02", title: "Tata bahasa dasar dan kosakata", jp: "文法",
    body: <>Fase 2 <b>terbuka penuh</b>. Target fase ini bukan cuma hafal pola, tapi bisa menyusun kalimat sendiri dan berinteraksi. Sekarang bentuk bisa, empat kondisional, sistem memberi-menerima, perbandingan, penyambung kalimat, dan nominalisasi の・こと sudah lengkap dengan alat bandingnya.</>,
    items: [
      "Sembilan partikel inti: は・が・を・に・で・へ・と・も・の",
      "Tujuh partikel pelengkap: や・から・まで・より・か・ね・よ",
      "Aturan pemakaian: syarat pakai, kombinasi, urutan blok, tujuh langkah menyusun kalimat",
      "Angka 0–99.999.999, sembilan counter, jam, menit, tanggal, bulan, dan hari",
      "Konjugasi です dan ます: waktu, kesopanan, ajakan, tawaran, keinginan, permintaan",
      "Kata kerja tiga golongan, enam bentuk, dan tujuh aturan bentuk て",
      <>Delapan belas pola bentuk: <b>て</b>, <b>た</b>, dan <b>ない</b> jadi kalimat utuh</>,
      <>Kata sifat <b>い dan な</b>: 58 kata, tujuh bentuk, enam jebakan, enam pola turunan</>,
      <>Kata tunjuk <b>こそあど</b>: enam baris empat kolom, jarak fisik dan psikologis</>,
      <>Bentuk <b>potensial</b>: 20 kata kerja, partikel が, ら抜き, dan lima tingkat perintah</>,
      <>Empat <b>kondisional</b>: と・ば・たら・なら, alat banding dan uji cepat memilih</>,
      <>Sistem <b>授受</b>: あげる・くれる・もらう, bentuk て, dan tiga tingkat 敬語</>,
      "Tiga puluh kanji dasar dengan bacaan on dan kun, cara ingat, dan contoh kata",
      <>Lima tingkat kesopanan: <b>タメ口・普通体・丁寧体・敬語・最敬礼</b> dan tabel 敬語</>,
      <>Dua puluh empat partikel akhir dengan <b>72 kalimat percakapan</b></>,
      "Kalimat percakapan dan dialog A→B yang bisa diputar serta ditambah sendiri",
      "Perbandingan lengkap: より・のほうが・いちばん・ほど・くらい・どのくらい",
      "Penyambung kalimat: ので・けど・でも・し・ても・それに・そして・だから",
      "Kata benda kerja の・こと: のがすき, ことができる, ことにする, ことになっている"
    ] },
  { no: "FASE 03", title: "Target tes: JFT-Basic atau JLPT N5–N4", jp: "試験対策",
    body: <><b>JFT-Basic (A2)</b> dipakai untuk jalur Tokutei Ginō. <b>JLPT N5–N4</b> dipakai banyak program kerja dan sekolah.</>,
    items: ["Drill soal per bagian dengan pembahasan", "Simulasi ujian memakai timer", "Latihan listening bertingkat", "Analisis kelemahan otomatis dari riwayat soal yang salah"] },
  { no: "FASE 04", title: "Jalur kerja ke Jepang", jp: "特定技能・技能実習",
    body: <>Membedah visa dan syarat nyata, bukan mitos agen.</>,
    items: [<><b>Tokutei Ginō</b> (特定技能) — 12 sektor, tes skill dan JFT</>, <><b>Ginō Jisshū</b> (技能実習) — magang teknis, plus dan minusnya</>, <><b>Gijinkoku</b> (技術・人文知識・国際業務) — jalur lulusan D3 atau S1</>, "Dokumen, biaya realistis, dan cara memeriksa agen resmi"] },
  { no: "FASE 05", title: "Bertahan di tempat kerja", jp: "報連相",
    body: <>Bahasa Jepang yang dipakai di tempat kerja, bukan di buku teks.</>,
    items: [<><b>Hōrensō</b> (報連相): lapor, kabari, konsultasi</>, "Keigo lanjutan: sonkeigo dan kenjōgo di situasi nyata", "Etika wawancara (mensetsu) dan jikoshōkai", "Kehidupan sehari-hari: bank, apartemen, rumah sakit"] }
];
export default function KeJepang() {
  const [open, setOpen] = useState(0);
  const router = useRouter();
  const memorized = useStore(s => s.memorized);
  const g = useStore(s => s.grammarKnown);
  const conversations = useStore(s => s.conversations);
  const convKnown = useStore(s => s.convKnown);
  const subRead = useStore(s => s.subRead);
  const extra = useStore(s => s.extraKnown);
  const kanji = useStore(s => s.kanjiKnown);
  const runs = useStore(s => s.runs);
  const kanaPct = Math.round(baseKnown(memorized) / 92 * 100);
  const f2 = fase2Pct(g, conversations, convKnown, subRead, extra, kanji);
  const gate = fase3Gate(g, conversations, convKnown, subRead, extra, kanji, runs);
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">道</span> Peta Jalan · 日本への道</p>
        <h1>Dari nol sampai kerja di Jepang — ini rutenya</h1>
        <p className="lead">Fase 1 dan <b>Fase 2 terbuka penuh</b>. Fase 3 menunggu di balik <b>gerbang kelulusan</b> di bawah. Tetap urut: fondasi yang goyah membuat semua fase setelahnya lebih lambat. Klik tiap fase untuk melihat isinya.</p>
      </Reveal>
      <div className="grid" style={{ gap: 12 }}>
        {PHASES.map((p, i) => {
          const active = i <= 1 || (i === 2 && gate.passed);
          const prog = i === 0 ? kanaPct : i === 1 ? f2 : 0;
          return (
            <Reveal key={p.no} delay={i * 70}>
              <div className={`card phase ${active ? "active" : ""}`}>
                <button className="phase-head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <div><p className="phase-no">{p.no}</p>
                    {active
                      ? <span className="chip green static" style={{ fontSize: 10 }}>{i === 0 ? "SEDANG BERJALAN" : i === 1 ? "TERBUKA PENUH" : "LULUS · TERBUKA"}</span>
                      : <span className="chip static" style={{ fontSize: 10 }}>MENYUSUL</span>}
                  </div>
                  <div className="phase-title"><b>{p.title}</b><span>{p.jp}</span></div>
                  <span className={`chev ${open === i ? "open" : ""}`}>▾</span>
                </button>
                {open === i && (
                  <div className="phase-body">
                    <p className="muted" style={{ fontSize: 13 }}>{p.body}</p>
                    {p.items && <ul>{p.items.map((it, ii) => <li key={ii}>{it}</li>)}</ul>}
                    {active && i <= 1 && (
                      <div style={{ marginTop: 14 }}>
                        <span className="track"><span className="fill" style={{ width: `${prog}%`, background: i === 0 ? "linear-gradient(90deg,var(--red),var(--gold))" : "linear-gradient(90deg,var(--teal),var(--green))" }} /></span>
                        <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>{prog}% dikuasai{i === 1 ? " · partikel inti 25% + pelengkap 10% + kanji 15% + kalimat 20% + sub-bab dibaca 30%" : ""}</p>
                        <Link href={i === 0 ? "/materi?sub=1.2" : "/materi?sub=2.1"} className="btn btn-sm" style={{ marginTop: 10 }}>
                          {i === 0 ? "Lanjut kana →" : "Buka tata bahasa →"}
                        </Link>
                      </div>
                    )}
                    {i === 2 && gate.passed && <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>Gerbang lu sudah lulus. Materi drill JFT/JLPT dibangun di update berikutnya — slot fase ini sudah terbuka buat itu.</p>}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal delay={100}>
        <div className="card" style={{ marginTop: 20 }}>
          <div className="sec-head" style={{ marginBottom: 12 }}>
            <span className="kanji-badge">検</span>
            <div><h2>Gerbang Fase 3 — 卒業テスト</h2><p>Fase 3 terbuka setelah keempat syarat ini lolos. Bukan formalitas — ini bukti fondasi lu siap buat materi ujian.</p></div>
          </div>
          {gate.reqs.map(r => (
            <div key={r.label} className={`gate-req ${r.done ? "done" : ""}`}>
              <span className="gate-ic">{r.done ? "✓" : "…"}</span>
              <b>{r.label}</b>
              <span className="gate-n">{r.cur}/{r.target} {r.unit}</span>
            </div>
          ))}
          {gate.passed ? (
            <div className="cta-row">
              <span className="chip green static">🎓 LULUS — Fase 3 terbuka</span>
              <Link href="/progres" className="btn btn-sm">録 Lihat progres →</Link>
            </div>
          ) : (
            <div className="cta-row">
              <button className="btn btn-primary" onClick={() => { useUI.getState().setGate(true); router.push("/latihan"); }}>🎯 Uji Kelulusan (20 soal campuran) →</button>
              <Link href="/materi?sub=2.1" className="btn">材 Lengkapi materi dulu</Link>
            </div>
          )}
          <p className="muted" style={{ fontSize: 11.5, marginTop: 12 }}>Uji Kelulusan mengambil 20 soal acak dari seluruh materi BAB 2. Skor 90%+ memenuhi syarat rekor kuis — tiga syarat lainnya terisi otomatis dari progres belajar lu.</p>
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div className="card closing seigaiha" style={{ marginTop: 20 }}>
          <span className="seal">零</span>
          <h2>Tujuannya masih jauh, tapi jalannya lurus.</h2>
          <p className="muted" style={{ maxWidth: 560, margin: "10px auto 0", fontSize: 14 }}>Setiap kana yang lu hafal hari ini adalah satu anak tangga. Tidak ada jalan pintas, tapi ada jalan yang efisien — dan lu sedang di jalurnya.</p>
          <p className="ganbatte jp">がんばって！<small>ganbatte · semangat</small></p>
          <p className="kotowaza jp">継続は力なり。</p>
        </div>
      </Reveal>
    </>
  );
}