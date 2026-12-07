"use client";
import { useStore } from "@/lib/store";
import { calcStreak, todayKey } from "@/lib/dates";
import { BADGES } from "@/lib/badges";
import { Ring } from "./ui";

const TARGETS = [5, 10, 15, 20];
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