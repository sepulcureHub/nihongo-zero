"use client";
import { useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";
import { INTRO_FEATURES, INTRO_SCRIPTS, INTRO_FOREIGN, INTRO_LONG_PAIRS, INTRO_LONG_KATA, INTRO_N, INTRO_SOKUON_PAIRS, INTRO_SOKUON_WORDS, INTRO_YOON_PAIRS, INTRO_YOON_WORDS, INTRO_DEVOICE, INTRO_ACCENT, INTRO_ACCENT_PAIRS, INTRO_CLASS, INTRO_GREET, INTRO_QUIZ, type IntroWord, type IntroPair } from "@/lib/minnaIntro";
function Ex({ x }: { x: IntroWord }) {
  return <button className="ex" onClick={() => speak(x.jp)}><b className="jp">{x.jp}</b><span>{x.r}</span><em>{x.id} · 🔊</em></button>;
}
function Pairs({ pairs }: { pairs: IntroPair[] }) {
  return (
    <div className="grid g2" style={{ marginTop: 12 }}>
      {pairs.map((p, i) => (
        <div key={i} className="mini-card" style={{ marginTop: 0 }}>
          <div className="ex-chips" style={{ marginTop: 0 }}><Ex x={p.a} /><Ex x={p.b} /></div>
        </div>
      ))}
    </div>
  );
}
const NAV = [
  { id: "ciri", label: "Ciri khas" }, { id: "aksara", label: "Aksara" }, { id: "mora", label: "Kana & mora" },
  { id: "panjang", label: "Vokal panjang" }, { id: "n", label: "ん" }, { id: "sokuon", label: "っ" },
  { id: "yoon", label: "Yōon" }, { id: "ga", label: "が & devoicing" }, { id: "aksen", label: "Aksen & intonasi" },
  { id: "kelas", label: "Ungkapan kelas" }, { id: "salam", label: "Salam" }, { id: "uji", label: "Uji cepat" }
];
export default function IntroClient() {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(-1);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = INTRO_QUIZ[qi];
  const answer = (i: number) => {
    if (picked !== -1) return;
    setPicked(i);
    if (i === q.answer) setScore(s => s + 1);
  };
  const next = () => {
    if (qi === INTRO_QUIZ.length - 1) { setDone(true); return; }
    setQi(qi + 1); setPicked(-1);
  };
  const retry = () => { setQi(0); setPicked(-1); setScore(0); setDone(false); };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">皆</span> Minna no Nihongo I · Pengenalan</p>
        <h1>Pengenalan — sebelum Pelajaran 1</h1>
        <p className="lead">Unit pembuka ini mengikuti bagian introduksi buku: ciri khas bahasa Jepang, tiga aksara, sistem bunyi (mora, vokal panjang, ん, っ, yōon, aksen, intonasi), plus ungkapan kelas dan salam sehari-hari. Klik contoh mana pun untuk mendengar. Ini fondasi sebelum masuk Pelajaran 1.</p>
        <div className="head-row">
          <span className="chip gold static">12 bagian</span>
          <span className="chip static">Cakupan introduksi buku I</span>
          <span className="chip green static">Klik = dengar</span>
          <Link href="/minna" className="chip">← Kembali ke Minna</Link>
        </div>
      </Reveal>
      <nav className="rule-nav" aria-label="Navigasi bagian" style={{ position: "static" }}>
        {NAV.map(n => <a key={n.id} href={`#mi-${n.id}`} className="rule-anchor">{n.label}</a>)}
      </nav>
      <section id="mi-ciri" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">性</span><div><h2>Ciri khas bahasa Jepang</h2><p>Lima hal yang membuat bahasa Jepang bekerja berbeda dari bahasa Indonesia.</p></div></div>
        <div className="grid g2">
          {INTRO_FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 50}>
              <div className="card" style={{ height: "100%" }}>
                <p className="mini-label">{i + 1} · {f.title}</p>
                <p style={{ fontSize: 13 }}>{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="mi-aksara" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">字</span><div><h2>Tiga aksara, satu kalimat</h2><p>Kalimat Jepang normalnya mencampur ketiganya sekaligus.</p></div></div>
        <div className="grid g3">
          {INTRO_SCRIPTS.map(s => (
            <div key={s.title} className="card" style={{ height: "100%" }}>
              <p className="mini-label">{s.title}</p>
              <p style={{ fontSize: 13 }}>{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mini-card">
          <p className="mini-label">Contoh kalimat campur aksara — klik untuk mendengar</p>
          <button className="word-line" onClick={() => speak("田中さんは ミラーさんと デパートへ 行きます。")}>
            <b className="jp" style={{ fontSize: 22 }}>田中さんは ミラーさんと デパートへ 行きます。</b>
            <span>Tanaka-san wa Mirā-san to depāto e ikimasu.</span>
            <em>Tanaka pergi ke toserba bersama Miller · 🔊</em>
          </button>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 8 }}>田中・行 = kanji, さんは・と・へ・きます = hiragana (partikel & konjugasi), ミラー・デパート = katakana (nama & kata serapan). Nama stasiun kadang ditambah huruf Latin, mis. 大阪 Osaka.</p>
        </div>
      </section>
      <section id="mi-mora" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">音</span><div><h2>Kana & mora</h2><p>Mora adalah satuan bunyi sepanjang satu kana. Lima vokal あ・い・う・え・お berdiri sendiri atau ditempel konsonan (k + a = か) atau konsonan + y (k + y + a = きゃ). ん adalah pengecualian.</p></div></div>
        <div className="mini-card">
          <p className="mini-label">16 katakana untuk bunyi asing — tidak ada di gojūon dasar, dipakai untuk kata serapan</p>
          <div className="ex-chips" style={{ marginTop: 0 }}>{INTRO_FOREIGN.map(x => <Ex key={x.jp} x={x} />)}</div>
        </div>
        <p className="slot-tail" style={{ marginTop: 12 }}>Tabel gojūon lengkap (dasar, dakuten, yōon) sudah ada di Materi sub 1.2 — bagian ini fokus pada konsep mora dan bunyi asing yang belum dibahas di sana.</p>
      </section>
      <section id="mi-panjang" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">長</span><div><h2>Vokal panjang</h2><p>Vokal pendek = 1 mora, vokal panjang = 2 mora. Panjang-pendeknya mengubah arti. Hiragana: kolom あ/い/う ditambah あ/い/う; kolom え ditambah い (kecuali ええ・ねえ・おねえさん); kolom お ditambah う (kecuali おおきい・おおい・とおい). Katakana pakai tanda ー.</p></div></div>
        <Pairs pairs={INTRO_LONG_PAIRS} />
        <div className="mini-card">
          <p className="mini-label">Vokal panjang katakana — pakai ー</p>
          <div className="ex-chips" style={{ marginTop: 0 }}>{INTRO_LONG_KATA.map(x => <Ex key={x.jp} x={x} />)}</div>
        </div>
      </section>
      <section id="mi-n" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">ん</span><div><h2>Bunyi ん</h2><p>ん tidak pernah di awal kata dan bernilai 1 mora. Bunyinya menyesuaikan huruf di belakangnya supaya mudah diucapkan.</p></div></div>
        <div className="grid g3">
          {INTRO_N.map(r => (
            <div key={r.sound} className="card" style={{ height: "100%" }}>
              <p className="mini-label">{r.sound} · {r.before}</p>
              <div className="ex-chips" style={{ marginTop: 4 }}>{r.words.map(x => <Ex key={x.jp} x={x} />)}</div>
            </div>
          ))}
        </div>
      </section>
      <section id="mi-sokuon" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">ッ</span><div><h2>Sokuon っ</h2><p>っ kecil bernilai 1 mora dan muncul di depan baris か・さ・た・ぱ (untuk kata serapan juga ざ・だ dll). Dia menggandakan konsonan berikutnya — ada jeda satu ketuk.</p></div></div>
        <Pairs pairs={INTRO_SOKUON_PAIRS} />
        <div className="mini-card">
          <p className="mini-label">Contoh lain</p>
          <div className="ex-chips" style={{ marginTop: 0 }}>{INTRO_SOKUON_WORDS.map(x => <Ex key={x.jp} x={x} />)}</div>
        </div>
      </section>
      <section id="mi-yoon" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">ョ</span><div><h2>Yōon ゃ・ゅ・ょ</h2><p>Huruf kolom -i ditambah ゃ/ゅ/ょ kecil disebut yōon. Dua huruf, tapi diucapkan satu mora. Perhatikan bedanya dengan dua bunyi terpisah.</p></div></div>
        <Pairs pairs={INTRO_YOON_PAIRS} />
        <div className="mini-card">
          <p className="mini-label">Contoh lain</p>
          <div className="ex-chips" style={{ marginTop: 0 }}>{INTRO_YOON_WORDS.map(x => <Ex key={x.jp} x={x} />)}</div>
        </div>
      </section>
      <section id="mi-ga" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">ガ</span><div><h2>Baris が & kehilangan vokal</h2><p>Konsonan baris が diucapkan [g] di awal kata dan [ŋ] di tengah/akhir — meski banyak penutur sekarang memakai [g] di semua posisi. Vokal [i]/[u] yang terjepit di antara konsonan tak bersuara sering luluh, termasuk [u] akhir pada です・ます.</p></div></div>
        <div className="mini-card">
          <p className="mini-label">Contoh devoicing — klik untuk mendengar</p>
          <div className="ex-chips" style={{ marginTop: 0 }}>{INTRO_DEVOICE.map(x => <Ex key={x.jp} x={x} />)}</div>
        </div>
      </section>
      <section id="mi-aksen" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">調</span><div><h2>Aksen & intonasi</h2><p>Bahasa Jepang punya aksen tinggi-rendah. Mora pertama dan kedua selalu beda tinggi, dan sekali nada turun tidak naik lagi dalam satu kata. Beda pola bisa mengubah arti. Intonasi kalimat ada tiga: datar, naik (pertanyaan), turun (persetujuan/kekecewaan).</p></div></div>
        <div className="grid g2">
          {INTRO_ACCENT.map(a => (
            <div key={a.no} className="card" style={{ height: "100%" }}>
              <p className="mini-label">{a.no} · {a.name}</p>
              <p className="muted" style={{ fontSize: 12 }}>{a.desc}</p>
              <div className="ex-chips" style={{ marginTop: 6 }}>{a.words.map(x => <Ex key={x.jp + x.id} x={x} />)}</div>
            </div>
          ))}
        </div>
        <div className="mini-card">
          <p className="mini-label">Beda aksen = beda arti — はな (hidung) datar vs はな (bunga) akhir tinggi, terdengar saat が menempel</p>
          <Pairs pairs={INTRO_ACCENT_PAIRS} />
          <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>Aksen juga bisa beda antar daerah (Tokyo standar vs Osaka) untuk kata seperti はな・りんご・おんがく. Contoh intonasi: 「あした 友達と お花見を します」(datar) → 「ミラーさんも いっしょに 行きませんか」(naik) → 「いいですね」(turun).</p>
        </div>
      </section>
      <section id="mi-kelas" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">級</span><div><h2>Ungkapan di dalam kelas</h2><p>Ungkapan yang dipakai guru dan murid selama pelajaran. Klik untuk mendengar.</p></div></div>
        <div className="ex-chips">{INTRO_CLASS.map(x => <Ex key={x.jp} x={x} />)}</div>
      </section>
      <section id="mi-salam" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">挨</span><div><h2>Salam sehari-hari</h2><p>Delapan salam dan ekspresi percakapan dasar.</p></div></div>
        <div className="ex-chips">{INTRO_GREET.map(x => <Ex key={x.jp} x={x} />)}</div>
      </section>
      <section id="mi-uji" className="rule-sec">
        <div className="sec-head"><span className="kanji-badge">検</span><div><h2>Uji cepat</h2><p>Delapan soal untuk mengecek pemahaman introduksi. Jawaban langsung diberi tahu.</p></div></div>
        {!done ? (
          <div className="card" style={{ maxWidth: 640 }}>
            <div className="hud"><span>Soal <b>{qi + 1}/{INTRO_QUIZ.length}</b></span><span>✓ Benar <b>{score}</b></span></div>
            <p style={{ fontSize: 15, fontWeight: 700, margin: "10px 0 14px" }}>{q.q}</p>
            <div className="opts">
              {q.opts.map((o, i) => (
                <button key={i} className={`opt ${picked === -1 ? "" : i === q.answer ? "ok" : i === picked ? "bad" : "dim"}`} disabled={picked !== -1} onClick={() => answer(i)} style={{ fontSize: 15 }}>{o}</button>
              ))}
            </div>
            <p className={`feedback ${picked === -1 ? "" : picked === q.answer ? "good" : "nope"}`}>{picked === -1 ? "\u00A0" : `${picked === q.answer ? "✓ Benar." : "✗ Belum."} ${q.explain}`}</p>
            {picked !== -1 && <div className="cta-row" style={{ justifyContent: "center" }}><button className="btn btn-primary btn-sm" onClick={next}>{qi === INTRO_QUIZ.length - 1 ? "Lihat hasil →" : "Lanjut →"}</button></div>}
          </div>
        ) : (
          <div className="card" style={{ maxWidth: 640, textAlign: "center" }}>
            <p className="grade" style={{ color: score >= 6 ? "var(--green)" : "var(--gold)" }}>{score}/{INTRO_QUIZ.length}</p>
            <h2 style={{ marginTop: 8 }}>{score >= 6 ? "Mantap — fondasi introduksi sudah pegang." : "Oke, baca lagi bagian yang masih goyah lalu ulang."}</h2>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={retry}>↻ Ulangi</button>
              <Link href="/minna" className="btn">← Kembali ke Minna</Link>
            </div>
          </div>
        )}
      </section>
      <Reveal delay={100}>
        <p className="trap" style={{ marginTop: 18 }}>
          <b>⚠ Sumber:</b> cakupan materi mengikuti bagian introduksi Minna no Nihongo I edisi Indonesia (hak cipta 3A Corporation) via arsip renren-archive; penjelasan ditulis ulang dengan bahasa NIHONGO ZERO untuk belajar pribadi. Suara dihasilkan Web Speech API browser. Pelajaran 1 (perkenalan diri) menyusul di unit berikutnya.
        </p>
      </Reveal>
    </>
  );
}