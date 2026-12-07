"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { analyzeRomaji, composeKana, segScript, type KanaScript } from "@/lib/autoKana";
import { speak } from "@/lib/audio";

interface Props {
  romaji: string; onRomaji: (v: string) => void;
  jp: string; onJp: (v: string) => void;
  label: string; jpLabel: string;
  placeholder?: string; jpPlaceholder?: string;
  startManual?: boolean; autoFocus?: boolean;
  playIcon?: string; playTitle?: string; onPlay?: () => void;
}
export default function AutoKanaInput({
  romaji, onRomaji, jp, onJp, label, jpLabel, placeholder, jpPlaceholder,
  startManual, autoFocus, playIcon = "🔊", playTitle = "Dengar", onPlay
}: Props) {
  const segs = useMemo(() => analyzeRomaji(romaji), [romaji]);
  const [ov, setOv] = useState<Record<string, KanaScript>>({});
  const [manual, setManual] = useState(!!startManual);
  const composed = useMemo(() => composeKana(segs, ov), [segs, ov]);
  const jpCb = useRef(onJp);
  jpCb.current = onJp;
  useEffect(() => { if (!manual) jpCb.current(composed); }, [composed, manual]);

  const words = segs.filter(s => s.flip);
  const hiraN = words.filter(s => segScript(s, ov) === "hira").length;
  const kataN = words.length - hiraN;
  const ovN = Object.keys(ov).length;
  const flip = (key: string, cur: KanaScript) => {
    setManual(false);
    setOv(o => ({ ...o, [key]: cur === "hira" ? "kata" : "hira" }));
  };
  const resync = () => { setOv({}); setManual(false); jpCb.current(composeKana(segs, {})); };

  return (
    <div className="ak">
      <label className="f">{label}</label>
      <div className="ak-in">
        <input className="inp" value={romaji} onChange={e => { onRomaji(e.target.value); setManual(false); }}
          placeholder={placeholder} autoFocus={autoFocus} aria-label={label} />
        <button type="button" className="btn ak-play" title={playTitle} aria-label={playTitle}
          onClick={() => (onPlay ? onPlay() : speak(jp))}>{playIcon}</button>
      </div>

      <div className="ak-bar">
        <span className={manual ? "chip gold static" : "chip green static"}>
          {manual ? "✎ Mode manual" : "⚡ Otomatis aktif"}
        </span>
        {words.length > 0 && (
          <>
            <span className="ak-count"><i className="ak-dot h" />{hiraN} ひらがな</span>
            <span className="ak-count"><i className="ak-dot k" />{kataN} カタカナ</span>
          </>
        )}
        <button type="button" className="btn btn-sm" onClick={resync} disabled={!romaji.trim()}>⚡ Isi otomatis</button>
        {ovN > 0 && <button type="button" className="btn btn-sm" onClick={() => setOv({})}>↺ Reset pilihan ({ovN})</button>}
      </div>

      {words.length > 0 ? (
        <div className="ak-segs">
          {segs.map(s => {
            if (s.kind === "sep") return <span key={s.key} className="ak-gap" aria-hidden />;
            if (!s.flip) return <span key={s.key} className="ak-punct jp">{s.kana}</span>;
            const sc = segScript(s, ov) as KanaScript;
            const overridden = !!ov[s.key];
            return (
              <button type="button" key={s.key} className={`ak-seg ${sc} ${overridden ? "ov" : ""}`}
                onClick={() => flip(s.key, sc)} title={`${s.reason} — klik buat ganti aksara`}>
                <span className="ak-seg-kana jp">{sc === "kata" ? s.kata : s.hira}</span>
                <span className="ak-seg-src">{s.src}</span>
                <span className="ak-seg-tag">{sc === "kata" ? "カ" : "ひ"}</span>
                <span className="ak-seg-why">{overridden ? "pilihan lu" : s.reason}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <p className="ak-empty">Ketik romaji-nya — tiap kata otomatis dipilihkan ひらがな atau カタカナ.</p>
      )}

      <label className="f">{jpLabel}</label>
      <textarea className="inp jp ak-jp" value={jp} onChange={e => { setManual(true); onJp(e.target.value); }} placeholder={jpPlaceholder} />
      <p className="ak-note">
        Kata asli Jepang &amp; nama Jepang → <b>ひらがな</b>. Kata serapan, nama asing, dan bunyi non-Jepang (l / v / fa / ti…) → <b>カタカナ</b>. Partikel selalu <b>ひらがな</b>. Klik kotak mana pun buat ganti aksaranya sendiri, atau edit langsung di kolom Jepang.
      </p>
    </div>
  );
}