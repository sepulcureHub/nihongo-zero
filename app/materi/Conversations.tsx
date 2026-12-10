"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, useUI } from "@/lib/store";
import { CONV_CATS, convUid, type Conversation, type ConvCat } from "@/lib/conversation";
import { PARTICLES, PARTICLE_MAP } from "@/lib/grammar";
import { speak, speakSeq } from "@/lib/audio";
import { Reveal, useLockBody } from "@/components/ui";
import AutoKanaInput from "@/components/AutoKana";
import { createPortal } from "react-dom";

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
  const [onlyDialog, setOnlyDialog] = useState(false);
  const [modal, setModal] = useState<{ v?: Conversation } | null>(null);
  const dragId = useRef<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  useEffect(() => { setQ(qParam); }, [qParam]);
  useEffect(() => { if (pidParam && PARTICLE_MAP[pidParam]) setPid(pidParam); }, [pidParam]);

  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    let l = conversations.filter(v =>
      (pid === "all" || v.pid === pid) && (cat === "all" || v.cat === cat) && (!onlyDialog || !!v.reply) &&
      (!ql || v.jp.includes(q.trim()) || v.romaji.toLowerCase().includes(ql) || v.arti.toLowerCase().includes(ql) ||
        (v.reply ? v.reply.jp.includes(q.trim()) || v.reply.arti.toLowerCase().includes(ql) : false)));
    if (sort === "az") l = [...l].sort((a, b) => a.romaji.localeCompare(b.romaji));
    if (sort === "cat") l = [...l].sort((a, b) => a.cat.localeCompare(b.cat));
    return l;
  }, [conversations, pid, cat, q, sort, onlyDialog]);

  const del = (v: Conversation) => {
    const wasKnown = !!convKnown[v.id];
    removeConv(v.id);
    toast("Kalimat dihapus.", () => restoreConv(v, wasKnown));
  };
  const known = conversations.filter(v => convKnown[v.id]).length;
  const dialogs = conversations.filter(v => v.reply).length;

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">語</span>
        <div><h2>Kalimat percakapan — 会話文</h2>
          <p>Semua contoh kalimat BAB 2 berkumpul di sini. Ketik romaji-nya, sistem memilih <b>ひらがな</b> untuk kata dan nama Jepang serta <b>カタカナ</b> untuk kata serapan dan nama asing. Tambahkan <b>balasan</b> supaya jadi dialog A→B yang bisa diputar berurutan. Menandai ★ sekaligus memasukkan kalimat ke jadwal tinjauan.</p></div>
      </div>

      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => setModal({})}>+ Tambah kalimat</button>
        <input className="inp" style={{ maxWidth: 210 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kalimat atau balasan…" aria-label="Cari kalimat" />
        <select className="inp" style={{ maxWidth: 165 }} value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Urutkan">
          <option value="manual">Urutan lu (drag)</option><option value="az">Romaji A–Z</option><option value="cat">Situasi</option>
        </select>
        <span className="chip gold static">{list.length} kalimat</span>
        <span className="chip green static">★ {known}/{conversations.length}</span>
        <span className="chip blue static">🎬 {dialogs} dialog</span>
      </div>

      <div className="toolbar" style={{ gap: 6 }}>
        <button className={pid === "all" ? "chip on" : "chip"} onClick={() => setPid("all")}>Semua partikel</button>
        {PARTICLES.map(p => (
          <button key={p.id} className={pid === p.id ? "chip on" : "chip"} onClick={() => setPid(p.id)}>
            <span className="jp">{p.jp}</span> {p.romaji}
          </button>
        ))}
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        <button className={cat === "all" ? "chip on" : "chip"} onClick={() => setCat("all")}>Semua situasi</button>
        {CONV_CATS.map(c => <button key={c.id} className={cat === c.id ? "chip on" : "chip"} onClick={() => setCat(c.id)}>{c.jp} {c.label}</button>)}
        <button className={onlyDialog ? "chip on" : "chip"} onClick={() => setOnlyDialog(v => !v)}>🎬 Hanya dialog</button>
      </div>

      {pid !== "all" && (
        <p className="muted" style={{ fontSize: 12, marginBottom: 14 }}>
          Filter aktif: <b className="jp" style={{ color: PARTICLE_MAP[pid].color }}>{PARTICLE_MAP[pid].jp}</b> {PARTICLE_MAP[pid].name} · <a href={`/materi?sub=${PARTICLE_MAP[pid].sub}`} style={{ color: "var(--blue)", fontWeight: 700 }}>baca teorinya →</a>
        </p>
      )}
      {list.length === 0 && <div className="empty">Belum ada kalimat yang cocok. Coba filter lain, atau tambahkan kalimat baru.</div>}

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
              <div className="dlg-line">
                <span className="dlg-sp">A</span>
                <button className="vj" onClick={() => speak(v.jp)} title="Dengar kalimat A">{v.jp}</button>
              </div>
              <p className="vr">{v.romaji}</p>
              <p className="va">{v.arti}</p>
              {v.reply && (
                <div className="dlg">
                  <div className="dlg-line">
                    <span className="dlg-sp b">B</span>
                    <button className="vj" onClick={() => speak(v.reply!.jp)} title="Dengar balasan B">{v.reply.jp}</button>
                  </div>
                  <p className="vr">{v.reply.romaji}</p>
                  <p className="va">{v.reply.arti}</p>
                </div>
              )}
              <div className="v-actions">
                {p && <span className="chip static" style={{ fontSize: 10, padding: "3px 9px", color: p.color }}><span className="jp">{p.jp}</span> {p.romaji}</span>}
                <span className="chip static" style={{ fontSize: 10, padding: "3px 9px" }}>{CONV_CATS.find(c => c.id === v.cat)?.jp}</span>
                <span className="grow" />
                {v.reply && <button className="icon-btn" onClick={() => speakSeq([v.jp, v.reply!.jp])} title="Putar dialog A→B">▶</button>}
                <button className={`icon-btn ${convKnown[v.id] ? "known-star" : ""}`} onClick={() => toggleConv(v.id)} title={convKnown[v.id] ? "Batalkan hafal" : "Tandai hafal dan jadwalkan tinjauan"} aria-pressed={!!convKnown[v.id]}>{convKnown[v.id] ? "★" : "☆"}</button>
                <button className="icon-btn" onClick={() => setModal({ v })} title="Ubah">✎</button>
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
  const [hasReply, setHasReply] = useState(!!v?.reply);
  const [rRomaji, setRRomaji] = useState(v?.reply?.romaji ?? "");
  const [rJp, setRJp] = useState(v?.reply?.jp ?? "");
  const [rArti, setRArti] = useState(v?.reply?.arti ?? "");
  useLockBody(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !useUI.getState().palette) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const replyValid = !hasReply || (rRomaji.trim() && rJp.trim() && rArti.trim());
  const valid = romaji.trim() && jp.trim() && arti.trim() && replyValid;
  const save = () => {
    if (!valid) return;
    saveConv({
      id: v?.id ?? convUid(), jp: jp.trim(), romaji: romaji.trim(), arti: arti.trim(), pid, cat,
      note: note.trim() || undefined, custom: v ? v.custom : true,
      reply: hasReply ? { jp: rJp.trim(), romaji: rRomaji.trim(), arti: rArti.trim() } : undefined
    });
    toast(v ? "Kalimat diperbarui ✓" : "Kalimat tersimpan ✓");
    onClose();
  };
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="scrim" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label="Editor kalimat percakapan" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="kanji-badge">語</span>
          <div><b>{v ? "Ubah kalimat" : "Kalimat percakapan baru"}</b><p className="muted" style={{ fontSize: 12 }}>{v ? "Perbaiki, lalu simpan." : "Tambahkan kalimat lu sendiri"}</p></div>
          <button className="icon-btn close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>

        <AutoKanaInput
          romaji={romaji} onRomaji={setRomaji} jp={jp} onJp={setJp}
          label="Romaji (Hepburn) * — kalimat A" jpLabel="Kalimat Jepang * (terisi otomatis, tetap bisa diubah)"
          placeholder="mis. watashi wa rani desu / evan wa pensil o kaimasu"
          jpPlaceholder="わたしは らにです。" startManual={!!v} autoFocus />

        <label className="f">Arti (Indonesia) *</label>
        <input className="inp" value={arti} onChange={e => setArti(e.target.value)} placeholder="Saya Rani." />
        <label className="f">Partikel yang jadi fokus</label>
        <select className="inp" value={pid} onChange={e => setPid(e.target.value)}>
          {PARTICLES.map(p => <option key={p.id} value={p.id}>{p.jp} {p.romaji} — {p.name}</option>)}
        </select>
        <label className="f">Situasi</label>
        <select className="inp" value={cat} onChange={e => setCat(e.target.value as ConvCat)}>
          {CONV_CATS.map(c => <option key={c.id} value={c.id}>{c.label} {c.jp}</option>)}
        </select>

        <div className="dlg-form">
          <label className="ctl-row" style={{ cursor: "pointer" }}>
            <span style={{ flex: 1 }}><b>Balasan B</b> — jadikan dialog A→B</span>
            <button className={hasReply ? "sw on" : "sw"} role="switch" aria-checked={hasReply} aria-label="Aktifkan balasan dialog" onClick={() => setHasReply(x => !x)} />
          </label>
          {hasReply && (
            <AutoKanaInput
              romaji={rRomaji} onRomaji={setRRomaji} jp={rJp} onJp={setRJp}
              label="Romaji balasan *" jpLabel="Kalimat balasan Jepang * (terisi otomatis)"
              placeholder="mis. hajimemashite, tanaka desu" jpPlaceholder="はじめまして、たなかです。"
              startManual={!!v?.reply} playIcon="▶" playTitle="Putar dialog A→B"
              onPlay={() => speakSeq([jp, rJp])} />
          )}
          {hasReply && (
            <>
              <label className="f">Arti balasan *</label>
              <input className="inp" value={rArti} onChange={e => setRArti(e.target.value)} placeholder="Perkenalkan, saya Tanaka." />
            </>
          )}
        </div>

        <label className="f">Catatan (opsional)</label>
        <textarea className="inp" value={note} onChange={e => setNote(e.target.value)} placeholder="mis. dipakai saat berkenalan pertama kali" />
        <label className="f">Pratinjau kartu</label>
        <div className="preview-card">
          <b className="jp" style={{ fontSize: 18, lineHeight: 1.6 }}>{jp || "わたしは らにです。"}</b>
          <span>{romaji || "watashi wa rani desu."}</span>
          <p>{arti || "Saya Rani."}</p>
          {hasReply && rJp && (
            <div className="dlg" style={{ marginTop: 10, textAlign: "left" }}>
              <b className="jp" style={{ fontSize: 16, lineHeight: 1.6 }}>{rJp}</b>
              <span>{rRomaji}</span>
              <p>{rArti}</p>
            </div>
          )}
        </div>
        <div className="cta-row">
          <button className="btn btn-primary" disabled={!valid} onClick={save}>Simpan kalimat</button>
          <button className="btn" onClick={onClose}>Batal</button>
          {v && <button className="btn btn-danger" style={{ marginLeft: "auto" }} onClick={() => { onDelete(v); onClose(); }}>🗑 Hapus kalimat ini</button>}
        </div>
      </div>
    </div>,
    document.body
  );
}