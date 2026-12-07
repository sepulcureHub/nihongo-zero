"use client";
import { useEffect, useState } from "react";
import { HIRA, KATA, shuffle } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { speak, blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";

type DeckId = "h" | "k" | "mix" | "vocab";
interface FCard {
  id: string; front: string; romaji: string; detail: string; isVocab: boolean;
  word?: string; wordRomaji?: string; wordMeaning?: string;
}
const DECKS: { id: DeckId; label: string; jp: string; n: number }[] = [
  { id: "h", label: "Hiragana", jp: "ひらがな", n: 46 },
  { id: "k", label: "Katakana", jp: "カタカナ", n: 46 },
  { id: "mix", label: "Campur", jp: "混合", n: 92 },
  { id: "vocab", label: "Kosakata", jp: "語", n: 0 }
];
export default function Flashcards() {
  const vocab = useStore(s => s.vocab);
  const addFlash = useStore(s => s.addFlash);
  const flashSessions = useStore(s => s.flashSessions);
  const [scope, setScope] = useState<DeckId>("h");
  const [phase, setPhase] = useState<"setup" | "run" | "done">("setup");
  const [queue, setQueue] = useState<FCard[]>([]);
  const [flip, setFlip] = useState(false);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);

  const start = (sc: DeckId) => {
    setScope(sc);
    let cards: FCard[];
    if (sc === "vocab") {
      cards = vocab.map(v => ({ id: v.id, front: v.jp, romaji: v.romaji, detail: v.arti, isVocab: true }));
    } else {
      const ks = sc === "h" ? HIRA : sc === "k" ? KATA : [...HIRA, ...KATA];
      cards = ks.map(k => ({ id: k.id, front: k.jp, romaji: k.romaji, detail: k.mnemonic, isVocab: false, word: k.word, wordRomaji: k.wordRomaji, wordMeaning: k.wordMeaning }));
    }
    setQueue(shuffle(cards)); setFlip(false); setDone(0); setAgain(0); setPhase("run");
  };
  const rate = (hafal: boolean) => {
    if (phase !== "run" || !flip || !queue.length) return;
    const cur = queue[0];
    let next: FCard[];
    if (hafal) {
      const st = useStore.getState();
      if (cur.isVocab) { if (!st.vocabKnown[cur.id]) st.toggleVocab(cur.id); }
      else { if (!st.memorized[cur.id]) st.toggleKana(cur.id); }
      blip(true); setDone(d => d + 1); next = queue.slice(1);
    } else { setAgain(a => a + 1); next = [...queue.slice(1), cur]; }
    setFlip(false); setQueue(next);
    if (!next.length) { addFlash(done + 1); setPhase("done"); }
  };
  useEffect(() => {
    if (phase !== "run") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || useUI.getState().palette || useUI.getState().kanaCtx) return;
      if (e.key === " ") { e.preventDefault(); setFlip(f => !f); }
      else if (e.key === "ArrowLeft") rate(false);
      else if (e.key === "ArrowRight") rate(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const cur = queue[0];
  const total = done + queue.length;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">四</span>
        <div><h2>Flashcard — 暗記カード</h2><p>Tebak dalam hati, balik kartu, nilai jujur. Yang &quot;belum&quot; diulang sampai hafal. Keyboard: <kbd>Spasi</kbd> balik, <kbd>←</kbd> belum, <kbd>→</kbd> hafal.</p></div>
      </div>

      {phase === "setup" && (
        <div className="deck-grid">
          {DECKS.map(d => {
            const n = d.id === "vocab" ? vocab.length : d.n;
            return (
              <button key={d.id} className="card deck-card" onClick={() => start(d.id)} disabled={n === 0}>
                <p className="jp deck-jp">{d.jp}</p>
                <b>{d.label}</b>
                <p className="muted" style={{ fontSize: 12 }}>{n} kartu · mulai →</p>
              </button>
            );
          })}
        </div>
      )}

      {phase === "run" && cur && (
        <div className="card">
          <div className="hud">
            <span>Sisa <b>{queue.length}</b></span><span>✓ Hafal <b>{done}</b></span><span>↻ Diulang <b>{again}</b></span>
            <span className="chip static">{DECKS.find(d => d.id === scope)!.label}</span>
          </div>
          <span className="track" style={{ marginBottom: 18 }}>
            <span className="fill" style={{ width: `${total ? done / total * 100 : 0}%`, background: "linear-gradient(90deg,var(--green),var(--teal))" }} />
          </span>
          <div className="fc">
            <div className={`fc-in ${flip ? "flip" : ""}`} onClick={() => setFlip(f => !f)} role="button" aria-label="Balik kartu" tabIndex={0}
              onKeyDown={e => { if (e.key === "Enter") setFlip(f => !f); }}>
              <div className="fc-face fc-front">
                <span className="fj">{cur.front}</span>
                <button className="btn btn-sm" onClick={e => { e.stopPropagation(); speak(cur.front); }}>🔊 Dengar</button>
                <p className="muted" style={{ fontSize: 11 }}>tebak dulu… <kbd>Spasi</kbd> buat balik</p>
              </div>
              <div className="fc-face fc-back">
                <span className="fr">{cur.romaji}</span>
                <p className={`fc-detail ${cur.isVocab ? "vocab" : ""}`}>{cur.detail}</p>
                {!cur.isVocab && cur.word && (
                  <p><b className="jp" style={{ color: "var(--text)", fontSize: 17 }}>{cur.word}</b> · {cur.wordRomaji} · <em style={{ color: "var(--teal)", fontStyle: "normal" }}>{cur.wordMeaning}</em></p>
                )}
              </div>
            </div>
          </div>
          <div className="fc-btns">
            <button className="btn" disabled={!flip} onClick={() => rate(false)} style={{ borderColor: "var(--warn)", color: "var(--warn)" }}>← Belum</button>
            <button className="btn btn-ok" disabled={!flip} onClick={() => rate(true)}>Hafal →</button>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="card" style={{ textAlign: "center", padding: 36 }}>
          <p style={{ fontSize: 44 }}>🎉</p>
          <h2>Sesi kelar — semua kartu hafal!</h2>
          <p className="muted" style={{ marginTop: 8 }}>Sesi flashcard ke-<b style={{ color: "var(--gold)" }}>{flashSessions}</b> kesimpan. {done} kartu hafal, {again}× diulang.</p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={() => start(scope)}>↻ Sesi baru ({DECKS.find(d => d.id === scope)!.label})</button>
            <button className="btn" onClick={() => setPhase("setup")}>Ganti deck</button>
          </div>
        </div>
      )}
    </Reveal>
  );
}