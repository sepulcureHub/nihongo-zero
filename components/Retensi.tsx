"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { calcStreak, todayKey } from "@/lib/dates";
import { BADGES } from "@/lib/badges";
import { PARTICLES } from "@/lib/grammar";
import { srsBoxes, srsDue, srsMature, srsForecast, srsNext, SRS_INTERVALS, SRS_BOX_META } from "@/lib/srs";
import { Ring } from "./ui";

const TARGETS = [5, 10, 15, 20];
const fmtDay = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short" });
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
      <p className="mini-label">Streak &amp; Target Harian</p>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginTop: 12 }}>
        <Ring pct={pct} size={96} stroke={9} color={done ? "var(--green)" : "var(--gold)"} />
        <div style={{ flex: 1, minWidth: 170 }}>
          <p style={{ fontSize: 14 }}>
            Hari ini <b style={{ color: done ? "var(--green)" : "var(--gold)" }}>{today}</b> / {dailyTarget} aksi
            {done && <b style={{ color: "var(--green)" }}> ✓ Tercapai!</b>}
          </p>
          <p style={{ fontSize: 14 }} className="muted">
            🔥 Streak <b style={{ color: streak > 0 ? "var(--red)" : "inherit" }}>{streak}</b> hari
            {streak === 0 && " — mulai hari ini!"}
          </p>
          <div className="toolbar" style={{ marginBottom: 0, marginTop: 12, gap: 6 }}>
            <span className="muted" style={{ fontSize: 11 }}>Target:</span>
            {TARGETS.map(t => (
              <button key={t} className={`chip ${dailyTarget === t ? "on" : ""}`} onClick={() => setDailyTarget(t)}>{t}</button>
            ))}
          </div>
        </div>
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
  return (
    <div className="card">
      <div className="srs-head">
        <div style={{ flex: 1, minWidth: 200 }}>
          <p className="mini-label">Fase 2 · 9 partikel inti — 助詞</p>
          <p className="muted" style={{ fontSize: 12 }}>Klik partikel buat buka sub-bab teorinya. Semua latihan ada di halaman Latihan.</p>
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
        <span className="chip static">Kalimat percakapan <b>{conversations.length}</b></span>
        <span className="chip green static">Dihafal <b>{cKnown}</b></span>
        <Link href="/materi?sub=2.11" className="btn btn-sm">語 Buka percakapan →</Link>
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
          <p className="mini-label">Kotak Memori · Leitner 5 tingkat</p>
          <p className="muted" style={{ fontSize: 12 }}>Tiap kali lu jawab <b>Hafal</b>, kartu naik kotak dan jarak tinjaunya makin panjang (1→3→7→14→30 hari). Jawab <b>Belum</b> balik ke kotak 1.</p>
        </div>
        {due > 0
          ? <Link href="/materi?sub=1.5&deck=review" className="btn btn-primary btn-sm">復習 Tinjau {due} kartu →</Link>
          : <span className="chip green static">✓ Nggak ada yang jatuh tempo</span>}
      </div>
      {total === 0 ? (
        <div className="empty">
          Belum ada kartu terjadwal. Tandai kana hafal di <Link href="/materi?sub=1.2">Tabel Kana</Link>, kata di <Link href="/kamus">Kamus</Link>, atau partikel di <Link href="/materi?sub=2.1">Partikel</Link>.
        </div>
      ) : (
        <>
          <div className="head-row" style={{ marginTop: 0, marginBottom: 16 }}>
            <span className="chip static">Total <b>{total}</b> kartu</span>
            <span className={`chip ${due > 0 ? "gold" : "green"} static`}>Jatuh tempo <b>{due}</b></span>
            <span className="chip blue static">Matang (kotak 4–5) <b>{mature}</b></span>
            {next > 0 && <span className="chip static">Tinjauan berikutnya <b>{fmtDay.format(next)}</b></span>}
          </div>
          <div className="srs-bars">
            {SRS_BOX_META.map((m, i) => (
              <div className="srs-row" key={m.label}>
                <span><b className="jp" style={{ color: m.color }}>{m.jp}</b> <small className="muted">{m.label} · {SRS_INTERVALS[i]}h</small></span>
                <span className="track">
                  <span className="fill" style={{ width: `${boxes[i] / maxBox * 100}%`, background: `linear-gradient(90deg, ${m.color}, color-mix(in srgb, ${m.color} 55%, white))` }} />
                </span>
                <span className="n">{boxes[i]}</span>
              </div>
            ))}
          </div>
          <p className="mini-label" style={{ marginTop: 18 }}>Jadwal 7 hari ke depan</p>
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
      <p className="mini-label">Achievement · {unlockedBadges.length}/{BADGES.length} terbuka</p>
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