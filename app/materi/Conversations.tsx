"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, useUI } from "@/lib/store";
import { CONV_CATS, convUid, type Conversation, type ConvCat } from "@/lib/conversation";
import { PARTICLES, PARTICLE_MAP } from "@/lib/grammar";
import { romajiToKana } from "@/lib/romaji";
import type { Script } from "@/lib/kana";
import { speak } from "@/lib/audio";
import { Reveal, useLockBody } from "@/components/ui";

type Sort = "manual" | "az" | "cat";
export default function Conversations({ q: qParam, pid: pidParam }: { q: string; pid: string }) {
  const conversations = useStore(s => s.conversations);
  const convKnown = useStore(s => s.convKnown);
  const toggleConv = useStore(s => s.toggleConv);
  const removeConv = useStore(s => s.removeConv);
  const restoreConv = useStore(s => s.restoreConv);
  const reorderConv = useStore(s => s.reorderConv);
  const toast = useUI(s => s.toast);
  const [pid, setPid] = useState<string>(pidParam && PARTICLE_MAP[pidParam] ? pidParam : "all");
  const [cat, setCat] = useState<"all" | ConvCat>("all");
  const [q, setQ] = useState(qParam);
  const [sort, setSort] = useState<Sort>("manual");
  const [modal, setModal] = useState<{ v?: Conversation } | null>(null);
  const dragId = useRef<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  useEffect(() => { setQ(qParam); }, [qParam]);
  useEffect(() => { if (pidParam && PARTICLE_MAP[pidParam]) setPid(pidParam); }, [pidParam]);

  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    let l = conversations.filter(v =>
      (pid === "all" || v.pid === pid) && (cat === "all" || v.cat === cat) &&
      (!ql || v.jp.includes(q.trim()) || v.romaji.toLowerCase().includes(ql) || v.arti.toLowerCase().includes(ql)));
    if (sort === "az") l = [...l].sort((a, b) => a.romaji.localeCompare(b.romaji));
    if (sort === "cat") l = [...l].sort((a, b) => a.cat.localeCompare(b.cat));
    return l;
  }, [conversations, pid, cat, q, sort]);

  const del = (v: Conversation) => {
    const wasKnown = !!convKnown[v.id];
    removeConv(v.id);
    toast(`Kalimat dihapus.`, () => restoreConv(v, wasKnown));
  };
  const known = conversations.filter(v => convKnown[v.id]).length;

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">語</span>
        <div><h2>Kalimat percakapan — 会話文</h2>
          <p>Semua contoh kalimat BAB 2 berkumpul di sini — bukan di sub-bab teori. Ketik romaji-nya, huruf Jepangnya keisi otomatis. ✎ buat edit, 🗑 buat hapus (bisa di-undo), ★ buat tandai hafal. Semua langsung kesimpan.</p></div>
      </div>

      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => setModal({})}>+ Tambah kalimat</button>
        <input className="inp" style={{ maxWidth: 220 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kalimat / arti…" aria-label="Cari kalimat" />
        <select className="inp" style={{ maxWidth: 170 }} value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Urutkan">
          <option value="manual">Urutan lu (drag)</option><option value="az">Romaji A–Z</option><option value="cat">Situasi</option>
        </select>
        <span className="chip gold static">{list.length} kalimat</span>
        <span className="chip green static">★ {known}/{conversations.length}</span>
      </div>

      <div className="toolbar" style={{ gap: 6 }}>
        <button className={`chip ${pid === "all" ? "on" : ""}`} onClick={() => setPid("all")}>Semua partikel</button>
        {PARTICLES.map(p => (
          <button key={p.id} className={`chip ${pid === p.id ? "on" : ""}`} onClick={() => setPid(p.id)}>
            <span className="jp">{p.jp}</span> {p.romaji}
          </button>
        ))}
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        <button className={`chip ${cat === "all" ? "on" : ""}`} onClick={() => setCat("all")}>Semua situasi</button>
        {CONV_CATS.map(c => <button key={c.id} className={`chip ${cat === c.id ? "on" : ""}`} onClick={() => setCat(c.id)}>{c.jp} {c.label}</button>)}
      </div>

      {pid !== "all" && (
        <p className="muted" style={{ fontSize: 12, marginBottom: 14 }}>
          Filter aktif: <b className="jp" style={{ color: PARTICLE_MAP[pid].color }}>{PARTICLE_MAP[pid].jp}</b> {PARTICLE_MAP[pid].name} · <a href={`/materi?sub=${PARTICLE_MAP[pid].sub}`} style={{ color: "var(--blue)", fontWeight: 700 }}>baca teorinya →</a>
        </p>
      )}
      {list.length === 0 && <div className="empty">Nggak ada kalimat yang cocok. Coba filter lain, atau tambah kalimat baru.</div>}

      <div className="vgrid">
        {list.map(v => {
          const p = PARTICLE_MAP[v.pid];
          return (
            <div key={v.id} className={`card vcard conv ${overId === v.id ? "drag-over" : ""}`}
              draggable={sort === "manual"}
              onDragStart={() => { dragId.current = v.id; }}
              onDragOver={e => { e.preventDefault(); if (dragId.current !== v.id) setOverId(v.id); }}
              onDragLeave={() => setOverId(o => (o === v.id ? null : o))}
              onDrop={e => { e.preventDefault(); if (dragId.current) reorderConv(dragId.current, v.id); dragId.current = null; setOverId(null); }}
              onDragEnd={() => { dragId.current = null; setOverId(null); }}>
              {sort === "manual" && <span className="grip" aria-hidden>⠿</span>}
              <button className="vj" onClick={() => speak(v.jp)} title="Dengar">{v.jp}</button>
              <p className="vr">{v.romaji}</p>
              <p className="va">{v.arti}</p>
              <div className="v-actions">
                {p && <span className="chip static" style={{ fontSize: 10, padding: "3px 9px", color: p.color }}><span className="jp">{p.jp}</span> {p.romaji}</span>}
                <span className="chip static" style={{ fontSize: 10, padding: "3px 9px" }}>{CONV_CATS.find(c => c.id === v.cat)?.jp}</span>
                <span className="grow" />
                <button className={`icon-btn ${convKnown[v.id] ? "known-star" : ""}`} onClick={() => toggleConv(v.id)} title={convKnown[v.id] ? "Batalin hafal" : "Tandai hafal"} aria-pressed={!!convKnown[v.id]}>{convKnown[v.id] ? "★" : "☆"}</button>
                <button className="icon-btn" onClick={() => setModal({ v })} title="Edit">✎</button>
                <button className="icon-btn" onClick={() => del(v)} title="Hapus">🗑</button>
              </div>
              {v.note && <p className="vn">{v.note}</p>}
            </div>
          );
        })}
      </div>
      {modal && <ConvModal v={modal.v} defaultPid={pid} onClose={() => setModal(null)} onDelete={del} />}
    </Reveal>
  );
}

