"use client";
import { useState } from "react";
import Link from "next/link";
import { DAK_H, DAK_K, YOO_H, YOO_K, type Script } from "@/lib/kana";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

function Ex({ jp, r, id }: { jp: string; r: string; id: string }) {
  return <button className="ex" onClick={() => speak(jp)}><b>{jp}</b><span>{r}</span><em>{id} · 🔊</em></button>;
}
type Pair = { h: string; k: string; r: string; id: string };
const SOKUON: Pair[] = [
  { h: "きって", k: "キッテ", r: "kitte", id: "prangko" },
  { h: "がっこう", k: "ガッコウ", r: "gakkō", id: "sekolah" },
  { h: "ちょっと", k: "チョット", r: "chotto", id: "sebentar" }
];
const CHOUON: Pair[] = [
  { h: "おばさん", k: "オバサン", r: "obasan", id: "bibi" },
  { h: "おばあさん", k: "オバアサン", r: "obāsan", id: "nenek" },
  { h: "おじさん", k: "オジサン", r: "ojisan", id: "om" },
  { h: "おじいさん", k: "オジイサン", r: "ojiisan", id: "kakek" },
  { h: "ラーメン", k: "ラーメン", r: "rāmen", id: "ramen" }
];
const KEMBAR: Pair[] = [
  { h: "おおきい", k: "オオキイ", r: "ōkii", id: "besar" },
  { h: "きょう", k: "キョウ", r: "kyō", id: "hari ini" },
  { h: "きよう", k: "キヨウ", r: "kiyō", id: "cekatan" },
  { h: "びょうき", k: "ビョウキ", r: "byōki", id: "sakit" },
  { h: "びよう", k: "ビヨウ", r: "biyō", id: "kecantikan" }
];
const JOSHI = [
  { jp: "わたしは がくせいです", r: "watashi wa gakusei desu", id: "saya pelajar" },
  { jp: "にほんへ いきます", r: "nihon e ikimasu", id: "pergi ke Jepang" },
  { jp: "ほんを よみます", r: "hon o yomimasu", id: "baca buku" }
];
export function Intro() {
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">零</span>
        <div><h2>Pengenalan — tiga sistem huruf</h2><p>Kenapa hiragana &amp; katakana wajib duluan, dan kanji nyusul belakangan.</p></div>
      </div>
      <div className="grid g3">
        <div className="card"><p className="mini-label" style={{ color: "var(--red)" }}>ひらがな · Hiragana</p>
          <p style={{ fontSize: 13 }} className="muted">Buat kata asli Jepang &amp; partikel. 46 huruf dasar, bentuknya melengkung luwes.</p>
          <div className="ex-chips"><Ex jp="あさ" r="asa" id="pagi" /></div></div>
        <div className="card"><p className="mini-label" style={{ color: "var(--blue)" }}>カタカナ · Katakana</p>
          <p style={{ fontSize: 13 }} className="muted">Buat kata serapan &amp; nama asing. 46 huruf, bunyi sama persis, bentuknya bersudut tegas.</p>
          <div className="ex-chips"><Ex jp="コーヒー" r="kōhī" id="kopi" /></div></div>
        <div className="card"><p className="mini-label" style={{ color: "var(--gold)" }}>漢字 · Kanji</p>
          <p style={{ fontSize: 13 }} className="muted">Simbol makna dari Tiongkok. ±2.000 buat sehari-hari. Nyusul di Fase 2 — jangan duluan.</p>
          <div className="ex-chips"><Ex jp="日本" r="nihon" id="Jepang" /></div></div>
      </div>
      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Tiga huruf dicampur dalam satu kalimat — klik buat dengar</p>
        <button className="word-line" onClick={() => speak("わたしはコーヒーをのみます。")}>
          <b style={{ fontSize: 26 }}>わたしは コーヒーを のみます。</b><span>Watashi wa kōhī o nomimasu.</span><em>Saya minum kopi · 🔊</em>
        </button>
        <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
          <b style={{ color: "var(--red)" }}>わたしは・を・のみます</b> = hiragana (kata asli + partikel) · <b style={{ color: "var(--blue)" }}>コーヒー</b> = katakana (serapan &quot;coffee&quot;). Tanpa kana, lu nggak bisa baca kalimat sesimpel ini. Makanya Fase 1 = kana dulu, non-negotiable.
        </p>
        <Link href="/materi?sub=1.2" className="btn btn-primary" style={{ marginTop: 14 }}>Lanjut ke Tabel Kana →</Link>
      </div>
      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Cara pakai halaman Materi</p>
        <p style={{ fontSize: 13 }} className="muted">
          Kurikulum dibagi jadi <b>Bab</b> (kelompok besar) dan <b>Sub-bab</b> (materi spesifik) — kalau nanti ada materi baru tinggal nambah bab tanpa bikin tab numpuk.
          Klik tombol bab di navigasi atas buat buka daftar sub-babnya; tiap sub-bab tampil sendiri, nggak lanjut scroll ke bawah.
          <b> Kosakata</b> sekarang punya rumah sendiri di halaman <Link href="/kamus" style={{ color: "var(--blue)", fontWeight: 700 }}>Kamus →</Link> (ada di sidebar).
        </p>
      </div>
    </Reveal>
  );
}
export function Rules() {
  const [script, setScript] = useState<Script>("h");
  const dak = script === "h" ? DAK_H : DAK_K;
  const yoo = script === "h" ? YOO_H : YOO_K;
  const pick = (x: Pair) => script === "h" ? x.h : x.k;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">二</span>
        <div><h2>Aturan baca — yang bikin pemula ketuker</h2><p>Dakuten, yōon, sokuon, vokal panjang, partikel spesial, dan kana kembar. Semua contohnya bisa diklik buat didengar.</p></div>
      </div>
      <div className="toolbar">
        <div className="seg" role="tablist" aria-label="Pilih aksara contoh">
          <button className={script === "h" ? "on" : ""} onClick={() => setScript("h")}>ひらがな</button>
          <button className={script === "k" ? "on" : ""} onClick={() => setScript("k")}>カタカナ</button>
        </div>
        <span className="chip static">{script === "h" ? "Semua contoh dalam hiragana" : "Semua contoh dalam katakana"}</span>
      </div>

      <div className="card">
        <p className="mini-label">1 · Dakuten ゛&amp; Handakuten ゜ — bunyi berubah</p>
        <p className="muted" style={{ fontSize: 13 }}>Dua titik ゛melunakkan bunyi (k→g, s→z, t→d, h→b), bulatan ゜jadi P. Klik sel buat dengar.</p>
        <div className="tbl-scroll">
          <div className="mini-table mt5" style={{ minWidth: 360 }}>
            {dak.map(k => (
              <button key={k.id} className="mcell" onClick={() => speak(k.jp)}><b>{k.jp}</b><span>{k.romaji}</span></button>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">2 · Yōon ゃゅょ — dua huruf, satu bunyi</p>
        <p className="muted" style={{ fontSize: 13 }}>Huruf kolom -i + ゃ/ゅ/ょ <b>kecil</b> = satu bunyi gabungan. {script === "h" ? "きゃ" : "キャ"} = kya, bukan ki-ya.</p>
        <div className="tbl-scroll">
          <div className="mini-table mt3" style={{ minWidth: 240, maxWidth: 380 }}>
            {yoo.map(k => (
              <button key={k.id} className="mcell" onClick={() => speak(k.jp)}><b>{k.jp}</b><span>{k.romaji}</span></button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <div className="card">
          <p className="mini-label">3 · Sokuon っ/ッ — jeda satu ketuk</p>
          <p className="muted" style={{ fontSize: 13 }}>{script === "h" ? "っ" : "ッ"} kecil = konsonan berikutnya digandakan. Jeda satu ketukan sebelum bunyi.</p>
          <div className="ex-chips">
            {SOKUON.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">4 · Vokal panjang — beda panjang, beda arti</p>
          <p className="muted" style={{ fontSize: 13 }}>Hiragana gandakan vokalnya; katakana pakai ー.</p>
          <div className="ex-chips">
            {CHOUON.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">5 · Partikel spesial — ditulis beda, dibaca beda</p>
          <p className="muted" style={{ fontSize: 13 }}>
            は dibaca <b>wa</b>, へ dibaca <b>e</b>, を dibaca <b>o</b> — cuma kalau jadi partikel.
            {script === "k" && <> <b style={{ color: "var(--gold)" }}>Partikel selalu ditulis hiragana</b>, bahkan di kalimat full katakana — makanya contoh di bawah tetap hiragana.</>}
          </p>
          <div className="ex-chips">
            {JOSHI.map(x => <Ex key={x.id} jp={x.jp} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">6 · Kana kembar &amp; kecil-besar</p>
          <p className="muted" style={{ fontSize: 13 }}>Vokal kembar = panjang. Huruf kecil vs besar juga beda arti total.</p>
          <div className="ex-chips">
            {KEMBAR.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
      </div>
    </Reveal>
  );
}