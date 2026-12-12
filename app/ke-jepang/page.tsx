"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
const KANA_TOTAL = 208;
const PARTIKEL_TOTAL = 16;
const SUB_TOTAL = 35;
interface KjItem { t: string; state: "done" | "todo" | "lock" }
interface KjPhase { kanji: string; label: string; jp: string; target: string; desc: string; items: KjItem[]; pct: number | null; accent: string }
export default function KeJepangPage() {
  const [open, setOpen] = useState<number | null>(0);
  const memorized = useStore(s => s.memorized) ?? {};
  const grammarKnown = useStore(s => s.grammarKnown) ?? {};
  const convKnown = useStore(s => s.convKnown) ?? {};
  const subRead = useStore(s => s.subRead) ?? {};
  const conversations = useStore(s => s.conversations) ?? [];
  const badges = useStore(s => s.unlockedBadges) ?? [];
  const kana = Object.keys(memorized).length;
  const partikel = Object.keys(grammarKnown).length;
  const conv = Object.keys(convKnown).length;
  const sub = Object.keys(subRead).length;
  const convTotal = conversations.length || 36;
  const p1 = Math.min(100, Math.round(kana / KANA_TOTAL * 100));
  const p2 = Math.min(100, Math.round(40 * Math.min(partikel / PARTIKEL_TOTAL, 1) + 30 * Math.min(conv / convTotal, 1) + 30 * Math.min(sub / SUB_TOTAL, 1)));
  const st = (done: boolean): "done" | "todo" => (done ? "done" : "todo");
  const phases: KjPhase[] = [
    { kanji: "一", label: "Fondasi: Aksara & Bunyi", jp: "仮名・発音", accent: "var(--red)", pct: p1, target: "208 kana + baca kalimat campuran",
      desc: "Gerbang pertama. Tanpa kana lu nggak bisa baca apa pun, jadi pos ini sengaja dikunci sampai stabil sebelum pos berikutnya terbuka.",
      items: [
        { t: "92 kana dasar — 46 hiragana + 46 katakana", state: st(kana >= 92) },
        { t: "dakuten, handakuten & yōon (+116 kana)", state: st(kana >= KANA_TOTAL) },
        { t: "mora, vokal panjang, sokuon & pitch accent dasar", state: st(Boolean(subRead["1.3"])) },
        { t: "latihan tulis kanvas + flashcard SRS", state: st(Boolean(subRead["1.4"]) && Boolean(subRead["1.5"])) }
      ] },
    { kanji: "二", label: "Bahasa Jepang Dasar untuk Hidup", jp: "初級・A2", accent: "var(--gold)", pct: p2, target: "setara JLPT N5 / JFT-Basic A2",
      desc: "Bahasa buat bertahan sehari-hari: belanja, nanya jalan, ke klinik, kenalan di tempat kerja. Bobot progres: partikel 40% · kalimat dihafal 30% · sub-bab dibaca 30%.",
      items: [
        { t: "16 partikel (9 inti + 7 pelengkap) + aturan pemakaian", state: st(partikel >= PARTIKEL_TOTAL) },
        { t: "konjugasi kelompok 1/2/3: て/た/ない, potensial, kondisional, 授受", state: "done" },
        { t: "register sopan/santai + 24 partikel akhir", state: "done" },
        { t: "30 kanji pertama + angka, jam, counter", state: "done" },
        { t: "Minna no Nihongo Buku I (Pelajaran 1–25)", state: "todo" },
        { t: "±300 kosakata harian bertahap", state: "lock" }
      ] },
    { kanji: "三", label: "Sertifikasi Bahasa", jp: "JFT-Basic・JLPT", accent: "var(--blue)", pct: null, target: "lolos JFT-Basic A2 / JLPT N4",
      desc: "JFT-Basic (CBT via Prometric di beberapa kota Indonesia) adalah gerbang bahasa wajib Tokutei Ginou No.1; JLPT N4/N5 diterima banyak sektor dan perusahaan. Formatnya empat bagian: moji-goi, bunpou, dokkai, choukai.",
      items: [
        { t: "drill moji & goi (aksara + kosakata)", state: "lock" },
        { t: "drill bunpou (tata bahasa)", state: "lock" },
        { t: "drill dokkai (membaca) + manajemen waktu", state: "lock" },
        { t: "drill choukai (mendengar) audio bertingkat", state: "lock" },
        { t: "simulasi CBT ber-timer dengan skor & pembahasan", state: "lock" }
      ] },
    { kanji: "四", label: "Ujian Keterampilan & Pilih Sektor", jp: "技能試験・分野", accent: "var(--blue)", pct: null, target: "lolos skill test 1 sektor",
      desc: "Tokutei Ginou No.1 membuka 14 sektor (kaigo, food service, construction, agriculture, fishery, accommodation, dan lain-lain). Tiap sektor punya ujian keterampilannya sendiri — pilih yang cocok sama latar belakang dan fisik lu, bukan yang lagi ramai.",
      items: [
        { t: "peta 14 sektor Tokutei Ginou + syarat & gaji tipikal", state: "lock" },
        { t: "contoh soal ujian keterampilan sektor populer (food service, care, construction)", state: "lock" },
        { t: "mencocokkan sektor dengan latar belakang & kondisi lu", state: "lock" },
        { t: "jadwal, biaya, dan lokasi ujian keterampilan di Indonesia", state: "lock" }
      ] },
    { kanji: "五", label: "Matching, Dokumen & Pra-Keberangkatan", jp: "送り出し・ビザ", accent: "var(--blue)", pct: null, target: "COE → visa → berangkat",
      desc: "Fase paling rawan biaya tak resmi. Lu bakal pegang alur nyata: matching dengan perusahaan (lewat PPMI berizin atau job fair), COE dari Jepang, visa di kedutaan, medical check, sampai orientasi pra-keberangkatan. Timeline realistis 6–12 bulan.",
      items: [
        { t: "cara cek PPMI / sending organization berizin (SISKOP2MI)", state: "lock" },
        { t: "alur & timeline: matching → COE → visa → tiket (6–12 bulan)", state: "lock" },
        { t: "rincian biaya resmi vs pungutan liar", state: "lock" },
        { t: "baca kontrak: gaji, jam kerja, lembur, asuransi, support plan", state: "lock" }
      ] },
    { kanji: "六", label: "Tahun Pertama di Jepang", jp: "生活・仕事", accent: "var(--green)", pct: null, target: "bertahan 12 bulan pertama",
      desc: "Setelah mendarat: kartu residen di bandara, daftar balai kota, buka rekening, My Number, sampai baca slip gaji dan budaya hourensou di tempat kerja. Ini yang bikin orang betah atau pulang cepat.",
      items: [
        { t: "7 hari pertama: kartu residen, jūminhyō, bank, My Number", state: "lock" },
        { t: "baca slip gaji & potongan (kenkō hoken, kōsei nenkin, zeikin)", state: "lock" },
        { t: "hourensou + keigo dasar di tempat kerja", state: "lock" },
        { t: "perpanjangan status tinggal & laporan ke imigrasi", state: "lock" }
      ] },
    { kanji: "七", label: "Jangka Panjang: Naik Kelas", jp: "キャリア", accent: "var(--green)", pct: null, target: "No.2 / eiju / pulang siap",
      desc: "Rencana setelah stabil: naik ke Tokutei Ginou No.2 (bisa bawa keluarga), JLPT N3/N2 buat naik gaji dan pindah kerja, jalur eiju (permanent residency), sampai perencanaan pulang yang rapi lewat nenkin lump-sum.",
      items: [
        { t: "syarat & ujian Tokutei Ginou No.2 (bawa keluarga)", state: "lock" },
        { t: "JLPT N3/N2 untuk naik gaji & pindah perusahaan", state: "lock" },
        { t: "poin Highly-Skilled & jalur eiju (permanent residency)", state: "lock" },
        { t: "perencanaan pulang: nenkin lump-sum & pajak akhir", state: "lock" }
      ] }
  ];
  const N = phases.length;
  const firstOpen = phases.findIndex(ph => ph.pct !== null && ph.pct < 100);
  const activeIdx = firstOpen >= 0 ? firstOpen : Math.max(0, phases.findIndex(ph => ph.pct === null));
  const frac = phases[activeIdx].pct ?? 0;
  const roadPct = Math.min(96, (activeIdx + frac / 100) / N * 100);
  const statusOf = (ph: KjPhase, i: number) => ph.pct === null ? "MENYUSUL" : ph.pct >= 100 ? "TUNTAS" : i === activeIdx ? "AKTIF · LU DI SINI" : "AKTIF SEBAGIAN";
  const petals = [6, 18, 31, 44, 58, 71, 84, 93];
  return (
    <>
      <div className="kj-hero">
        <span className="kj-hero-jp" aria-hidden>日本への道</span>
        <span className="kj-petals" aria-hidden>
          {petals.map((left, i) => (
            <span key={left} className="kj-petal" style={{ left: `${left}%`, animationDuration: `${7 + i * 1.3}s`, animationDelay: `${i * 0.9}s` }}>
              <i style={{ animationDuration: `${2.4 + (i % 3) * 0.8}s`, fontSize: `${13 + (i % 4) * 4}px` }}>🌸</i>
            </span>
          ))}
        </span>
        <p className="eyebrow"><span className="kanji-badge">道</span> Peta Jalan · 日本への道</p>
        <h1>Dari nol sampai menginjakkan kaki di Jepang</h1>
        <p className="lead">Tujuh pos pendakian, satu jalur lurus, tanpa mitos agen. Pos yang udah lu lewati tercap hijau, pos tempat lu berdiri sekarang berdenyut merah, dan pos yang belum dibuka jujur ditandai menyusul. Klik tiap pos buat bedah isinya sampai ke detail biaya dan timeline.</p>
        <div className="head-row">
          <span className="chip gold static">Pos 1 · {p1}% kana</span>
          <span className="chip static">Pos 2 · {p2}%</span>
          <span className="chip green static"><i className="kj-ico">🏅</i> {badges.length} achievement</span>
          <span className="chip blue static"><i className="kj-ico">⛩</i> lu di pos {activeIdx + 1} dari {N}</span>
        </div>
        <div className="kj-lamps" aria-hidden>
          <span className="kj-lamp">🏮</span><span className="kj-lamp" style={{ animationDelay: ".5s" }}>⛩</span><span className="kj-lamp" style={{ animationDelay: "1s" }}>🏮</span><span className="kj-lamp" style={{ animationDelay: "1.5s" }}>🎋</span><span className="kj-lamp" style={{ animationDelay: "2s" }}>🏮</span>
        </div>
      </div>
      <div className="kj-wave" aria-hidden />
      <div className="kj-road">
        <span className="kj-line" aria-hidden><i className="kj-line-fill" style={{ height: `${roadPct}%` }} /></span>
        <span className="kj-traveler" style={{ top: `${roadPct}%` }} aria-hidden>🚶</span>
        {phases.map((ph, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          const isOpen = open === i;
          const status = statusOf(ph, i);
          const doneAll = ph.pct !== null && ph.pct >= 100;
          return (
            <div key={ph.kanji} className={`kj-stop ${side} ${doneAll ? "done" : i === activeIdx ? "on" : ""}`} style={{ animationDelay: `${i * 80}ms` }}>
              <span className="kj-node">
                <span className="kj-hanko" style={{ borderColor: doneAll ? "var(--green)" : i === activeIdx ? "var(--red)" : "var(--line)", color: doneAll ? "var(--green)" : i === activeIdx ? "var(--red)" : "var(--ink2)" }}>{ph.kanji}</span>
                {ph.pct !== null && <span className="muted" style={{ display: "block", textAlign: "center", fontSize: 11, marginTop: 4 }}>{ph.pct}%</span>}
              </span>
              <div className="kj-card">
                <button className="kj-head" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                  <span className="kj-title">
                    <b>{ph.label}</b>
                    <small className="muted jp">{ph.jp}</small>
                  </span>
                  <span className={`chip static ${doneAll ? "green" : i === activeIdx ? "gold" : ""}`}>{status}</span>
                  <span className={`kj-chev ${isOpen ? "up" : ""}`} aria-hidden>▾</span>
                </button>
                <div className="kj-open" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="kj-open-in">
                    <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>{ph.desc}</p>
                    <p className="chip gold static" style={{ marginTop: 10 }}><i className="kj-ico">🎯</i> {ph.target}</p>
                    {ph.pct !== null && (
                      <span className="kj-meter" aria-hidden><i style={{ width: `${ph.pct}%`, background: ph.accent }} /></span>
                    )}
                    <div className="kj-items">
                      {ph.items.map(it => (
                        <p key={it.t} className={`kj-item ${it.state === "lock" ? "lock" : ""}`}>
                          <i className={`kj-ico ${it.state === "done" ? "ok" : ""}`} aria-hidden>{it.state === "done" ? "✓" : it.state === "lock" ? "🔒" : "○"}</i>
                          <span>{it.t}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="kj-summit">
        <span className="kj-fuji" aria-hidden>🗻</span>
        <h2 style={{ fontSize: 22, marginTop: 6 }}>Puncaknya: kerja & hidup di Jepang</h2>
        <p className="muted" style={{ fontSize: 13.5, marginTop: 6, maxWidth: 560, marginInline: "auto" }}>Gerbangnya masih jauh, tapi jalannya lurus dan terukur. Setiap kana yang lu hafal hari ini adalah satu anak tangga — nggak ada jalan pintas, tapi ada jalan yang efisien, dan lu lagi berdiri di atasnya.</p>
        <p style={{ marginTop: 14 }}><span className="kj-stamp" aria-hidden>継続は力なり</span></p>
        <p className="muted" style={{ fontSize: 12, marginTop: 10 }}>keinryoku wa chikara nari · melanjutkan adalah kekuatan</p>
      </div>
    </>
  );
}