function ConvModal({ v, defaultPid, onClose, onDelete }: { v?: Conversation; defaultPid: string; onClose: () => void; onDelete: (v: Conversation) => void }) {
  const saveConv = useStore(s => s.saveConv);
  const toast = useUI(s => s.toast);
  const [romaji, setRomaji] = useState(v?.romaji ?? "");
  const [jp, setJp] = useState(v?.jp ?? "");
  const [arti, setArti] = useState(v?.arti ?? "");
  const [pid, setPid] = useState(v?.pid ?? (defaultPid !== "all" ? defaultPid : PARTICLES[0].id));
  const [cat, setCat] = useState<ConvCat>(v?.cat ?? "buatan");
  const [note, setNote] = useState(v?.note ?? "");
  const [script, setScript] = useState<Script>("h");
  const jpDirty = useRef(!!v);
  useLockBody(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !useUI.getState().palette) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const convert = (r: string, s: Script) => { if (!jpDirty.current) setJp(romajiToKana(r, s)); };
  const valid = romaji.trim() && jp.trim() && arti.trim();
  const save = () => {
    if (!valid) return;
    saveConv({ id: v?.id ?? convUid(), jp: jp.trim(), romaji: romaji.trim(), arti: arti.trim(), pid, cat, note: note.trim() || undefined, custom: v ? v.custom : true });
    toast(v ? "Kalimat diupdate ✓" : "Kalimat kesimpan ✓");
    onClose();
  };
  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label="Editor kalimat percakapan" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="kanji-badge">語</span>
          <div><b>{v ? "Edit kalimat" : "Kalimat percakapan baru"}</b><p className="muted" style={{ fontSize: 12 }}>{v ? "Ubah, terus simpan." : "Tambah kalimat lu sendiri"}</p></div>
          <button className="icon-btn close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        <div className="toolbar" style={{ marginTop: 12, marginBottom: 0 }}>
          <span className="mini-label" style={{ margin: 0 }}>Romaji → kana otomatis</span>
          <div className="seg">
            <button className={script === "h" ? "on" : ""} onClick={() => { setScript("h"); convert(romaji, "h"); }}>ひらがな</button>
            <button className={script === "k" ? "on" : ""} onClick={() => { setScript("k"); convert(romaji, "k"); }}>カタカナ</button>
          </div>
          <button className="btn btn-sm" onClick={() => { jpDirty.current = false; setJp(romajiToKana(romaji, script)); }}>⚡ Isi otomatis</button>
        </div>
        <label className="f">Romaji (Hepburn) * — ketik di sini</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input className="inp" value={romaji} onChange={e => { setRomaji(e.target.value); convert(e.target.value, script); }} placeholder="mis. watashi wa rina desu" autoFocus />
          <button className="btn" onClick={() => speak(jp)} title="Dengar hasil Jepang">🔊</button>
        </div>
        <label className="f">Kalimat Jepang * (keisi otomatis, tetap bisa diedit)</label>
        <textarea className="inp jp" value={jp} onChange={e => { jpDirty.current = true; setJp(e.target.value); }} placeholder="わたしは リナです。" />
        <label className="f">Arti (Indonesia) *</label>
        <input className="inp" value={arti} onChange={e => setArti(e.target.value)} placeholder="Saya Rina." />
        <label className="f">Partikel yang jadi fokus</label>
        <select className="inp" value={pid} onChange={e => setPid(e.target.value)}>
          {PARTICLES.map(p => <option key={p.id} value={p.id}>{p.jp} {p.romaji} — {p.name}</option>)}
        </select>
        <label className="f">Situasi</label>
        <select className="inp" value={cat} onChange={e => setCat(e.target.value as ConvCat)}>
          {CONV_CATS.map(c => <option key={c.id} value={c.id}>{c.label} {c.jp}</option>)}
        </select>
        <label className="f">Catatan (opsional)</label>
        <textarea className="inp" value={note} onChange={e => setNote(e.target.value)} placeholder="mis. dipakai saat kenalan pertama kali" />
        <label className="f">Pratinjau kartu</label>
        <div className="preview-card">
          <b className="jp" style={{ fontSize: 19, lineHeight: 1.6 }}>{jp || "わたしは リナです。"}</b>
          <span>{romaji || "watashi wa rina desu."}</span>
          <p>{arti || "Saya Rina."}</p>
        </div>
        <div className="cta-row">
          <button className="btn btn-primary" disabled={!valid} onClick={save}>Simpan kalimat</button>
          <button className="btn" onClick={onClose}>Batal</button>
          {v && <button className="btn btn-danger" style={{ marginLeft: "auto" }} onClick={() => { onDelete(v); onClose(); }}>🗑 Hapus kalimat ini</button>}
        </div>
      </div>
    </div>
  );
}