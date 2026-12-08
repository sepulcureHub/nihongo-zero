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
  { jp: "ほんを よみます", r: "hon o yomimasu", id: "membaca buku" }
];
export function Intro() {
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">零</span>
        <div><h2>Pengenalan — tiga sistem huruf</h2><p>Kenapa hiragana dan katakana harus lebih dulu, dan kanji menyusul belakangan.</p></div>
      </div>
      <div className="grid g3">
        <div className="card"><p className="mini-label" style={{ color: "var(--red)" }}>ひらがな · Hiragana</p>
          <p style={{ fontSize: 13 }} className="muted">Untuk kata asli Jepang dan partikel. 46 huruf dasar, bentuknya melengkung.</p>
          <div className="ex-chips"><Ex jp="あさ" r="asa" id="pagi" /></div></div>
        <div className="card"><p className="mini-label" style={{ color: "var(--blue)" }}>カタカナ · Katakana</p>
          <p style={{ fontSize: 13 }} className="muted">Untuk kata serapan dan nama asing. 46 huruf, bunyinya sama, bentuknya bersudut.</p>
          <div className="ex-chips"><Ex jp="コーヒー" r="kōhī" id="kopi" /></div></div>
        <div className="card"><p className="mini-label" style={{ color: "var(--gold)" }}>漢字 · Kanji</p>
          <p style={{ fontSize: 13 }} className="muted">Simbol makna dari Tiongkok. Sekitar 2.000 untuk kebutuhan sehari-hari. Menyusul di Fase 2.</p>
          <div className="ex-chips"><Ex jp="日本" r="nihon" id="Jepang" /></div></div>
      </div>
      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Ketiga huruf bercampur dalam satu kalimat — klik untuk mendengar</p>
        <button className="word-line" onClick={() => speak("わたしはコーヒーをのみます。")}>
          <b style={{ fontSize: 26 }}>わたしは コーヒーを のみます。</b><span>Watashi wa kōhī o nomimasu.</span><em>Saya minum kopi · 🔊</em>
        </button>
        <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
          <b style={{ color: "var(--red)" }}>わたしは・を・のみます</b> memakai hiragana untuk kata asli dan partikel. <b style={{ color: "var(--blue)" }}>コーヒー</b> memakai katakana karena kata serapan dari &quot;coffee&quot;. Tanpa kana, kalimat sesederhana ini belum bisa lu baca. Karena itu Fase 1 dimulai dari kana.
        </p>
        <Link href="/materi?sub=1.2" className="btn btn-primary" style={{ marginTop: 14 }}>Lanjut ke Tabel Kana →</Link>
      </div>
      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Cara memakai halaman Materi</p>
        <p style={{ fontSize: 13 }} className="muted">
          Kurikulum dibagi jadi <b>bab</b> untuk kelompok besar dan <b>sub-bab</b> untuk materi spesifik. Kalau nanti ada materi baru, cukup menambah bab tanpa membuat tab menumpuk.
          Klik tombol bab di navigasi atas untuk membuka daftar sub-babnya. Setiap sub-bab tampil sendiri, tidak menyambung ke bawah.
          Semua contoh kalimat berkumpul di <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>Kalimat Percakapan →</Link>, dan kosakata ada di <Link href="/kamus" style={{ color: "var(--blue)", fontWeight: 700 }}>Kamus →</Link>.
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
        <div><h2>Aturan baca — yang sering tertukar</h2><p>Dakuten, yōon, sokuon, vokal panjang, partikel khusus, dan kana kembar. Semua contoh bisa diklik untuk mendengar.</p></div>
      </div>
      <div className="toolbar">
        <div className="seg" role="tablist" aria-label="Pilih aksara contoh">
          <button className={script === "h" ? "on" : ""} onClick={() => setScript("h")}>ひらがな</button>
          <button className={script === "k" ? "on" : ""} onClick={() => setScript("k")}>カタカナ</button>
        </div>
        <span className="chip static">{script === "h" ? "Semua contoh dalam hiragana" : "Semua contoh dalam katakana"}</span>
      </div>

      <div className="card">
        <p className="mini-label">1 · Dakuten ゛dan Handakuten ゜ — bunyi berubah</p>
        <p className="muted" style={{ fontSize: 13 }}>Dua titik ゛melunakkan bunyi: k jadi g, s jadi z, t jadi d, h jadi b. Bulatan ゜mengubahnya jadi P. Klik sel untuk mendengar.</p>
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
        <p className="muted" style={{ fontSize: 13 }}>Huruf kolom -i ditambah ゃ, ゅ, atau ょ <b>kecil</b> menjadi satu bunyi gabungan. {script === "h" ? "きゃ" : "キャ"} dibaca kya, bukan ki-ya.</p>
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
          <p className="muted" style={{ fontSize: 13 }}>{script === "h" ? "っ" : "ッ"} kecil menggandakan konsonan berikutnya. Beri jeda satu ketukan sebelum bunyinya.</p>
          <div className="ex-chips">
            {SOKUON.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">4 · Vokal panjang — panjang berbeda, arti berbeda</p>
          <p className="muted" style={{ fontSize: 13 }}>Hiragana menggandakan vokalnya. Katakana memakai ー.</p>
          <div className="ex-chips">
            {CHOUON.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">5 · Partikel khusus — tulisannya beda, bacanya beda</p>
          <p className="muted" style={{ fontSize: 13 }}>
            は dibaca <b>wa</b>, へ dibaca <b>e</b>, を dibaca <b>o</b> — hanya saat menjadi partikel.
            {script === "k" && <> <b style={{ color: "var(--gold)" }}>Partikel selalu ditulis hiragana</b>, bahkan di kalimat yang seluruhnya katakana. Karena itu contoh di bawah tetap hiragana.</>}
          </p>
          <div className="ex-chips">
            {JOSHI.map(x => <Ex key={x.id} jp={x.jp} r={x.r} id={x.id} />)}
          </div>
        </div>
        <div className="card">
          <p className="mini-label">6 · Kana kembar dan huruf kecil-besar</p>
          <p className="muted" style={{ fontSize: 13 }}>Vokal kembar berarti panjang. Huruf kecil dan besar juga bisa mengubah arti sepenuhnya.</p>
          <div className="ex-chips">
            {KEMBAR.map(x => <Ex key={x.id} jp={pick(x)} r={x.r} id={x.id} />)}
          </div>
        </div>
      </div>
    </Reveal>
  );
}