"use client";
import { Component, useState, type ReactNode } from "react";
import { repairRows } from "@/lib/vocabGuard";
import { useStore, useUI } from "@/lib/store";
import { flushSave } from "@/lib/cloudSync";
function useRepair() {
  const rows = useStore(s => s.vocab);
  const saveVocab = useStore(s => s.saveVocab);
  const toast = useUI(s => s.toast);
  const [busy, setBusy] = useState(false);
  const report = repairRows(rows);
  const run = async () => {
    setBusy(true);
    for (const f of report.fixed) saveVocab(f.row);
    await flushSave();
    setBusy(false);
    toast(report.fixed.length ? `✓ ${report.fixed.length} kata dinormalkan. Kamus siap lagi.` : "Nggak ada yang perlu diperbaiki.");
    return report.fixed.length;
  };
  return { report, busy, run };
}
function RepairPanel({ message, onReset }: { message?: string; onReset?: () => void }) {
  const { report, busy, run } = useRepair();
  const [done, setDone] = useState(false);
  const fix = async () => { await run(); setDone(true); if (onReset) setTimeout(onReset, 350); };
  return (
    <div className="card" style={{ borderLeft: "3px solid var(--red)", marginBottom: 16 }}>
      <div className="sec-head" style={{ marginTop: 0 }}>
        <span className="kanji-badge">救</span>
        <div>
          <h2 style={{ fontSize: 18 }}>Data Kamus perlu dinormalkan</h2>
          <p className="muted">Ada kata dengan penulisan yang nggak bisa dibaca mesin kana, jadi daftar Kamus gagal ditampilkan. Datanya utuh — nggak ada yang hilang.</p>
        </div>
      </div>
      {message && <p className="trap" style={{ fontSize: 12, marginTop: 12 }}><b>Pesan teknis:</b> {message}</p>}
      <div className="head-row" style={{ marginTop: 12 }}>
        <span className="chip static">{report.total} kata total</span>
        <span className="chip gold static">{report.fixed.length} perlu diperbaiki</span>
        {report.dupes.length > 0 && <span className="chip static">{report.dupes.length} kembar</span>}
      </div>
      {report.fixed.length > 0 && (
        <div className="mn-sub" style={{ marginTop: 14 }}>
          {report.fixed.slice(0, 8).map(f => (
            <div key={f.row.id} className="mn-sub-row">
              <b>→</b>
              <span style={{ fontSize: 12.5 }}><span className="muted">{f.from}</span> jadi <b className="jp">{f.to}</b></span>
            </div>
          ))}
          {report.fixed.length > 8 && <p className="muted" style={{ fontSize: 12 }}>…dan {report.fixed.length - 8} kata lain, diperbaiki sekaligus.</p>}
        </div>
      )}
      <div className="cta-row" style={{ marginTop: 14 }}>
        <button className="btn btn-primary" onClick={() => void fix()} disabled={busy || done}>{busy ? "Memperbaiki…" : done ? "✓ Selesai" : `🛠 Perbaiki ${report.fixed.length} kata sekarang`}</button>
        {onReset && <button className="btn btn-ghost" onClick={onReset} disabled={busy}>↻ Muat ulang Kamus</button>}
      </div>
      <p className="muted" style={{ fontSize: 11.5, marginTop: 10 }}>Perbaikan cuma merapikan jp dan romaji — arti, catatan, kategori, dan status hafal nggak disentuh, lalu disinkronkan ke akun lu.</p>
    </div>
  );
}
export function VocabHealth() {
  const rows = useStore(s => s.vocab);
  const report = repairRows(rows);
  if (!report.fixed.length) return null;
  return <RepairPanel />;
}
export class VocabBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  reset = () => this.setState({ error: null });
  render() {
    if (this.state.error) return <RepairPanel message={this.state.error.message} onReset={this.reset} />;
    return this.props.children;
  }
}