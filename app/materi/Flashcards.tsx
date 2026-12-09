"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { HIRA, KATA, ALL_KANA, shuffle, type Kana } from "@/lib/kana";
import { PARTICLES, PARTICLE_MAP } from "@/lib/grammar";
import { EXTRA_MAP } from "@/lib/grammarExtra";
import { KANJI_MAP } from "@/lib/kanji";
import type { ConvReply } from "@/lib/conversation";
import { useStore, useUI, type LearnKind } from "@/lib/store";
import { srsDue, srsNext, SRS_BOX_META } from "@/lib/srs";
import { speak, speakSeq, blip } from "@/lib/audio";
import { Reveal } from "@/components/ui";
type DeckId = "review" | "h" | "k" | "mix" | "vocab" | "conv" | "grammar";
interface FCard {
  id: string; front: string; romaji: string; detail: string; kind: LearnKind;
  word?: string; wordRomaji?: string; wordMeaning?: string; box?: number; reply?: ConvReply;
}
const KANA_MAP: Record<string, Kana> = Object.fromEntries(ALL_KANA.map(k => [k.id, k]));
const kanaCard = (k: Kana): FCard => ({
  id: k.id, front: k.jp, romaji: k.romaji, detail: k.mnemonic, kind: "kana",
  word: k.word, wordRomaji: k.wordRomaji, wordMeaning: k.wordMeaning
});
const DECKS: { id: DeckId; label: string; jp: string; desc: string }[] = [
  { id: "review", label: "Tinjauan Hari Ini", jp: "復習", desc: "Kartu yang jatuh tempo, terjadwal otomatis" },
  { id: "h", label: "Hiragana", jp: "ひらがな", desc: "46 kana dasar" },
  { id: "k", label: "Katakana", jp: "カタカナ", desc: "46 kana dasar" },
  { id: "mix", label: "Campur", jp: "混合", desc: "92 kana dasar" },
  { id: "vocab", label: "Kosakata", jp: "語", desc: "Semua kata di Kamus" },
  { id: "conv", label: "Percakapan", jp: "会話", desc: "Kalimat dan balasan dialog" },
  { id: "grammar", label: "Partikel", jp: "助詞", desc: "Sembilan partikel inti dan aturannya" }
];
const isDeck = (v: string): v is DeckId => DECKS.some(d => d.id === v);
const fmtDay = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" });
export default function Flashcards({ initialDeck }: { initialDeck?: string | null }) {
  const vocab = useStore(s => s.vocab);
  const conversations = useStore(s => s.conversations);
  const srs = useStore(s => s.srs);
  const prefs = useStore(s => s.prefs);
  const addFlash = useStore(s => s.addFlash);
  const flashSessions = useStore(s => s.flashSessions);
  const markLearned = useStore(s => s.markLearned);
  const srsGrade = useStore(s => s.srsGrade);
  const [scope, setScope] = useState<DeckId>(() => (initialDeck && isDeck(initialDeck) ? initialDeck : isDeck(prefs.deckDefault) ? prefs.deckDefault : "h"));
  const [phase, setPhase] = useState<"setup" | "run" | "done">("setup");
  const [queue, setQueue] = useState<FCard[]>([]);
  const [flip, setFlip] = useState(false);
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);
  const [trimmed, setTrimmed] = useState(0);
  const autoRef = useRef(false);
  const dueIds = useMemo(() => srsDue(srs), [srs]);
  const allReview = useMemo<FCard[]>(() => {
    const out: FCard[] = [];
    for (const id of dueIds) {
      const box = srs[id].box;
      const k = KANA_MAP[id];
      if (k) { out.push({ ...kanaCard(k), box }); continue; }
      const p = PARTICLE_MAP[id];
      if (p) { out.push({ id: p.id, front: p.jp, romaji: p.romaji, detail: p.rule, kind: "grammar", box }); continue; }
      const xp = EXTRA_MAP[id];
      if (xp) { out.push({ id: xp.id, front: xp.jp, romaji: xp.romaji, detail: xp.rule, kind: "extra", box }); continue; }
      const kj = KANJI_MAP[id];
      if (kj) { out.push({ id: kj.id, front: kj.char, romaji: `${kj.kun} · ${kj.on}`, detail: `${kj.arti} — ${kj.mnemonic}`, kind: "kanji", box }); continue; }
      const v = vocab.find(x => x.id === id);
      if (v) { out.push({ id: v.id, front: v.jp, romaji: v.romaji, detail: v.arti, kind: "vocab", box }); continue; }
      const cv = conversations.find(x => x.id === id);
      if (cv) out.push({ id: cv.id, front: cv.jp, romaji: cv.romaji, detail: cv.arti, kind: "conv", box, reply: cv.reply });
    }
    return out;
  }, [dueIds, vocab, conversations, srs]);
  const reviewCards = useMemo(() => (prefs.reviewLimit > 0 ? allReview.slice(0, prefs.reviewLimit) : allReview), [allReview, prefs.reviewLimit]);
  const nextDue = useMemo(() => srsNext(srs), [srs]);
  const countOf = (id: DeckId) =>
    id === "review" ? reviewCards.length : id === "vocab" ? vocab.length : id === "conv" ? conversations.length
      : id === "grammar" ? PARTICLES.length : id === "mix" ? 92 : 46;
  const start = (sc: DeckId) => {
    const cards = sc === "review" ? reviewCards
      : sc === "vocab" ? shuffle(vocab.map(v => ({ id: v.id, front: v.jp, romaji: v.romaji, detail: v.arti, kind: "vocab" as LearnKind })))
      : sc === "conv" ? shuffle(conversations.map(v => ({ id: v.id, front: v.jp, romaji: v.romaji, detail: v.arti, kind: "conv" as LearnKind, reply: v.reply })))
      : sc === "grammar" ? shuffle(PARTICLES.map(p => ({ id: p.id, front: p.jp, romaji: p.romaji, detail: `${p.name} — ${p.rule}`, kind: "grammar" as LearnKind })))
      : shuffle((sc === "h" ? HIRA : sc === "k" ? KATA : [...HIRA, ...KATA]).map(kanaCard));
    if (!cards.length) return;
    setTrimmed(sc === "review" ? allReview.length - cards.length : 0);
    setScope(sc); setQueue(cards); setFlip(false); setDone(0); setAgain(0); setPhase("run");
  };
  const rate = (hafal: boolean) => {
    if (phase !== "run" || !flip || !queue.length) return;
    const cur = queue[0];
    let next: FCard[];
    if (hafal) {
      markLearned(cur.id, cur.kind);
      blip(true); setDone(d => d + 1); next = queue.slice(1);
    } else {
      if (useStore.getState().srs[cur.id]) srsGrade(cur.id, false);
      setAgain(a => a + 1); next = [...queue.slice(1), cur];
    }
    setFlip(false); setQueue(next);
    if (!next.length) { addFlash(done + 1); setPhase("done"); }
  };
  useEffect(() => {
    if (autoRef.current || initialDeck !== "review" || phase !== "setup" || !reviewCards.length) return;
    autoRef.current = true;
    setScope("review"); setQueue(reviewCards); setTrimmed(allReview.length - reviewCards.length);
    setFlip(false); setDone(0); setAgain(0); setPhase("run");
  }, [initialDeck, reviewCards, allReview.length, phase]);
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
  const meta = cur?.box ? SRS_BOX_META[cur.box - 1] : null;
  const iv = prefs.srsIntervals;
  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">四</span>
        <div><h2>Flashcard — 暗記カード</h2>
          <p>Tebak dalam hati, buka kartunya, lalu nilai dengan jujur. Yang dijawab belum akan diulang sampai hafal. Kartu hafal naik tingkat dan dijadwalkan ulang otomatis. Keyboard: <kbd>Spasi</kbd> buka, <kbd>←</kbd> belum, <kbd>→</kbd> hafal.</p></div>
      </div>
      {phase === "setup" && (
        <>
          <div className="toolbar">
            <span className="chip static">Deck bawaan <b>{DECKS.find(d => d.id === (isDeck(prefs.deckDefault) ? prefs.deckDefault : "h"))!.label}</b></span>
            <span className="chip static">Batas tinjauan <b>{prefs.reviewLimit === 0 ? "semua" : prefs.reviewLimit}</b></span>
            <span className="chip static">Jeda tingkat <b>{iv.join(" / ")} hari</b></span>
          </div>
          <div className="deck-grid">
            {DECKS.map(d => {
              const n = countOf(d.id);
              return (
                <button key={d.id} className={`card deck-card ${d.id === "review" ? "review" : ""}`}
                  onClick={() => start(d.id)} disabled={n === 0}>
                  <p className="jp deck-jp">{d.jp}</p>
                  <b>{d.label}</b>
                  <p className="muted" style={{ fontSize: 11 }}>{d.desc}</p>
                  <p className={d.id === "review" && n > 0 ? "deck-n hot" : "deck-n"}>{n} kartu{n > 0 ? " · mulai →" : ""}</p>
                </button>
              );
            })}
          </div>
          {reviewCards.length === 0 && (
            <div className="empty" style={{ marginTop: 16 }}>
              Belum ada tinjauan yang jatuh tempo. {nextDue > 0 ? <>Jadwal berikutnya <b>{fmtDay.format(nextDue)}</b>.</> : <>Tandai kana, kata, partikel, kanji, atau kalimat sebagai hafal supaya masuk jadwal.</>}
            </div>
          )}
          {allReview.length > reviewCards.length && (
            <p className="slot-tail" style={{ marginTop: 14 }}>
              Ada {allReview.length} kartu jatuh tempo, sesi ini mengambil {reviewCards.length} teratas sesuai batas di Pengaturan. Sisanya tetap menunggu dan tidak hilang.
            </p>
          )}
        </>
      )}
      {phase === "run" && cur && (
        <div className="card">
          <div className="hud">
            <span>Sisa <b>{queue.length}</b></span><span>✓ Hafal <b>{done}</b></span><span>↻ Diulang <b>{again}</b></span>
            <span className="chip static">{DECKS.find(d => d.id === scope)!.label}</span>
            {scope === "review" && <span className="chip blue static">Leitner aktif</span>}
            {trimmed > 0 && <span className="chip gold static">{trimmed} kartu menunggu sesi berikutnya</span>}
          </div>
          <span className="track" style={{ marginBottom: 18 }}>
            <span className="fill" style={{ width: `${total ? done / total * 100 : 0}%`, background: "linear-gradient(90deg,var(--green),var(--teal))" }} />
          </span>
          <div className="fc">
            <div className={`fc-in ${flip ? "flip" : ""} ${cur.kind === "conv" ? "tall" : ""}`} onClick={() => setFlip(f => !f)} role="button" aria-label="Buka kartu" tabIndex={0}
              onKeyDown={e => { if (e.key === "Enter") setFlip(f => !f); }}>
              <div className="fc-face fc-front">
                {meta && <span className="fc-box" style={{ color: meta.color, borderColor: meta.color }}>Tingkat {cur.box} · {meta.label}</span>}
                <span className={cur.kind === "conv" ? "fj sent" : "fj"}>{cur.front}</span>
                <button className="btn btn-sm" onClick={e => { e.stopPropagation(); speak(cur.front); }}>🔊 Dengar</button>
                <p className="muted" style={{ fontSize: 11 }}>tebak dulu… <kbd>Spasi</kbd> untuk membuka</p>
              </div>
              <div className="fc-face fc-back">
                {meta && <span className="fc-box" style={{ color: meta.color, borderColor: meta.color }}>Tingkat {cur.box} → {Math.min(5, cur.box! + 1)} · {iv[Math.min(4, cur.box!)]} hari</span>}
                <span className="fr" style={cur.kind === "conv" ? { fontSize: 17 } : undefined}>{cur.romaji}</span>
                <p className={`fc-detail ${cur.kind === "vocab" || cur.kind === "conv" ? "vocab" : ""}`}>{cur.detail}</p>
                {cur.kind === "kana" && cur.word && (
                  <p><b className="jp" style={{ color: "var(--text)", fontSize: 17 }}>{cur.word}</b> · {cur.wordRomaji} · <em style={{ color: "var(--teal)", fontStyle: "normal" }}>{cur.wordMeaning}</em></p>
                )}
                {cur.reply && (
                  <div className="fc-reply">
                    <p className="mini-label" style={{ marginBottom: 4 }}>Balasan B</p>
                    <b className="jp">{cur.reply.jp}</b>
                    <p>{cur.reply.romaji}</p>
                    <p style={{ color: "var(--teal)" }}>{cur.reply.arti}</p>
                    <button className="btn btn-sm" style={{ marginTop: 8 }} onClick={e => { e.stopPropagation(); speakSeq([cur.front, cur.reply!.jp]); }}>▶ Putar dialog</button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="fc-btns">
            <button className="btn" disabled={!flip} onClick={() => rate(false)} style={{ borderColor: "var(--warn)", color: "var(--warn)" }}>← Belum (tingkat 1)</button>
            <button className="btn btn-ok" disabled={!flip} onClick={() => rate(true)}>Hafal → (naik tingkat)</button>
          </div>
        </div>
      )}
      {phase === "done" && (
        <div className="card" style={{ textAlign: "center", padding: 36 }}>
          <p style={{ fontSize: 44 }}>{scope === "review" ? "🗓️" : "🎉"}</p>
          <h2>{scope === "review" ? "Tinjauan selesai — jadwal sudah diperbarui" : "Sesi selesai — semua kartu hafal"}</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            Sesi flashcard ke-<b style={{ color: "var(--gold)" }}>{flashSessions}</b> tersimpan. {done} kartu hafal, {again} kali diulang.
            {nextDue > 0 && <> Tinjauan berikutnya <b style={{ color: "var(--teal)" }}>{fmtDay.format(nextDue)}</b>.</>}
          </p>
          <div className="cta-row" style={{ justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={() => start(scope)} disabled={countOf(scope) === 0}>↻ Sesi baru ({DECKS.find(d => d.id === scope)!.label})</button>
            <button className="btn" onClick={() => setPhase("setup")}>Ganti deck</button>
          </div>
        </div>
      )}
    </Reveal>
  );
}