"use client";
import { useState } from "react";
import Link from "next/link";
import { BAB1_QUIZ } from "@/lib/minnaBab1";
import { BAB2_QUIZ } from "@/lib/minnaBab2";
import { BAB3_QUIZ } from "@/lib/minnaBab3";
import { Reveal } from "@/components/ui";
import { blip } from "@/lib/audio";
import { useStore } from "@/lib/store";
interface MQ { bab: number; q: string; opts: string[]; answer: number; explain: string }
const BANK: MQ[] = [...BAB1_QUIZ.map(x => ({ bab: 1, ...x })), ...BAB2_QUIZ.map(x => ({ bab: 2, ...x })), ...BAB3_QUIZ.map(x => ({ bab: 3, ...x }))];
const SOURCES = [
  { id: "bab1", kanji: "一", label: "Minna Bab 1", desc: "は・です・か・も・の・さん, perkenalan diri, tabel negara·orang·bahasa.", n: BAB1_QUIZ.length },
  { id: "bab2", kanji: "二", label: "Minna Bab 2", desc: "これ・それ・あそこ, の jenis & pemilik, お～, そうですか, etiket tetangga.", n: BAB2_QUIZ.length },
  { id: "bab3", kanji: "三", label: "Minna Bab 3", desc: "ここ・そこ・あそこ, どこ／どちら, asal barang dengan の, tata letak toserba.", n: BAB3_QUIZ.length },
  { id: "mix", kanji: "混", label: "Campur 1 + 2 + 3", desc: "Diacak dari tiga pelajaran sekaligus buat uji retensi lintas bab.", n: BANK.length }
];
const LENGTHS = [10, 15, 20];
const shuffle = (arr: MQ[]): MQ[] => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export default function MinnaQuiz() {
  const [src, setSrc] = useState<"bab1" | "bab2" | "bab3" | "mix">("bab1");
  const [len, setLen] = useState(20);
  const [pool, setPool] = useState<MQ[]>([]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const audio = useStore(s => s.audio);
  const q = pool[idx] ?? BANK[0];
  const available = src === "bab1" ? BAB1_QUIZ.length : src === "bab2" ? BAB2_QUIZ.length : src === "bab3" ? BAB3_QUIZ.length : BANK.length;
  const take = Math.min(len, available);
  const start = () => {
    const base = src === "bab1" ? BANK.filter(x => x.bab === 1) : src === "bab2" ? BANK.filter(x => x.bab === 2) : src === "bab3" ? BANK.filter(x => x.bab === 3) : BANK;
    setPool(shuffle(base).slice(0, take));
    setIdx(0); setAns(null); setScore(0); setDone(false); setStarted(true);
  };
  const pick = (i: number) => {
    if (ans !== null) return;
    setAns(i);
    if (audio) blip(i === q.answer);
    if (i === q.answer) setScore(s => s + 1);
  };
  const next = () => { if (idx < pool.length - 1) { setIdx(i => i + 1); setAns(null); } else setDone(true); };
  return (
    <section style={{ marginTop: 30 }}>
      <Reveal>
        <div className="sec-head">
          <span className="kanji-badge">皆</span>
          <div><h2>Latihan Minna no Nihongo</h2><p>Soal dari Pelajaran 1 sampai 3 dipindah ke sini — jadi semua pengujian tetap satu tempat. Maksimal 20 soal per sesi, diacak tiap mulai.</p></div>
        </div>
      </Reveal>
      {!started && (
        <>
          <div className="grid g4">
            {SOURCES.map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <button className={`card mn-src-pick ${src === s.id ? "on" : ""}`} onClick={() => setSrc(s.id as "bab1" | "bab2" | "bab3" | "mix")}>
                  <span className="kanji-badge">{s.kanji}</span>
                  <b style={{ fontSize: 15 }}>{s.label}</b>
                  <span className="muted" style={{ fontSize: 12.5 }}>{s.desc}</span>
                  <span className={src === s.id ? "chip gold static" : "chip static"}>{s.n} soal di bank</span>
                </button>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="card" style={{ marginTop: 14 }}>
              <p className="mini-label">JUMLAH SOAL</p>
              <div className="mn-len" style={{ marginTop: 10 }}>
                {LENGTHS.map(n => (
                  <button key={n} className={`btn ${len === n ? "btn-primary" : ""}`} onClick={() => setLen(n)} disabled={n > available}>{n} soal</button>
                ))}
              </div>
              <p className="muted" style={{ fontSize: 12.5, marginTop: 12 }}>Sesi ini pakai {take} soal. Jawaban langsung dikasih pembahasan, dan skor sesi ini berdiri sendiri — nggak masuk riwayat kuis adaptif di atas.</p>
              <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={start}>Mulai latihan →</button>
            </div>
          </Reveal>
        </>
      )}
      {started && !done && (
        <Reveal delay={60}>
          <div className="card">
            <div className="toolbar" style={{ marginBottom: 16 }}>
              <span className="chip static">Soal {idx + 1} / {pool.length}</span>
              <span className="chip green static">Benar: {score}</span>
              <span className="chip blue static">Bab {q.bab}</span>
              <button className="btn btn-ghost" style={{ marginLeft: "auto", padding: "4px 10px", fontSize: 12 }} onClick={() => setStarted(false)}>Ganti pengaturan</button>
            </div>
            <span className="mn-meter" aria-hidden style={{ width: "100%", marginBottom: 14 }}><i style={{ width: `${Math.round(idx / pool.length * 100)}%` }} /></span>
            <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>{q.q}</p>
            <div className="grid g2" style={{ gap: 12 }}>
              {q.opts.map((opt, i) => (
                <button key={opt} className={`btn ${ans === null ? "" : i === q.answer ? "btn-primary" : ans === i ? "btn-danger" : ""}`} onClick={() => pick(i)} disabled={ans !== null}>{opt}</button>
              ))}
            </div>
            {ans !== null && (
              <div style={{ marginTop: 16, padding: 12, background: "var(--surface2)", borderRadius: 8 }}>
                <p className="mini-label" style={{ color: ans === q.answer ? "var(--green)" : "var(--red)" }}>{ans === q.answer ? "✓ Benar" : "✗ Salah"}</p>
                <p style={{ fontSize: 14, marginTop: 8 }}>{q.explain}</p>
                <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={next}>{idx < pool.length - 1 ? "Soal berikutnya →" : "Lihat hasil"}</button>
              </div>
            )}
          </div>
        </Reveal>
      )}
      {started && done && (
        <Reveal delay={60}>
          <div className="card" style={{ textAlign: "center" }}>
            <p className="grade" style={{ color: score >= pool.length * 0.7 ? "var(--green)" : "var(--gold)" }}>{score >= pool.length * 0.95 ? "S" : score >= pool.length * 0.85 ? "A" : score >= pool.length * 0.7 ? "B" : score >= pool.length * 0.55 ? "C" : "D"}</p>
            <p style={{ fontSize: 30, fontWeight: 900, marginTop: 6 }}>{score}/{pool.length}</p>
            <p className="muted" style={{ fontSize: 14, marginTop: 6 }}>{Math.round(score / pool.length * 100)}% benar · {SOURCES.find(s => s.id === src)?.label}</p>
            <p style={{ fontSize: 17, marginTop: 12 }}>{score === pool.length ? "Sempurna — materi ini udah pegang." : score >= pool.length * 0.7 ? "Bagus. Tinggal rapikan yang meleset." : "Balik dulu ke materinya, terus ulangi."}</p>
            <div className="cta-row" style={{ justifyContent: "center", marginTop: 18 }}>
              <button className="btn btn-primary" onClick={start}>🔄 Ulangi {pool.length} soal</button>
              <button className="btn btn-ghost" onClick={() => setStarted(false)}>Ganti sumber / jumlah</button>
              <Link href="/minna" className="btn">皆 Buka halaman Minna</Link>
            </div>
          </div>
        </Reveal>
      )}
    </section>
  );
}