"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore, useUI } from "@/lib/store";
import { speak, speakSeq } from "@/lib/audio";
import { flushSave } from "@/lib/cloudSync";
import { Reveal } from "@/components/ui";
import { BAB1_VOCAB, BAB1_EXTRA, BAB1_COUNTRIES, BAB1_ORGS, BAB1_PATTERNS, BAB1_QA, BAB1_DIALOG, BAB1_NATIONS, BAB1_GRAMMAR, BAB1_QUIZ, type B1Word } from "@/lib/minnaBab1";
const NAV = [
  { id: "kosakata", label: "I. Kosa Kata" }, { id: "terjemahan", label: "II. Terjemahan" },
  { id: "referensi", label: "III. Referensi" }, { id: "tatabahasa", label: "IV. Tata Bahasa" }, { id: "uji", label: "Uji cepat" }
];
const SEC: React.CSSProperties = { scrollMarginTop: "calc(var(--top) + 20px)" };
function Words({ list }: { list: B1Word[] }) {
  return (
    <div className="ex-chips" style={{ marginTop: 0 }}>
      {list.map(x => (
        <button key={x.jp} className="ex" onClick={() => speak(x.jp)} title={x.note || "Klik untuk mendengar"}>
          <b className="jp">{x.kanji || x.jp}</b><span>{x.r}</span><em>{x.id} · 🔊</em>
        </button>
      ))}
    </div>
  );
}
export default function BabSatuClient() {
  const vocab = useStore(s => s.vocab);
  const saveVocab = useStore(s => s.saveVocab);
  const toast = useUI(s => s.toast);
  const [importing, setImporting] = useState(false);
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(-1);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = BAB1_QUIZ[qi];
  const answer = (i: number) => { if (picked !== -1) return; setPicked(i); if (i === q.answer) setScore(s => s + 1); };
  const next = () => { if (qi === BAB1_QUIZ.length - 1) { setDone(true); return; } setQi(qi + 1); setPicked(-1); };
  const retry = () => { setQi(0); setPicked(-1); setScore(0); setDone(false); };
  const importVocab = async () => {
    setImporting(true);
    const have = new Set(vocab.map(v => v.id));
    let added = 0;
    BAB1_VOCAB.forEach((x, i) => {
      const id = `mnn1-${i + 1}`;
      if (!have.has(id)) added++;
      saveVocab({ id, jp: x.kanji || x.jp, romaji: x.r, arti: x.id, cat: "buatan", note: x.note ? `Minna I · Bab 1 — ${x.note}` : "Minna no Nihongo I · Bab 1", custom: true });
    });
    await flushSave();
    setImporting(false);
    toast(added ? `✓ ${added} kata Bab 1 masuk Kamus.` : "Semua kata Bab 1 sudah ada di Kamus — datanya diperbarui.");
  };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">皆</span> Minna no Nihongo I · Bab 1</p>
        <h1>Bab 1 — perkenalan diri: は・です・か・も・の・さん</h1>
        <p className="lead">Pelajaran pertama membangun cara memperkenalkan diri dan menyebut profesi orang lain. Isinya 19 kosakata inti, ungkapan perkenalan, empat pola kalimat, dialog 「初めまして」, tabel negara·orang·romaji, dan enam poin tata bahasa. Klik contoh mana pun untuk mendengar.</p>
        <div className="head-row">
          <span className="chip gold static">{BAB1_VOCAB.length} kosakata inti</span>
          <span className="chip static">{BAB1_GRAMMAR.length} poin tata bahasa</span>
          <span className="chip blue static">{BAB1_NATIONS.length} negara</span>
          <span className="chip green static">Klik = dengar</span>
          <Link href="/minna/intro" className="chip">← Pengenalan</Link>
          <Link href="/minna" className="chip">Minna</Link>
        </div>
      </Reveal>
      <nav className="rule-nav" aria-label="Navigasi seksi" style={{ position: "static" }}>
        {NAV.map(n => <a key={n.id} href={`#b1-${n.id}`} className="rule-anchor">{n.label}</a>)}
      </nav>
      <section id="b1-kosakata" className="rule-sec" style={SEC}>
        <div className="sec-head"><span className="kanji-badge">語</span><div><h2>I. Kosa Kata</h2><p>Sembilan belas kata inti Pelajaran 1, plus ungkapan perkenalan, nama negara, dan nama organisasi yang dipakai di contoh.</p></div></div>
        <div className="card">
          <div className="srs-head" style={{ marginBottom: 12 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p className="mini-label">Kosakata inti · {BAB1_VOCAB.length} kata</p>
              <p className="muted" style={{ fontSize: 12 }}>Kata yang ada kanji-nya ditampilkan dalam kanji; romaji dan artinya menyusul di bawah.</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => void importVocab()} disabled={importing}>{importing ? "Mengimpor…" : "⇩ Impor ke Kamus"}</button>
          </div>
          <Words list={BAB1_VOCAB} />
          <p className="slot-tail" style={{ marginTop: 14 }}>Tombol impor mengirim seluruh kata Bab 1 ke Kamus akun lu (tersimpan di Supabase). ID-nya tetap, jadi impor ulang cuma memperbarui — nggak bikin dobel.</p>
        </div>
        <div className="mini-card">
          <p className="mini-label">Catatan pemakaian yang sering ketuker</p>
          <ul className="pd-mist" style={{ marginTop: 4 }}>
            <li>せんせい untuk menyebut guru/dosen orang lain; kalau profesi sendiri pakai きょうし.</li>
            <li>かいしゃいん berdiri sendiri; しゃいん harus bersama nama perusahaan (IMCの しゃいん).</li>
            <li>あのかた lebih sopan dari あのひと; どなた lebih sopan dari だれ; おいくつ lebih sopan dari なんさい.</li>
            <li>～さん tidak untuk nama sendiri. Untuk anak kecil pakai ～ちゃん.</li>
            <li>あなた hanya untuk hubungan sangat dekat — kalau namanya sudah tahu, pakai nama + さん.</li>
          </ul>
        </div>
        <div className="mini-card">
          <p className="mini-label">はい・いいえ dan ungkapan perkenalan (練習 C)</p>
          <Words list={BAB1_EXTRA} />
        </div>
        <div className="grid g2">
          <div className="mini-card" style={{ marginTop: 16 }}>
            <p className="mini-label">Negara yang dipakai di latihan</p>
            <Words list={BAB1_COUNTRIES} />
          </div>
          <div className="mini-card" style={{ marginTop: 16 }}>
            <p className="mini-label">Organisasi contoh (fiksi)</p>
            <Words list={BAB1_ORGS} />
          </div>
        </div>
      </section>
      <section id="b1-terjemahan" className="rule-sec" style={SEC}>
        <div className="sec-head"><span className="kanji-badge">訳</span><div><h2>II. Terjemahan</h2><p>Empat pola kalimat utama, contoh tanya-jawab, dan dialog perkenalan. Klik untuk mendengar.</p></div></div>
        <div className="card">
          <p className="mini-label">Pola kalimat</p>
          <div className="ep-sents" style={{ marginTop: 8 }}>
            {BAB1_PATTERNS.map((p, i) => (
              <div key={p.jp} className="ep-sent">
                <button className="ep-sent-main" onClick={() => speak(p.jp)}>
                  <span className="ep-sent-jp jp"><b style={{ color: "var(--gold)" }}>{i + 1}.</b> {p.jp}</span>
                  <span className="ep-sent-r">{p.r}</span>
                  <span className="ep-sent-a">{p.id}</span>
                  <span className="ep-sent-spk">🔊</span>
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <p className="mini-label">Contoh kalimat · tanya dan jawab</p>
          <div className="ep-sents" style={{ marginTop: 8 }}>
            {BAB1_QA.map((x, i) => (
              <div key={x.q} className="ep-sent">
                <button className="ep-sent-main" onClick={() => speakSeq([x.q, x.a])}>
                  <span className="ep-sent-jp jp"><b style={{ color: "var(--gold)" }}>{i + 1}.</b> {x.q}</span>
                  <span className="ep-sent-r">{x.qr}</span>
                  <span className="ep-sent-a">{x.qid}</span>
                  <span className="ep-sent-spk">▶</span>
                </button>
                <div className="ep-reply">
                  <div className="dlg-line">
                    <span className="dlg-sp b">答</span>
                    <button className="ep-reply-btn" onClick={() => speak(x.a)}>
                      <span className="jp">{x.a}</span><small>{x.ar}</small><em>{x.aid}</em>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="srs-head" style={{ marginBottom: 12 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p className="mini-label">Percakapan · 初めまして (Salam kenal)</p>
              <p className="muted" style={{ fontSize: 12 }}>Yamada memperkenalkan Miller kepada Sato. Klik baris untuk mendengar satu kalimat.</p>
            </div>
            <button className="btn btn-sm" onClick={() => speakSeq(BAB1_DIALOG.map(l => l.jp))}>▶ Putar seluruh dialog</button>
          </div>
          <div className="ep-sents">
            {BAB1_DIALOG.map((l, i) => (
              <div key={i} className="ep-sent">
                <button className="ep-sent-main" onClick={() => speak(l.jp)}>
                  <span className="ep-sent-jp jp"><b style={{ color: "var(--gold)" }}>{l.who}：</b>{l.jp}</span>
                  <span className="ep-sent-r">{l.r}</span>
                  <span className="ep-sent-a">{l.id}</span>
                  <span className="ep-sent-spk">🔊</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="b1-referensi" className="rule-sec" style={SEC}>
        <div className="sec-head"><span className="kanji-badge">参</span><div><h2>III. Kata-Kata Referensi dan Informasi</h2><p>国・人・ローマ字 — nama negara, sebutan warga negaranya, dan cara bacanya. Kolom negara dan kolom orang punya suara sendiri: klik yang mana pun untuk mendengar bunyi kolom itu saja.</p></div></div>
        <div className="card">
          <div className="srs-head" style={{ marginBottom: 10 }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p className="mini-label">Tabel {BAB1_NATIONS.length} negara</p>
              <p className="muted" style={{ fontSize: 12 }}>Klik <b style={{ color: "var(--text)" }}>negara</b> untuk mendengar nama negaranya, klik <b style={{ color: "var(--blue)" }}>orangnya</b> untuk mendengar sebutan ～人-nya. Kolom ketiga adalah romaji nama negara, bukan suara.</p>
            </div>
          </div>
          <div className="vtbl" style={{ marginTop: 8 }}>
            <div className="vrow static" style={{ gridTemplateColumns: "1fr 1fr 1fr", background: "none", border: 0, padding: "0 12px" }}>
              <span className="mini-label" style={{ margin: 0 }}>国 · Negara 🔊</span>
              <span className="mini-label" style={{ margin: 0 }}>人 · Orang 🔊</span>
              <span className="mini-label" style={{ margin: 0 }}>ローマ字 · Romaji</span>
            </div>
            {BAB1_NATIONS.map(n => (
              <div key={n.country} className="vrow static" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                <button className="dm-swap jp" style={{ color: "var(--text)", fontSize: 15 }} onClick={() => speak(n.country)} title={`Dengar ${n.country}`}>{n.country}</button>
                <button className="dm-swap jp" style={{ color: "var(--blue)", fontSize: 15 }} onClick={() => speak(n.people)} title={`Dengar ${n.people}`}>{n.people}</button>
                <span className="vrow-c" style={{ fontSize: 13 }}>{n.r}</span>
              </div>
            ))}
          </div>
          <p className="slot-tail" style={{ marginTop: 14 }}>Pola umumnya nama negara + 人 untuk warga negaranya (アメリカ → アメリカ人). Sebagian besar nama negara ditulis katakana, tapi 韓国・中国・日本 pakai kanji — bacaannya kankoku・chūgoku・nihon, bukan bentuk katakana.</p>
        </div>
      </section>
      <section id="b1-tatabahasa" className="rule-sec" style={SEC}>
        <div className="sec-head"><span className="kanji-badge">文</span><div><h2>IV. Keterangan Tata Bahasa</h2><p>Enam poin yang membangun kalimat perkenalan. Tiap poin ada rumus, penjelasan, catatan, dan contoh bernomor.</p></div></div>
        {BAB1_GRAMMAR.map(g => (
          <div key={g.no} className="card" style={{ marginTop: 14, borderLeft: "3px solid var(--red)" }}>
            <p className="mini-label">Poin {g.no}</p>
            <h3 style={{ fontSize: 17 }}>{g.title}</h3>
            <div className="vp-formula" style={{ marginTop: 10 }}>
              <span className="mini-label" style={{ margin: 0 }}>Rumus</span>
              <code className="jp">{g.formula}</code>
            </div>
            <p style={{ fontSize: 13, marginTop: 12 }}>{g.body}</p>
            {g.note && <p className="trap"><b>⚠ Perhatian:</b> {g.note}</p>}
            <div className="ep-sents">
              {g.ex.map(x => (
                <div key={x.jp} className="ep-sent">
                  <button className="ep-sent-main" onClick={() => speak(x.jp)}>
                    <span className="ep-sent-jp jp">{x.jp}</span>
                    <span className="ep-sent-r">{x.r}</span>
                    <span className="ep-sent-a">{x.id}</span>
                    <span className="ep-sent-spk">🔊</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section id="b1-uji" className="rule-sec" style={SEC}>
        <div className="sec-head"><span className="kanji-badge">検</span><div><h2>Uji cepat Bab 1</h2><p>Sepuluh soal mencakup semua poin tata bahasa dan kosakata di atas. Jawaban langsung diberi tahu.</p></div></div>
        {!done ? (
          <div className="card" style={{ maxWidth: 640 }}>
            <div className="hud"><span>Soal <b>{qi + 1}/{BAB1_QUIZ.length}</b></span><span>✓ Benar <b>{score}</b></span></div>
            <p style={{ fontSize: 15, fontWeight: 700, margin: "10px 0 14px" }}>{q.q}</p>
            <div className="opts">
              {q.opts.map((o, i) => (
                <button key={i} className={`opt ${picked === -1 ? "" : i === q.answer ? "ok" : i === picked ? "bad" : "dim"}`} disabled={picked !== -1} onClick={() => answer(i)} style={{ fontSize: 15 }}>{o}</button>
              ))}
            </div>
            <p className={`feedback ${picked === -1 ? "" : picked === q.answer ? "good" : "nope"}`}>{picked === -1 ? "\u00A0" : `${picked === q.answer ? "✓ Benar." : "✗ Belum."} ${q.explain}`}</p>
            {picked !== -1 && <div className="cta-row" style={{ justifyContent: "center" }}><button className="btn btn-primary btn-sm" onClick={next}>{qi === BAB1_QUIZ.length - 1 ? "Lihat hasil →" : "Lanjut →"}</button></div>}
          </div>
        ) : (
          <div className="card" style={{ maxWidth: 640, textAlign: "center" }}>
            <p className="grade" style={{ color: score >= 8 ? "var(--green)" : "var(--gold)" }}>{score}/{BAB1_QUIZ.length}</p>
            <h2 style={{ marginTop: 8 }}>{score >= 8 ? "Mantap — Bab 1 sudah pegang." : "Oke, baca lagi poin yang masih goyah lalu ulang."}</h2>
            <div className="cta-row" style={{ justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={retry}>↻ Ulangi</button>
              <Link href="/kamus" className="btn">辞 Buka Kamus</Link>
              <Link href="/minna" className="btn">← Kembali ke Minna</Link>
            </div>
          </div>
        )}
      </section>
      <Reveal delay={100}>
        <p className="trap" style={{ marginTop: 18 }}>
          <b>⚠ Sumber:</b> cakupan materi mengikuti Pelajaran 1 Minna no Nihongo I edisi Indonesia (hak cipta 3A Corporation) via arsip renren-archive; penjelasan ditulis ulang dengan bahasa NIHONGO ZERO untuk belajar pribadi. Nama perusahaan dan universitas di contoh adalah fiksi dari buku. Suara dihasilkan Web Speech API browser.
        </p>
      </Reveal>
    </>
  );
}