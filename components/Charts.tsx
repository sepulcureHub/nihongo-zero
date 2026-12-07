"use client";
import { useState } from "react";
import type { QuizRun } from "@/lib/store";
import { useStore, useUI } from "@/lib/store";
import { HIRA, KATA, DAK_H, DAK_K, YOO_H, YOO_K, GRID, HIRA_BY_R, KATA_BY_R, ROWS, type Script } from "@/lib/kana";
import { knownIn } from "@/lib/stats";
import { dateKey, addDays } from "@/lib/dates";

export function AreaChart({ runs }: { runs: QuizRun[] }) {
  const rs = runs.slice(-14);
  if (!rs.length) return null;
  const W = 600, H = 180, P = 30;
  const x = (i: number) => rs.length === 1 ? W / 2 : P + i * (W - P * 2) / (rs.length - 1);
  const y = (p: number) => H - P - p / 100 * (H - P * 2);
  let d = `M ${x(0)} ${y(rs[0].pct)}`;
  for (let i = 1; i < rs.length; i++) {
    const cx = (x(i - 1) + x(i)) / 2;
    d += ` C ${cx} ${y(rs[i - 1].pct)}, ${cx} ${y(rs[i].pct)}, ${x(i)} ${y(rs[i].pct)}`;
  }
  const area = `${d} L ${x(rs.length - 1)} ${H - P} L ${x(0)} ${H - P} Z`;
  const last = rs[rs.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="hist" role="img" aria-label="Riwayat skor latihan">
      <defs>
        <linearGradient id="area-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 50, 100].map(v => (
        <g key={v}>
          <line x1={P} x2={W - P} y1={y(v)} y2={y(v)} stroke="var(--line)" strokeDasharray="2 6" />
          <text x={4} y={y(v) + 4} fontSize={10} fill="var(--muted)">{v}</text>
        </g>
      ))}
      <line x1={P} x2={W - P} y1={y(90)} y2={y(90)} stroke="var(--green)" strokeDasharray="6 5" strokeWidth={1.4} />
      <text x={W - P - 4} y={y(90) - 6} fontSize={10} fill="var(--green)" textAnchor="end">target fase 1 · 90</text>
      <path d={area} fill="url(#area-gold)" />
      <path d={d} fill="none" stroke="var(--gold)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      {rs.map((r, i) => (
        <circle key={r.at + "-" + i} cx={x(i)} cy={y(r.pct)} r={5}
          fill={r.pct >= 90 ? "var(--green)" : r.pct >= 60 ? "var(--gold)" : "var(--red)"} stroke="var(--surface)" strokeWidth={2}>
          <title>{r.pct}% · {r.mode}</title>
        </circle>
      ))}
      <text x={Math.min(x(rs.length - 1) + 12, W - 46)} y={y(last.pct) - 10} fontSize={12} fontWeight={700} fill="var(--gold)">{last.pct}%</text>
    </svg>
  );
}

