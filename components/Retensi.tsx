"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { calcStreak, todayKey } from "@/lib/dates";
import { BADGES } from "@/lib/badges";
import { PARTICLES } from "@/lib/grammar";
import { readCount, BAB1_IDS, BAB2_IDS } from "@/lib/stats";
import { srsBoxes, srsDue, srsMature, srsForecast, srsNext, SRS_INTERVALS, SRS_BOX_META } from "@/lib/srs";
import { Ring } from "./ui";

const TARGETS = [5, 10, 15, 20];
const fmtDay = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" });
const BAB_LABELS: Record<string, string> = {
  "1.1": "Pengenalan", "1.2": "Tabel Kana", "1.3": "Aturan Baca", "1.4": "Menulis", "1.5": "Flashcard",
  "2.1": "Pengantar", "2.2": "は", "2.3": "が", "2.4": "を", "2.5": "に", "2.6": "で", "2.7": "へ",
  "2.8": "と", "2.9": "も", "2.10": "の", "2.11": "Percakapan", "2.12": "Aturan"
};
export function StreakTargetCard() {
  const activityLog = useStore(s => s.activityLog);
  const dailyTarget = useStore(s => s.dailyTarget);
  const setDailyTarget = useStore(s => s.setDailyTarget);
  const streak = calcStreak(activityLog);
  const today = activityLog[todayKey()] ?? 0;
  const pct = Math.min(100, Math.round(today / dailyTarget * 100));
  const done = today >= dailyTarget;
  return (
    <div className="card">
      <p className="mini-label">Streak dan target harian</p>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginTop: 12 }}>
        <Ring pct={pct} size={96} stroke={9} color={done ? "var(--green)" : "var(--gold)"} />
        <div style={{ flex: 1, minWidth: 170 }}>
          <p style={{ fontSize: 14 }}>
            Hari ini <b style={{ color: done ? "var(--green)" : "var(--gold)" }}>{today}</b> dari {dailyTarget} aksi
            {done && <b style={{ color: "var(--green)" }}> ✓ Tercapai</b>}
          </p>
          <p style={{ fontSize: 14 }} className="muted">
            🔥 Streak <b style={{ color: streak > 0 ? "var(--red)" : "inherit" }}>{streak}</b> hari
            {streak === 0 && " — mulai hari ini"}
          </p>
          <div className="toolbar" style={{ marginBottom: 0, marginTop: 12, gap: 6 }}>
            <span className="muted" style={{ fontSize: 11 }}>Target:</span>
            {TARGETS.map(t => (
              <button key={t} className={dailyTarget === t ? "chip on" : "chip"} onClick={() => setDailyTarget(t)}>{t}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReadPanel() {
  const subRead = useStore(s => s.subRead);
  const babs = [
    { label: "BAB 1 · Hiragana dan Katakana", jp: "仮名", ids: BAB1_IDS, color: "var(--red)" },
    { label: "BAB 2 · Tata Bahasa Dasar", jp: "文法", ids: BAB2_IDS, color: "var(--teal)" }
  ];
  return (
    <div className="card">
      <p className="mini-label">Sub-bab yang sudah lu tandai paham</p>
      <p className="muted" style={{ fontSize: 12 }}>Tombol tandai paham ada di ujung setiap sub-bab. Klik kotak di bawah untuk langsung membuka sub-babnya.</p>
      <div className="grid g2" style={{ marginTop: 14 }}>
        {babs.map(b => {
          const read = readCount(subRead, b.ids);
          const pct = Math.round(read / b.ids.length * 100);
          return (
            <div key={b.label} className="readbab">
              <div className="readbab-head">
                <span className="jp" style={{ color: b.color, fontSize: 20 }}>{b.jp}</span>
                <b>{b.label}</b>
                <span className="readbab-n">{read}/{b.ids.length}</span>
              </div>
              <span className="track" style={{ margin: "10px 0 12px" }}>
                <span className="fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg,${b.color},var(--green))` }} />
              </span>
              <div className="readchips">
                {b.ids.map(id => (
                  <Link key={id} href={`/materi?sub=${id}`} className={subRead[id] ? "readchip on" : "readchip"}
                    style={subRead[id] ? { borderColor: b.color, color: b.color } : undefined} title={BAB_LABELS[id]}>
                    {subRead[id] ? "✓ " : ""}{id}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function GrammarPanel() {
  const grammarKnown = useStore(s => s.grammarKnown);
  const conversations = useStore(s => s.conversations);
  const convKnown = useStore(s => s.convKnown);
  const known = PARTICLES.filter(p => grammarKnown[p.id]).length;
  const pct = Math.round(known / PARTICLES.length * 100);
  const cKnown = conversations.filter(c => convKnown[c.id]).length;
  const dialogs = conversations.filter(c => c.reply).length;
  return (
    <div className="card">
      <div className="srs-head">
        <div style={{ flex: 1, minWidth: 200 }}>
          <p className="mini-label">Fase 2 · sembilan partikel inti — 助詞</p>
          <p className="muted" style={{ fontSize: 12 }}>Klik partikel untuk membuka sub-bab teorinya. Semua latihan ada di halaman Latihan.</p>
        </div>
        <Link href="/latihan" className="btn btn-sm">練 Uji partikel →</Link>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        <Ring pct={pct} size={96} stroke={9} color="var(--green)" />
        <div className="gtiles">
          {PARTICLES.map(p => {
            const on = !!grammarKnown[p.id];
            const n = conversations.filter(c => c.pid === p.id).length;
            return (
              <Link key={p.id} href={`/materi?sub=${p.sub}`} className={`gtile ${on ? "on" : ""}`}
                style={on ? { borderColor: p.color, background: `color-mix(in srgb, ${p.color} 14%, var(--ink2))` } : undefined}
                title={`${p.name} — ${n} kalimat percakapan`}>
                <span className="jp gtile-jp" style={{ color: on ? p.color : undefined }}>{p.jp}</span>
                <small>{p.romaji}</small>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="head-row" style={{ marginTop: 16 }}>
        <span className="chip static">Kalimat <b>{conversations.length}</b></span>
        <span className="chip green static">Dihafal <b>{cKnown}</b></span>
        <span className="chip blue static">🎬 Dialog <b>{dialogs}</b></span>
        <Link href="/materi?sub=2.11" className="btn btn-sm">語 Buka percakapan →</Link>
        <Link href="/materi?sub=1.5&deck=review" className="btn btn-sm">復習 Tinjauan →</Link>
      </div>
    </div>
  );
}

export function SrsPanel() {
  const srs = useStore(s => s.srs);
  const total = Object.keys(srs).length;
  const boxes = srsBoxes(srs);
  const due = srsDue(srs).length;
  const mature = srsMature(srs);
  const forecast = srsForecast(srs, 7);
  const next = srsNext(srs);
  const maxBox = Math.max(1, ...boxes);
  const maxF = Math.max(1, ...forecast);
  return (
    <div className="card">
      <div className="srs-head">
        <div style={{ flex: 1, minWidth: 200 }}>
          <p className="mini-label">Tingkat memori · Leitner lima tingkat</p>
          <p className="muted" style={{ fontSize: 12 }}>Kana, kosakata, partikel, dan kalimat percakapan semuanya masuk jadwal ini. Menjawab <b>Hafal</b> menaikkan tingkat dengan jarak 1, 3, 7, 14, lalu 30 hari. Menjawab <b>Belum</b> kembali ke tingkat 1.</p>
        </div>
        {due > 0
          ? <Link href="/materi?sub=1.5&deck=review" className="btn btn-primary btn-sm">復習 Tinjau {due} kartu →</Link>
          : <span className="chip green static">✓ Tidak ada yang jatuh tempo</span>}
      </div>
      {total === 0 ? (
        <div className="empty">
          Belum ada kartu terjadwal. Tandai kana di <Link href="/materi?sub=1.2">Tabel Kana</Link>, kata di <Link href="/kamus">Kamus</Link>, partikel di <Link href="/materi?sub=2.1">Partikel</Link>, atau kalimat di <Link href="/materi?sub=2.11">Percakapan</Link>.
        </div>
      ) : (
        <>
          <div className="head-row" style={{ marginTop: 0, marginBottom: 16 }}>
            <span className="chip static">Total <b>{total}</b> kartu</span>
            <span className={due > 0 ? "chip gold static" : "chip green static"}>Jatuh tempo <b>{due}</b></span>
            <span className="chip blue static">Matang, tingkat 4–5 <b>{mature}</b></span>
            {next > 0 && <span className="chip static">Tinjauan berikutnya <b>{fmtDay.format(next)}</b></span>}
          </div>
          <div className="srs-bars">
            {SRS_BOX_META.map((m, i) => (
              <div className="srs-row" key={m.label}>
                <span><b className="jp" style={{ color: m.color }}>{m.jp}</b> <small className="muted">{m.label} · {SRS_INTERVALS[i]} hari</small></span>
                <span className="track">
                  <span className="fill" style={{ width: `${boxes[i] / maxBox * 100}%`, background: `linear-gradient(90deg, ${m.color}, color-mix(in srgb, ${m.color} 55%, white))` }} />
                </span>
                <span className="n">{boxes[i]}</span>
              </div>
            ))}
          </div>
          <p className="mini-label" style={{ marginTop: 18 }}>Jadwal tujuh hari ke depan</p>
          <div className="srs-fc">
            {forecast.map((n, i) => (
              <div className="srs-fc-col" key={i} title={`${n} kartu`}>
                <b>{n}</b>
                <span className="srs-fc-bar" style={{ height: `${Math.max(4, n / maxF * 100)}%`, opacity: n ? 1 : 0.3 }} />
                <small>{i === 0 ? "ini" : `+${i}`}</small>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function BadgeGallery() {
  const unlockedBadges = useStore(s => s.unlockedBadges);
  return (
    <div className="card">
      <p className="mini-label">Pencapaian · {unlockedBadges.length} dari {BADGES.length} terbuka</p>
      <div className="badge-grid">
        {BADGES.map(b => {
          const unlocked = unlockedBadges.includes(b.id);
          return (
            <div key={b.id} className={`badge-item ${unlocked ? "" : "locked"}`} title={b.desc}>
              <span className="badge-icon">{b.icon}</span>
              <b>{b.name}</b>
              <span className="jp badge-jp">{b.jp}</span>
              <small>{b.desc}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}