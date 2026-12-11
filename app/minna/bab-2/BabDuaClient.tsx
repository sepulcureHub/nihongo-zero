"use client";
import { useState } from "react";
import { BAB2_DEMONSTRATIVES, BAB2_VOCAB, BAB2_EXTRA, BAB2_CONVERSATION, BAB2_PATTERNS, BAB2_QA, BAB2_DIALOG, BAB2_FAMILIES, BAB2_GRAMMAR, BAB2_QUIZ } from "@/lib/minnaBab2";
import { Reveal } from "@/components/ui";
import { speak, speakSeq, blip } from "@/lib/audio";
import { useStore } from "@/lib/store";
export default function BabDuaClient() {
  const [tab, setTab] = useState<"vocab" | "grammar" | "dialog" | "quiz">("vocab");
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizAns, setQuizAns] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const audio = useStore(s => s.audio);
  const handleSpeak = (text: string) => { if (audio) speak(text); };
  const handleSeq = (lines: { jp: string }[]) => { if (audio) speakSeq(lines.map(l => l.jp)); };
  const handleQuizAnswer = (idx: number) => {
    if (quizAns !== null) return;
    setQuizAns(idx);
    if (audio) blip(idx === BAB2_QUIZ[quizIdx].answer);
    if (idx === BAB2_QUIZ[quizIdx].answer) setQuizScore(s => s + 1);
  };
  const handleQuizNext = () => {
    if (quizIdx < BAB2_QUIZ.length - 1) {
      setQuizIdx(i => i + 1);
      setQuizAns(null);
    } else {
      setQuizDone(true);
    }
  };
  const handleQuizReset = () => {
    setQuizIdx(0);
    setQuizAns(null);
    setQuizScore(0);
    setQuizDone(false);
  };
  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">二</span> Minna no Nihongo I · Pelajaran 2</p>
        <h1>Kata Tunjuk & Benda Sehari-hari — これ・それ・あれ</h1>
        <p className="lead">{`Pelajaran kedua ini ngenalin sistem kata tunjuk (ini/itu) dan kosakata benda yang lu temuin setiap hari: buku, kamus, payung, kunci, tas, dan lain-lain. Lu juga bakal belajar cara nanya "Ini punya siapa?" dan jawab "Ya, betul" atau "Bukan".`}</p>
        <div className="head-row">
          <span className="chip gold static">6 kata tunjuk</span>
          <span className="chip static">36 kosakata</span>
          <span className="chip green static">3 tata bahasa</span>
          <span className="chip blue static">20 soal kuis</span>
        </div>
      </Reveal>
      <Reveal delay={60}>
        <div className="toolbar" style={{ marginBottom: 18 }}>
          <button className={`btn ${tab === "vocab" ? "btn-primary" : ""}`} onClick={() => setTab("vocab")}>語 Kosakata</button>
          <button className={`btn ${tab === "grammar" ? "btn-primary" : ""}`} onClick={() => setTab("grammar")}>文法 Tata Bahasa</button>
          <button className={`btn ${tab === "dialog" ? "btn-primary" : ""}`} onClick={() => setTab("dialog")}>会話 Dialog</button>
          <button className={`btn ${tab === "quiz" ? "btn-primary" : ""}`} onClick={() => setTab("quiz")}>練習 Latihan</button>
        </div>
      </Reveal>
      {tab === "vocab" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">指</span>
              <div><h2>Kata Tunjuk — これ・それ・あれ</h2><p>Sistem ini nunjukin benda berdasarkan jarak dari pembicara dan lawan bicara.</p></div>
            </div>
          </Reveal>
          <div className="grid g3">
            {BAB2_DEMONSTRATIVES.map((w, i) => (
              <Reveal key={w.id} delay={i * 50}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 28, fontWeight: 700 }}>{w.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{w.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{w.id}</p>
                  {w.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{w.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => handleSpeak(w.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">物</span>
              <div><h2>Kosakata Benda Sehari-hari</h2><p>36 kata benda yang lu temuin di rumah, kantor, dan sekolah.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB2_VOCAB.map((w, i) => (
              <Reveal key={w.id} delay={i * 30}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 18, fontWeight: 600 }}>{w.kanji || w.jp}</p>
                  {w.kanji && <p className="jp muted" style={{ fontSize: 14, marginTop: 2 }}>{w.jp}</p>}
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{w.r}</p>
                  <p style={{ fontSize: 13, marginTop: 8 }}>{w.id}</p>
                  {w.note && <p className="trap" style={{ fontSize: 11, marginTop: 6 }}>{w.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(w.jp)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">表</span>
              <div><h2>Ekspresi Tambahan</h2><p>Ungkapan yang sering muncul dalam percakapan sehari-hari.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB2_EXTRA.map((w, i) => (
              <Reveal key={w.id} delay={i * 40}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}>{w.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{w.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{w.id}</p>
                  {w.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{w.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => handleSpeak(w.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">家</span>
              <div><h2>20 Nama Keluarga Jepang Paling Umum</h2><p>Nama keluarga (marga) yang paling sering ditemui di Jepang.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {BAB2_FAMILIES.map((f, i) => (
              <Reveal key={f.no} delay={i * 25}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="mini-label">#{f.no}</p>
                  <p className="jp" style={{ fontSize: 20, fontWeight: 700 }}>{f.name}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{f.r}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(f.name)}>🔊</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "grammar" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">文</span>
              <div><h2>Tata Bahasa — 3 Poin Utama</h2><p>Pola kalimat dasar untuk menunjuk benda dan menjawab pertanyaan.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_GRAMMAR.map((g, i) => (
              <Reveal key={g.no} delay={i * 80}>
                <div className="card">
                  <div className="sec-head" style={{ marginTop: 0 }}>
                    <span className="kanji-badge">{g.no}</span>
                    <div><h3 style={{ fontSize: 18 }}>{g.title}</h3><p className="muted">{g.formula}</p></div>
                  </div>
                  <p style={{ fontSize: 14, marginTop: 12 }}>{g.body}</p>
                  {g.note && <p className="trap" style={{ fontSize: 13, marginTop: 12 }}><b>Catatan:</b> {g.note}</p>}
                  {g.ex.length > 0 && (
                    <div style={{ marginTop: 16 }}>
                      <p className="mini-label">Contoh Kalimat</p>
                      {g.ex.map((e, j) => (
                        <div key={j} className="card" style={{ marginTop: 8, padding: 12 }}>
                          <p className="jp" style={{ fontSize: 15 }}>{e.jp}</p>
                          <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{e.r}</p>
                          <p style={{ fontSize: 13, marginTop: 6 }}>{e.id}</p>
                          <button className="btn btn-ghost" style={{ marginTop: 8, padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(e.jp)}>🔊 Dengar</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">型</span>
              <div><h2>Pola Kalimat Dasar</h2><p>3 pola kalimat yang jadi fondasi pelajaran ini.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_PATTERNS.map((p, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="card">
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600 }}>{p.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{p.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{p.id}</p>
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => handleSpeak(p.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "dialog" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">会</span>
              <div><h2>Dialog — Mohon Bantuan Anda</h2><p>Percakapan perkenalan diri Santos dengan tetangga barunya, Yamada.</p></div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card">
              <button className="btn btn-primary" style={{ marginBottom: 16 }} onClick={() => handleSeq(BAB2_DIALOG)}>🔊 Putar Semua Dialog</button>
              <div className="stack">
                {BAB2_DIALOG.map((line, i) => (
                  <div key={i} className="card" style={{ marginTop: 8 }}>
                    <p className="mini-label" style={{ color: "var(--mark)" }}>{line.who}</p>
                    <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{line.jp}</p>
                    <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{line.r}</p>
                    <p style={{ fontSize: 14, marginTop: 8 }}>{line.id}</p>
                    <button className="btn btn-ghost" style={{ marginTop: 12, padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(line.jp)}>🔊 Dengar</button>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">問</span>
              <div><h2>Tanya Jawab — Drill Interaktif</h2><p>8 pasang pertanyaan dan jawaban untuk latihan.</p></div>
            </div>
          </Reveal>
          <div className="stack">
            {BAB2_QA.map((qa, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="card">
                  <p className="mini-label">Pertanyaan {i + 1}</p>
                  <p className="jp" style={{ fontSize: 16, fontWeight: 600, marginTop: 8 }}>{qa.q}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{qa.qr}</p>
                  <p style={{ fontSize: 14, marginTop: 6 }}>{qa.qid}</p>
                  <div style={{ marginTop: 16, padding: 12, background: "var(--surface2)", borderRadius: 8 }}>
                    <p className="mini-label" style={{ color: "var(--green)" }}>Jawaban</p>
                    <p className="jp" style={{ fontSize: 15, fontWeight: 600, marginTop: 8 }}>{qa.a}</p>
                    <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{qa.ar}</p>
                    <p style={{ fontSize: 13, marginTop: 6 }}>{qa.aid}</p>
                  </div>
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(qa.q)}>🔊 Pertanyaan</button>
                    <button className="btn btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} onClick={() => handleSpeak(qa.a)}>🔊 Jawaban</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">迎</span>
              <div><h2>Ungkapan Perkenalan Tetangga</h2><p>2 ungkapan sopan saat pertama kali bertemu tetangga baru.</p></div>
            </div>
          </Reveal>
          <div className="grid g2">
            {BAB2_CONVERSATION.map((w, i) => (
              <Reveal key={w.id} delay={i * 60}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="jp" style={{ fontSize: 15, fontWeight: 600 }}>{w.jp}</p>
                  <p className="muted" style={{ fontSize: 13, marginTop: 4 }}>{w.r}</p>
                  <p style={{ fontSize: 14, marginTop: 8 }}>{w.id}</p>
                  {w.note && <p className="trap" style={{ fontSize: 12, marginTop: 8 }}>{w.note}</p>}
                  <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => handleSpeak(w.jp)}>🔊 Dengar</button>
                </div>
              </Reveal>
            ))}
          </div>
        </>
      )}
      {tab === "quiz" && (
        <>
          <Reveal delay={90}>
            <div className="sec-head">
              <span className="kanji-badge">練</span>
              <div><h2>Latihan — 20 Soal Kuis</h2><p>Uji pemahaman lu tentang kata tunjuk, kosakata, dan tata bahasa Pelajaran 2.</p></div>
            </div>
          </Reveal>
          {!quizDone ? (
            <Reveal delay={120}>
              <div className="card">
                <div className="toolbar" style={{ marginBottom: 16 }}>
                  <span className="chip static">Soal {quizIdx + 1} / {BAB2_QUIZ.length}</span>
                  <span className="chip green static">Skor: {quizScore}</span>
                </div>
                <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{BAB2_QUIZ[quizIdx].q}</p>
                <div className="grid g2" style={{ gap: 12 }}>
                  {BAB2_QUIZ[quizIdx].opts.map((opt, i) => (
                    <button
                      key={i}
                      className={`btn ${quizAns === i ? (i === BAB2_QUIZ[quizIdx].answer ? "btn-primary" : "btn-danger") : ""}`}
                      onClick={() => handleQuizAnswer(i)}
                      disabled={quizAns !== null}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {quizAns !== null && (
                  <div style={{ marginTop: 16, padding: 12, background: "var(--surface2)", borderRadius: 8 }}>
                    <p className="mini-label" style={{ color: quizAns === BAB2_QUIZ[quizIdx].answer ? "var(--green)" : "var(--red)" }}>
                      {quizAns === BAB2_QUIZ[quizIdx].answer ? "✓ Benar" : "✗ Salah"}
                    </p>
                    <p style={{ fontSize: 14, marginTop: 8 }}>{BAB2_QUIZ[quizIdx].explain}</p>
                    <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={handleQuizNext}>
                      {quizIdx < BAB2_QUIZ.length - 1 ? "Soal Berikutnya →" : "Selesai"}
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          ) : (
            <Reveal delay={120}>
              <div className="card" style={{ textAlign: "center" }}>
                <p style={{ fontSize: 48, fontWeight: 900, color: "var(--mark)" }}>{quizScore}/{BAB2_QUIZ.length}</p>
                <p style={{ fontSize: 18, marginTop: 12 }}>
                  {quizScore === BAB2_QUIZ.length ? "Sempurna! 🎉" : quizScore >= 15 ? "Bagus sekali!" : quizScore >= 10 ? "Lumayan!" : "Perlu latihan lagi"}
                </p>
                <p className="muted" style={{ fontSize: 14, marginTop: 8 }}>
                  {quizScore === BAB2_QUIZ.length ? "Lu udah kuasai semua materi Pelajaran 2." : "Coba ulangi buat ningkatin skor lu."}
                </p>
                <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={handleQuizReset}>🔄 Ulangi Kuis</button>
              </div>
            </Reveal>
          )}
        </>
      )}
    </>
  );
}