"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useStore, useUI, snapshot, type Data } from "@/lib/store";
import { knownIn, baseKnown, grammarKnown, extraKnownCount, kanjiKnownCount, mastery, levelOf, bestPct, bestStreak, readCount, ALL_SUB_IDS, fase2Pct } from "@/lib/stats";
import { Reveal, Ring, useLockBody } from "@/components/ui";
import { AreaChart, RingsChart, KanaHeatmap, ActivityCalendar } from "@/components/Charts";
import { StreakTargetCard, SrsPanel, GrammarPanel, KanjiPanel, ReadPanel, BadgeGallery } from "@/components/Retensi";

const fmt = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
export default function Progres() {
  const s = useStore();
  const toast = useUI(x => x.toast);
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirm, setConfirm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(s.name);
  useLockBody(confirm);

  const base = baseKnown(s.memorized);
  const gKnown = grammarKnown(s.grammarKnown);
  const exKnown = extraKnownCount(s.extraKnown);
  const kjKnown = kanjiKnownCount(s.kanjiKnown);
  const pct = mastery({
    memorized: s.memorized, vocab: s.vocab, vocabKnown: s.vocabKnown,
    conversations: s.conversations, convKnown: s.convKnown,
    grammarKnown: s.grammarKnown, subRead: s.subRead,
    extraKnown: s.extraKnown, kanjiKnown: s.kanjiKnown, runs: s.runs
  });
  const lv = levelOf(pct);
  const custom = s.vocab.filter(v => v.custom).length;
  const vKnown = knownIn(s.vocabKnown, s.vocab);
  const cKnown = s.conversations.filter(c => s.convKnown[c.id]).length;
  const cCustom = s.conversations.filter(c => c.custom).length;
  const cDialog = s.conversations.filter(c => c.reply).length;
  const read = readCount(s.subRead, ALL_SUB_IDS);
  const f2 = fase2Pct(s.grammarKnown, s.conversations, s.convKnown, s.subRead, s.extraKnown, s.kanjiKnown);

  const download = () => {
    const blob = new Blob([JSON.stringify({ app: "nihongo-zero", version: 7, exportedAt: new Date().toISOString(), ...snapshot() }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `nihongo-zero-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    URL.revokeObjectURL(url);
    toast("Cadangan diunduh ✓");
  };
  const restore = async (f: File) => {
    try {
      const d = JSON.parse(await f.text());
      if (!d || typeof d !== "object" || typeof d.memorized !== "object" || !Array.isArray(d.vocab)) throw new Error();
      s.restoreAll(d as Data);
      toast("Cadangan dipulihkan ✓");
    } catch { toast("File cadangan tidak valid ✗"); }
  };
  const doReset = () => {
    const snap = snapshot();
    s.resetAll(); setConfirm(false);
    toast("Semua progres dihapus.", () => { useStore.getState().restoreAll(snap); });
  };
  const saveName = () => { s.setName(nameDraft.trim() || "Pembelajar"); setEditing(false); };

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">録</span> Progres · ダッシュボード</p>
        <h1>Progres lu — kelihatan mana yang kuat, mana yang perlu diulang</h1>
        <p className="lead">Kana, kosakata, 16 partikel, kanji, kalimat percakapan, sub-bab yang sudah dibaca, skor kuis, streak, jadwal tinjauan, dan pencapaian. Semuanya dihitung supaya lu tahu harus mengulang bagian mana.</p>
        <div className="head-row">
          <button className="btn" onClick={download}>⇩ Unduh cadangan</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>⇧ Pulihkan cadangan</button>
          <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={e => { const f = e.target.files?.[0]; if (f) void restore(f); e.target.value = ""; }} />
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="card profile">
          <span className="avatar jp">あ</span>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div className="name-row">
              <span className="lv-badge">Lv {lv.lv}</span>
              {editing
                ? <input className="inp" style={{ maxWidth: 220 }} value={nameDraft} autoFocus onChange={e => setNameDraft(e.target.value)}
                    onBlur={saveName} onKeyDown={e => { if (e.key === "Enter") saveName(); if (e.key === "Escape") setEditing(false); }} aria-label="Nama panggilan" />
                : <><b>{s.name}</b><button className="icon-btn" onClick={() => { setNameDraft(s.name); setEditing(true); }} aria-label="Ubah nama panggilan">✎</button></>}
            </div>
            <p className="muted" style={{ fontSize: 13 }}>{lv.id} · <span className="jp">{lv.jp}</span> · TINGKAT {lv.lv}</p>
            <p className="mini-label" style={{ marginTop: 12 }}>Penguasaan keseluruhan</p>
            <p className="muted" style={{ fontSize: 11 }}>kana 34% · kosakata 10% · percakapan 10% · partikel inti 10% · pelengkap 6% · kanji 10% · sub-bab dibaca 6% · kuis 14%</p>
          </div>
          <Ring pct={pct} size={104} stroke={10} color="var(--gold)" />
        </div>
      </Reveal>

      <div className="grid g3" style={{ marginTop: 20 }}>
        <Reveal delay={0}><div className="card stat"><b>{base}/92</b><span>Kana Dasar</span></div></Reveal>
        <Reveal delay={40}><div className="card stat"><b>{vKnown}/{s.vocab.length}</b><span>Kosakata</span></div></Reveal>
        <Reveal delay={80}><div className="card stat"><b>{gKnown + exKnown}/16</b><span>Partikel</span></div></Reveal>
        <Reveal delay={120}><div className="card stat"><b>{kjKnown}/30</b><span>Kanji</span></div></Reveal>
        <Reveal delay={160}><div className="card stat"><b>{cKnown}/{s.conversations.length}</b><span>Kalimat Percakapan</span></div></Reveal>
        <Reveal delay={200}><div className="card stat"><b>{read}/{ALL_SUB_IDS.length}</b><span>Sub-bab Dipahami</span></div></Reveal>
      </div>

      <div className="grid g2" style={{ marginTop: 20 }}>
        <Reveal><StreakTargetCard /></Reveal>
        <Reveal delay={80}>
          <div className="card">
            <p className="mini-label">Kalender aktivitas · 16 minggu terakhir</p>
            <ActivityCalendar log={s.activityLog} />
            <div className="actcal-legend">
              <span>Sedikit</span>
              <span className="actcal-cell lv1" /><span className="actcal-cell lv2" />
              <span className="actcal-cell lv3" /><span className="actcal-cell lv4" />
              <span>Banyak</span>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal><div style={{ marginTop: 20 }}><ReadPanel /></div></Reveal>
      <Reveal><div style={{ marginTop: 20 }}><GrammarPanel /></div></Reveal>
      <Reveal><div style={{ marginTop: 20 }}><KanjiPanel /></div></Reveal>
      <Reveal><div style={{ marginTop: 20 }}><SrsPanel /></div></Reveal>
      <Reveal><div style={{ marginTop: 20 }}><RingsChart /></div></Reveal>
      <Reveal><div style={{ marginTop: 20 }}><KanaHeatmap /></div></Reveal>

      <div className="grid g2" style={{ marginTop: 20 }}>
        <Reveal><div className="card">
          <p className="mini-label">Kosakata dan percakapan</p>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 12 }}>
            <Ring pct={s.conversations.length ? Math.round(cKnown / s.conversations.length * 100) : 0} size={96} stroke={9} color="var(--teal)" />
            <div>
              <p style={{ fontSize: 13 }}>Kata dihafal <b style={{ color: "var(--teal)" }}>{vKnown}/{s.vocab.length}</b></p>
              <p style={{ fontSize: 13 }}>Kalimat dihafal <b style={{ color: "var(--teal)" }}>{cKnown}/{s.conversations.length}</b></p>
              <p style={{ fontSize: 13 }} className="muted">Buatan lu: <b style={{ color: "var(--gold)" }}>{custom}</b> kata · <b style={{ color: "var(--gold)" }}>{cCustom}</b> kalimat</p>
              <p style={{ fontSize: 13 }} className="muted">🎬 Dialog <b style={{ color: "var(--blue)" }}>{cDialog}</b> · Fase 2 <b style={{ color: "var(--green)" }}>{f2}%</b></p>
              <div className="cta-row" style={{ marginTop: 10 }}>
                <Link href="/kamus" className="btn btn-sm">Kamus →</Link>
                <Link href="/materi?sub=2.11" className="btn btn-sm">Percakapan →</Link>
              </div>
            </div>
          </div>
        </div></Reveal>
        <Reveal delay={80}><div className="card">
          <p className="mini-label">Riwayat skor latihan</p>
          {s.runs.length ? <AreaChart runs={s.runs} /> : <div className="empty">Belum ada riwayat. <Link href="/latihan">Coba satu sesi latihan →</Link></div>}
        </div></Reveal>
      </div>

      <Reveal><div style={{ marginTop: 20 }}><BadgeGallery /></div></Reveal>

      <div className="grid g3" style={{ marginTop: 20 }}>
        {[["🏅", `${bestPct(s.runs)}%`, "Skor Terbaik"], ["🎯", `${s.runs.length}×`, "Latihan Dimainkan"], ["🔥", `${bestStreak(s.runs)}`, "Streak Terbaik Kuis"],
          ["🎴", `${s.flashSessions}`, "Sesi Flashcard"], ["✍️", `${custom + cCustom}`, "Buatan Sendiri"], ["📚", `${s.vocab.length + s.conversations.length}`, "Total Materi"]].map(([e, v, l], i) => (
          <Reveal key={l} delay={i * 50}><div className="card stat"><b>{e} {v}</b><span>{l}</span></div></Reveal>
        ))}
      </div>

      <Reveal><div className="card" style={{ marginTop: 20 }}>
        <p className="mini-label">Sesi terakhir</p>
        {s.runs.length === 0 && <div className="empty">Belum ada sesi. Grafik ini akan terisi setelah lu selesai satu latihan.</div>}
        {[...s.runs].slice(-6).reverse().map(r => (
          <div key={r.at} className="sess">
            <span className="when">{fmt.format(r.at)}</span>
            <span className="chip static" style={{ fontSize: 11 }}>{r.mode}</span>
            <b style={{ color: r.pct >= 90 ? "var(--green)" : r.pct >= 60 ? "var(--gold)" : "var(--red)" }}>{r.pct}%</b>
            <span>🔥 {r.streak}</span>
          </div>
        ))}
      </div></Reveal>

      <Reveal><div className="card danger" style={{ marginTop: 20 }}>
        <p className="mini-label" style={{ color: "var(--danger)" }}>Hapus semua progres</p>
        <p className="muted" style={{ fontSize: 13 }}>Yang terhapus: kana, kata, partikel, kanji, kalimat, sub-bab dipahami, <b>kata dan kalimat buatan lu</b>, skor latihan, streak, jadwal tinjauan, pencapaian, dan riwayat. Masih bisa dibatalkan lewat notifikasi sesaat setelah menghapus.</p>
        <button className="btn btn-danger" style={{ marginTop: 12 }} onClick={() => setConfirm(true)}>Hapus semua progres</button>
      </div></Reveal>

      {confirm && (
        <div className="scrim" onClick={() => setConfirm(false)}>
          <div className="modal card" role="alertdialog" aria-modal="true" aria-label="Konfirmasi hapus" onClick={e => e.stopPropagation()}>
            <div className="modal-head"><span className="kanji-badge" style={{ background: "linear-gradient(135deg,var(--red),var(--red-deep))", color: "#fff" }}>危</span><b>Hapus semua progres?</b></div>
            <p className="muted" style={{ fontSize: 13 }}>Semuanya kembali ke nol, termasuk kata dan kalimat buatan lu. Masih bisa dibatalkan lewat notifikasi sesaat setelah menghapus.</p>
            <div className="cta-row">
              <button className="btn" onClick={() => setConfirm(false)}>Batal</button>
              <button className="btn btn-danger" onClick={doReset}>Ya, hapus semua</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}