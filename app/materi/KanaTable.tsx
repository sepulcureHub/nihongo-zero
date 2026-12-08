"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { GRID, ROWS, HIRA, KATA, HIRA_BY_R, KATA_BY_R, type Script } from "@/lib/kana";
import { useStore, useUI } from "@/lib/store";
import { knownIn } from "@/lib/stats";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

export default function KanaTable({ initialRow, initialScript }: { initialRow: string | null; initialScript: string | null }) {
  const prefs = useStore(s => s.prefs);
  const [script, setScript] = useState<Script>(initialScript === "k" || initialScript === "h" ? initialScript : prefs.defaultScript);
  const [row, setRow] = useState(initialRow && ROWS.some(r => r.id === initialRow) ? initialRow : "all");
  const [hideR, setHideR] = useState(!prefs.showRomaji);
  const memorized = useStore(s => s.memorized);
  const openKana = useUI(s => s.openKana);
  useEffect(() => {
    if (initialScript === "h" || initialScript === "k") setScript(initialScript);
    if (initialRow && ROWS.some(r => r.id === initialRow)) setRow(initialRow);
  }, [initialRow, initialScript]);

  const list = script === "h" ? HIRA : KATA;
  const byR = script === "h" ? HIRA_BY_R : KATA_BY_R;
  const known = knownIn(memorized, list);
  const pct = Math.round(known / 46 * 100);

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">一</span>
        <div><h2>Tabel Kana — 五十音 gojūon</h2><p>Klik sel mana pun untuk mendengar bunyinya, membaca cara mengingat, melihat contoh kata, dan menandai hafal. Nyalakan mode hafalan untuk menguji diri.</p></div>
      </div>
      <div className="toolbar">
        <div className="seg" role="tablist" aria-label="Pilih aksara">
          <button className={script === "h" ? "on" : ""} onClick={() => setScript("h")}>ひらがな</button>
          <button className={script === "k" ? "on" : ""} onClick={() => setScript("k")}>カタカナ</button>
        </div>
        <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
          Mode hafalan
          <button className={hideR ? "sw on" : "sw"} role="switch" aria-checked={hideR} aria-label="Mode hafalan: sembunyikan romaji" onClick={() => setHideR(!hideR)} />
        </label>
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        <button className={row === "all" ? "chip on" : "chip"} onClick={() => setRow("all")}>Semua baris</button>
        {ROWS.map(r => (
          <button key={r.id} className={row === r.id ? "chip on" : "chip"} onClick={() => setRow(r.id)}>{r.label}</button>
        ))}
      </div>
      <div className="card">
        <div className="heat-meter">
          <span className="track">
            <span className="fill" style={{
              width: `${pct}%`,
              background: script === "h" ? "linear-gradient(90deg,var(--red),var(--gold))" : "linear-gradient(90deg,var(--blue),var(--teal))"
            }} />
          </span>
          <b>{known}/46</b>
        </div>
        <div className="hrows">
          {GRID.map((cells, ri) => {
            const ks = cells.filter(Boolean).map(r => byR[r as string]);
            const meta = ROWS.find(x => x.id === ks[0].row)!;
            if (row !== "all" && meta.id !== row) return null;
            const rowKnown = ks.filter(k => memorized[k.id]).length;
            return (
              <div className="hrow" key={ri}>
                <span className="hrow-label">{meta.label}</span>
                <div className="hrow-cells">
                  {cells.map((r, ci) => {
                    if (!r) return <span key={ci} className="hcell empty" aria-hidden />;
                    const k = byR[r], on = !!memorized[k.id];
                    return (
                      <button key={k.id} className={`hcell ${on ? (script === "h" ? "on-h" : "on-k") : ""} ${hideR ? "hide-r" : ""}`}
                        title={`${k.romaji}${on ? " · sudah hafal" : " · belum hafal"}`}
                        aria-label={`${k.jp} ${k.romaji}${on ? " sudah hafal" : " belum hafal"}`}
                        onClick={() => { speak(k.jp); openKana(script, list.findIndex(x => x.id === k.id)); }}>
                        <span className="hc-jp">{k.jp}</span>
                        <span className="hc-r">{k.romaji}</span>
                      </button>
                    );
                  })}
                </div>
                <span className={`hrow-count ${rowKnown === ks.length ? "full" : ""}`}>{rowKnown}/{ks.length}</span>
              </div>
            );
          })}
        </div>
        <p className="muted" style={{ fontSize: 12, marginTop: 14 }}>
          Kotak menyala berarti sudah hafal. Klik untuk mendengar sekaligus membuka detail. Dakuten dan yōon ada di <Link href="/materi?sub=1.3" style={{ color: "var(--blue)", fontWeight: 700 }}>Aturan Baca →</Link>
        </p>
      </div>
    </Reveal>
  );
}