export function RingsChart() {
  const memorized = useStore(s => s.memorized);
  const groups = [
    { jp: "ひらがな", latin: "Hiragana", max: 46, color: "var(--red)", v: knownIn(memorized, HIRA) },
    { jp: "カタカナ", latin: "Katakana", max: 46, color: "var(--blue)", v: knownIn(memorized, KATA) },
    { jp: "ダクテン", latin: "Dakuten ゛゜", max: 50, color: "var(--gold)", v: knownIn(memorized, DAK_H) + knownIn(memorized, DAK_K) },
    { jp: "ヨウオン", latin: "Yōon ゃゅょ", max: 66, color: "var(--green)", v: knownIn(memorized, YOO_H) + knownIn(memorized, YOO_K) }
  ];
  const totalV = groups.reduce((n, g) => n + g.v, 0);
  const totalPct = Math.round(totalV / 208 * 100);
  const S = 240, cx = S / 2, radii = [104, 84, 64, 44];
  return (
    <div className="card rings-card">
      <div>
        <p className="mini-label">Penguasaan Kana — semua variabel BAB 1</p>
        <p className="muted" style={{ fontSize: 12 }}>Satu grafik buat seluruh aksara BAB 1: tiap ring = satu kelompok.</p>
        <svg viewBox={`0 0 ${S} ${S}`} className="rings" role="img" aria-label={`Penguasaan kana ${totalPct}%`}>
          {groups.map((g, i) => {
            const r = radii[i], c = 2 * Math.PI * r, p = g.max ? g.v / g.max : 0;
            return (
              <g key={g.latin}>
                <circle cx={cx} cy={cx} r={r} fill="none" stroke="var(--line)" strokeWidth={13} opacity={0.5} />
                <circle cx={cx} cy={cx} r={r} fill="none" stroke={g.color} strokeWidth={13} strokeLinecap="round"
                  strokeDasharray={`${c * p} ${c}`} transform={`rotate(-90 ${cx} ${cx})`}
                  style={{ transition: "stroke-dasharray .7s ease" }}>
                  <title>{`${g.latin}: ${g.v}/${g.max}`}</title>
                </circle>
              </g>
            );
          })}
          <text x={cx} y={cx - 4} textAnchor="middle" fontSize={26} fontWeight={800} fill="var(--text)">{totalPct}%</text>
          <text x={cx} y={cx + 16} textAnchor="middle" fontSize={10} fill="var(--muted)">{totalV}/208 kana</text>
        </svg>
      </div>
      <ul className="rings-legend">
        {groups.map(g => (
          <li key={g.latin}>
            <i className="dot" style={{ background: g.color }} />
            <span className="rl-t"><b className="jp">{g.jp}</b><small>{g.latin}</small></span>
            <span className="rl-v"><b>{g.v}/{g.max}</b><small>{g.max ? Math.round(g.v / g.max * 100) : 0}%</small></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function KanaHeatmap() {
  const memorized = useStore(s => s.memorized);
  const openKana = useUI(s => s.openKana);
  const [script, setScript] = useState<Script>("h");
  const list = script === "h" ? HIRA : KATA;
  const byR = script === "h" ? HIRA_BY_R : KATA_BY_R;
  const known = knownIn(memorized, list);
  const pct = Math.round(known / 46 * 100);
  return (
    <div className="card">
      <div className="heat-head">
        <div>
          <p className="mini-label">Peta hafalan gojūon — klik kotaknya buat detail + audio</p>
          <p className="muted" style={{ fontSize: 12 }}>Kotak menyala = hafal. Angka di kanan = jumlah hafal per baris.</p>
        </div>
        <div className="seg" role="tablist" aria-label="Pilih aksara peta">
          <button className={script === "h" ? "on" : ""} onClick={() => setScript("h")}>ひらがな</button>
          <button className={script === "k" ? "on" : ""} onClick={() => setScript("k")}>カタカナ</button>
        </div>
      </div>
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
          const rowKnown = ks.filter(k => memorized[k.id]).length;
          const label = ROWS.find(x => x.id === ks[0].row)?.label ?? "";
          return (
            <div className="hrow" key={ri}>
              <span className="hrow-label">{label}</span>
              <div className="hrow-cells">
                {cells.map((r, ci) => {
                  if (!r) return <span key={ci} className="hcell empty" aria-hidden />;
                  const k = byR[r], on = !!memorized[k.id];
                  return (
                    <button key={r} className={`hcell ${on ? (script === "h" ? "on-h" : "on-k") : ""}`}
                      title={`${k.romaji}${on ? " · hafal" : " · belum"}`}
                      aria-label={`${k.jp} ${k.romaji}${on ? " hafal" : " belum"}`}
                      onClick={() => openKana(script, list.findIndex(x => x.id === k.id))}>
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
    </div>
  );
}

export function ActivityCalendar({ log, weeks = 16 }: { log: Record<string, number>; weeks?: number }) {
  const today = new Date();
  const todayK = dateKey(today);
  let start = addDays(today, -(weeks * 7 - 1));
  start = addDays(start, -start.getDay());
  const weeksArr: { key: string; count: number; isToday: boolean }[][] = [];
  let cur: { key: string; count: number; isToday: boolean }[] = [];
  let d = new Date(start);
  while (true) {
    const k = dateKey(d);
    cur.push({ key: k, count: log[k] ?? 0, isToday: k === todayK });
    if (cur.length === 7) { weeksArr.push(cur); cur = []; }
    if (k === todayK) break;
    d = addDays(d, 1);
  }
  if (cur.length) weeksArr.push(cur);
  const lvl = (n: number) => n === 0 ? "lv0" : n < 5 ? "lv1" : n < 15 ? "lv2" : n < 30 ? "lv3" : "lv4";
  return (
    <div className="actcal" role="img" aria-label="Kalender aktivitas belajar">
      {weeksArr.map((week, wi) => (
        <div className="actcal-week" key={wi}>
          {week.map(cell => (
            <div key={cell.key} className={`actcal-cell ${lvl(cell.count)}${cell.isToday ? " today" : ""}`}
              title={`${cell.key}: ${cell.count} aksi`} />
          ))}
        </div>
      ))}
    </div>
  );
}