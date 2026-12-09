"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { baseKnown, grammarKnown, extraKnownCount, kanjiKnownCount, readCount, BAB1_IDS, BAB2_IDS } from "@/lib/stats";
import { PARTICLES } from "@/lib/grammar";
import { blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";
import { Intro, Rules } from "./sections";
import { ParticleIntro, ParticleDetail } from "./Grammar";
import ParticleRules from "./ParticleRules";
import Conversations from "./Conversations";
import ExtraParticles from "./ExtraParticles";
import Numbers from "./Numbers";
import Conjugation from "./Conjugation";
import Verbs from "./Verbs";
import Kanji from "./Kanji";
import Register from "./Register";
import EndParticles from "./EndParticles";
import VerbPatterns from "./VerbPatterns";
import Adjectives from "./Adjectives";
import Demonstratives from "./Demonstratives";
import Potential from "./Potential";
import Conditional from "./Conditional";
import Juju from "./Juju";
import Comparison from "./Comparison";
import Connectors from "./Connectors";
import Nominalization from "./Nominalization";
import KanaTable from "./KanaTable";
import WritePractice from "./WritePractice";
import Flashcards from "./Flashcards";

export const SUBS = [
  { id: "1.1", code: "BAB 1 · SUB 1.1", kanji: "零", title: "Pengenalan 3 Huruf", desc: "Kenapa hiragana dan katakana harus lebih dulu, dan kanji menyusul." },
  { id: "1.2", code: "BAB 1 · SUB 1.2", kanji: "一", title: "Tabel Kana", desc: "五十音 gojūon. Klik sel untuk mendengar, membaca cara ingat, dan menandai hafal." },
  { id: "1.3", code: "BAB 1 · SUB 1.3", kanji: "二", title: "Aturan Baca", desc: "Dakuten, yōon, sokuon, vokal panjang, partikel khusus, dan kana kembar." },
  { id: "1.4", code: "BAB 1 · SUB 1.4", kanji: "三", title: "Latihan Menulis", desc: "書き練習. Trace di kanvas, kecilkan opacity, tulis dari ingatan." },
  { id: "1.5", code: "BAB 1 · SUB 1.5", kanji: "四", title: "Flashcard", desc: "暗記カード. Tebak, buka, nilai jujur. Sekaligus jadwal tinjauan Leitner." },
  { id: "2.1", code: "BAB 2 · SUB 2.1", kanji: "文", title: "Pengantar Partikel", desc: "Peta sembilan partikel dan enam pola kalimat. Tanpa contoh kalimat." },
  ...PARTICLES.map(p => ({ id: p.sub, code: `BAB 2 · SUB ${p.sub}`, kanji: p.jp, title: `${p.jp} — ${p.name}`, desc: p.role })),
  { id: "2.11", code: "BAB 2 · SUB 2.11", kanji: "語", title: "Kalimat Percakapan", desc: "会話文. Semua contoh kalimat dan dialog, bisa lu tambah dan ubah sendiri." },
  { id: "2.12", code: "BAB 2 · SUB 2.12", kanji: "則", title: "Aturan Pemakaian", desc: "助詞の規則. Syarat pakai, kombinasi, urutan blok, dan cara menyusun kalimat." },
  { id: "2.13", code: "BAB 2 · SUB 2.13", kanji: "補", title: "Partikel Pelengkap", desc: "や・から・まで・より・か・ね・よ. Rentang, perbandingan, dan nada bicara." },
  { id: "2.14", code: "BAB 2 · SUB 2.14", kanji: "数", title: "Angka, Waktu & Counter", desc: "数字と助数詞. Alat ubah angka dan jam, tabel counter, tanggal, dan hari." },
  { id: "2.15", code: "BAB 2 · SUB 2.15", kanji: "活", title: "Konjugasi です & ます", desc: "活用. Tabel waktu dan kesopanan, plus sepuluh ekor ます." },
  { id: "2.16", code: "BAB 2 · SUB 2.16", kanji: "動", title: "Kata Kerja & Bentuk て", desc: "動詞の形. Tiga golongan, enam bentuk, dan tujuh aturan bentuk て." },
  { id: "2.17", code: "BAB 2 · SUB 2.17", kanji: "漢", title: "Kanji Pertama", desc: "基礎漢字三十. Tiga puluh kanji paling terpakai, dengan cara ingat dan contoh kata." },
  { id: "2.18", code: "BAB 2 · SUB 2.18", kanji: "敬", title: "Sopan & Santai", desc: "敬語と普通体. Lima tingkat kesopanan, rumus ubah bentuk, dan situasi pemakaiannya." },
  { id: "2.19", code: "BAB 2 · SUB 2.19", kanji: "終", title: "Partikel Akhir", desc: "文末表現. Kalimat percakapan per partikel ujung, dikelompokkan menurut tingkat kesopanan." },
  { id: "2.20", code: "BAB 2 · SUB 2.20", kanji: "接", title: "Pola Bentuk て", desc: "て形の文型. Sedang, meminta, setelah, boleh, dilarang, mencoba, tuntas, persiapan." },
  { id: "2.21", code: "BAB 2 · SUB 2.21", kanji: "経", title: "Pola Bentuk た", desc: "た形の文型. Pernah, sebaiknya, ini dan itu, setelah, baru saja." },
  { id: "2.22", code: "BAB 2 · SUB 2.22", kanji: "否", title: "Pola Bentuk ない", desc: "ない形の文型. Tolong jangan, harus, tidak perlu, sebaiknya jangan, tanpa melakukan." },
  { id: "2.23", code: "BAB 2 · SUB 2.23", kanji: "形", title: "Kata Sifat い & な", desc: "形容詞. Alat ubah bentuk, detektor jenis, enam jebakan, dan enam pola turunan." },
  { id: "2.24", code: "BAB 2 · SUB 2.24", kanji: "指", title: "Kata Tunjuk & Tanya", desc: "こそあど. Peta enam baris empat kolom, jarak psikologis, dan versi sopan." },
  { id: "2.25", code: "BAB 2 · SUB 2.25", kanji: "能", title: "Potensial & Perintah", desc: "可能形と命令形. Bisa melakukan, partikel が, ら抜き, dan tangga kekasaran perintah." },
  { id: "2.26", code: "BAB 2 · SUB 2.26", kanji: "条", title: "Kondisional", desc: "と・ば・たら・なら. Empat cara bilang kalau, alat banding, dan uji cepat memilih." },
  { id: "2.27", code: "BAB 2 · SUB 2.27", kanji: "授", title: "Memberi & Menerima", desc: "授受表現. あげる・くれる・もらう, arah pemberian, bentuk て, dan versi 敬語." },
  { id: "2.28", code: "BAB 2 · SUB 2.28", kanji: "比", title: "Perbandingan", desc: "比較の表現. より・のほうが・いちばん・ほど・くらい, membandingkan dan memperkirakan kadar." },
  { id: "2.29", code: "BAB 2 · SUB 2.29", kanji: "続", title: "Penyambung Kalimat", desc: "接続の表現. ので・けど・し・ても・それに・そして・だから, menyambung alasan dan kontras." },
  { id: "2.30", code: "BAB 2 · SUB 2.30", kanji: "名", title: "Kata Benda Kerja の・こと", desc: "名詞化. Membungkus kalimat jadi kata benda: のがすき, ことができる, ことにする, ことになっている." }
];
export const CHAPTERS = [
  { id: "bab1", label: "BAB 1", title: "Hiragana & Katakana", jp: "仮名", ids: BAB1_IDS },
  { id: "bab2", label: "BAB 2", title: "Tata Bahasa Dasar", jp: "文法", ids: BAB2_IDS }
];
export const BAB2_GROUPS = [
  { id: "partikel", label: "Partikel & Aturan", jp: "助詞", ids: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "2.10", "2.12", "2.13"] },
  { id: "pola", label: "Konjugasi & Pola", jp: "活用と文型", ids: ["2.15", "2.16", "2.20", "2.21", "2.22", "2.25", "2.26", "2.28", "2.29", "2.30"] },
  { id: "kata", label: "Kata, Angka & Kanji", jp: "語彙", ids: ["2.14", "2.17", "2.23", "2.24"] },
  { id: "ragam", label: "Percakapan & Register", jp: "会話", ids: ["2.11", "2.18", "2.19", "2.27"] }
];
function SubReadBar({ sub, title }: { sub: string; title: string }) {
  const subRead = useStore(s => s.subRead);
  const toggleSubRead = useStore(s => s.toggleSubRead);
  const bab = CHAPTERS.find(c => c.ids.includes(sub)) ?? CHAPTERS[0];
  const done = !!subRead[sub];
  const read = readCount(subRead, bab.ids);
  const pct = Math.round(read / bab.ids.length * 100);
  return (
    <div className="subread">
      <div className="subread-t">
        <p className="mini-label" style={{ marginBottom: 4 }}>Sudah dibaca · {bab.label}</p>
        <b>{read} dari {bab.ids.length} sub-bab ditandai paham</b>
        <span className="track" style={{ marginTop: 8 }}>
          <span className="fill" style={{ width: `${pct}%`, background: "linear-gradient(90deg,var(--teal),var(--green))" }} />
        </span>
      </div>
      <button className={`btn ${done ? "btn-ok" : "btn-primary"}`}
        onClick={() => { toggleSubRead(sub); if (!done) blip(true); }}>
        {done ? `✓ "${title}" sudah paham` : `Tandai "${title}" sudah paham`}
      </button>
    </div>
  );
}
export default function MateriClient() {
  const sp = useSearchParams();
  const subRaw = sp.get("sub") ?? "1.1";
  const sub = SUBS.some(s => s.id === subRaw) ? subRaw : "1.1";
  const idx = SUBS.findIndex(s => s.id === sub);
  const memorized = useStore(s => s.memorized);
  const gKnownMap = useStore(s => s.grammarKnown);
  const exMap = useStore(s => s.extraKnown);
  const kjMap = useStore(s => s.kanjiKnown);
  const subRead = useStore(s => s.subRead);
  const known = baseKnown(memorized);
  const gKnown = grammarKnown(gKnownMap);
  const exKnown = extraKnownCount(exMap);
  const kjKnown = kanjiKnownCount(kjMap);
  const [openBab, setOpenBab] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const active = SUBS[idx];
  const activeBab = CHAPTERS.find(c => c.ids.includes(sub)) ?? CHAPTERS[0];
  const particle = PARTICLES.find(p => p.sub === sub);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenBab(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenBab(null); };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { setOpenBab(null); }, [sub]);
  const chapLink = (id: string) => {
    const s = SUBS.find(x => x.id === id)!;
    return (
      <Link key={id} href={`/materi?sub=${id}`} role="menuitem" className={`chap ${sub === id ? "on" : ""}`}>
        <span className="chap-kanji">{s.kanji}</span>
        <span className="chap-t"><small>{s.code}</small><b>{s.title}</b><span>{s.desc}</span></span>
        {sub === id && <span className="chap-check">✓</span>}
      </Link>
    );
  };

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">材</span> Materi · 章と節</p>
        <h1>Materi — tersusun per bab dan sub-bab</h1>
        <div className="head-row">
          <span className="chip static">2 bab · {SUBS.length} sub-bab</span>
          <span className="chip gold static">Kana <b>{known}/92</b></span>
          <span className="chip green static">Partikel <b>{gKnown}/9</b> + <b>{exKnown}/7</b></span>
          <span className="chip blue static">Kanji <b>{kjKnown}/30</b></span>
        </div>
        <p className="muted" style={{ fontSize: 12, marginTop: 12 }}>Halaman ini khusus materi dan alat bantu. Semua kuis dan ujian ada di <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>halaman Latihan →</Link></p>
      </Reveal>

      <nav className="chapter-nav" aria-label="Navigasi bab dan sub-bab" ref={navRef}>
        {CHAPTERS.map(bab => {
          const isActiveBab = bab.id === activeBab.id;
          const open = openBab === bab.id;
          const shown = isActiveBab ? active : SUBS.find(s => s.id === bab.ids[0])!;
          return (
            <div className="chap-drop" key={bab.id}>
              <button className={`chap-btn ${isActiveBab ? "active" : ""}`} onClick={() => setOpenBab(open ? null : bab.id)}
                aria-expanded={open} aria-haspopup="true">
                <span className="kanji-badge">{shown.kanji}</span>
                <span className="chap-btn-t">
                  <small>{bab.label} · {bab.title} · <i className="jp" style={{ fontStyle: "normal" }}>{bab.jp}</i></small>
                  <b>{isActiveBab ? active.title : `${bab.ids.length} sub-bab`}</b>
                </span>
                <span className={`chev ${open ? "open" : ""}`}>▾</span>
              </button>
              <div className={`drop-body ${open ? "open" : ""}`} role="menu" aria-label={`Daftar sub-bab ${bab.label}`}>
                <div className="drop-panel">
                  {bab.id === "bab2"
                    ? BAB2_GROUPS.map(g => (
                      <div key={g.id} className="drop-group">
                        <p className="drop-group-head"><b>{g.label}</b><i className="jp">{g.jp}</i><span>{g.ids.filter(id => subRead[id]).length}/{g.ids.length}</span></p>
                        {g.ids.map(chapLink)}
                      </div>
                    ))
                    : bab.ids.map(chapLink)}
                </div>
              </div>
            </div>
          );
        })}
        <div className="chap-side">
          <Link href="/kamus" className="chip">辞 Kamus →</Link>
        </div>
      </nav>

      <section>
        {sub === "1.1" && <Intro />}
        {sub === "1.2" && <KanaTable initialRow={sp.get("row")} initialScript={sp.get("script")} />}
        {sub === "1.3" && <Rules />}
        {sub === "1.4" && <WritePractice />}
        {sub === "1.5" && <Flashcards initialDeck={sp.get("deck")} />}
        {sub === "2.1" && <ParticleIntro />}
        {particle && <ParticleDetail pid={particle.id} />}
        {sub === "2.11" && <Conversations q={sp.get("q") ?? ""} pid={sp.get("pid") ?? "all"} />}
        {sub === "2.12" && <ParticleRules />}
        {sub === "2.13" && <ExtraParticles />}
        {sub === "2.14" && <Numbers />}
        {sub === "2.15" && <Conjugation />}
        {sub === "2.16" && <Verbs />}
        {sub === "2.17" && <Kanji />}
        {sub === "2.18" && <Register />}
        {sub === "2.19" && <EndParticles />}
        {sub === "2.20" && <VerbPatterns form="te" />}
        {sub === "2.21" && <VerbPatterns form="ta" />}
        {sub === "2.22" && <VerbPatterns form="nai" />}
        {sub === "2.23" && <Adjectives />}
        {sub === "2.24" && <Demonstratives />}
        {sub === "2.25" && <Potential />}
        {sub === "2.26" && <Conditional />}
        {sub === "2.27" && <Juju />}
        {sub === "2.28" && <Comparison />}
        {sub === "2.29" && <Connectors />}
        {sub === "2.30" && <Nominalization />}
        <SubReadBar sub={sub} title={active.title} />
        {!particle && (
          <div className="sub-nav">
            {idx > 0 ? <Link className="btn" href={`/materi?sub=${SUBS[idx - 1].id}`}>← Sebelumnya</Link> : <span />}
            {idx < SUBS.length - 1 && <Link className="btn btn-primary" href={`/materi?sub=${SUBS[idx + 1].id}`}>Berikutnya →</Link>}
          </div>
        )}
      </section>
    </>
  );
}