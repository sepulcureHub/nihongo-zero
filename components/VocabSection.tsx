"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, useUI } from "@/lib/store";
import { CATS, uid, type Vocab, type VocabCat } from "@/lib/vocab";
import { speak } from "@/lib/audio";
import { Reveal, useLockBody } from "@/components/ui";
import AutoKanaInput from "@/components/AutoKana";

type Sort = "manual" | "az" | "cat";
export default function VocabSection({ q: qParam }: { q: string }) {
  const vocab = useStore(s => s.vocab);
  const known = useStore(s => s.vocabKnown);
  const toggleVocab = useStore(s => s.toggleVocab);
  const removeVocab = useStore(s => s.removeVocab);
  const restoreVocab = useStore(s => s.restoreVocab);
  const reorderVocab = useStore(s => s.reorderVocab);
  const toast = useUI(s => s.toast);
  const [cat, setCat] = useState<"all" | VocabCat>("all");
  const [q, setQ] = useState(qParam);
  const [sort, setSort] = useState<Sort>("manual");
  const [modal, setModal] = useState<{ v?: Vocab } | null>(null);
  const dragId = useRef<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  useEffect(() => { setQ(qParam); }, [qParam]);

  const list = useMemo(() => {
    const ql = q.trim().toLowerCase();
    let l = vocab.filter(v => (cat === "all" || v.cat === cat) && (!ql || v.jp.includes(q.trim()) || v.romaji.toLowerCase().includes(ql) || v.arti.toLowerCase().includes(ql)));
    if (sort === "az") l = [...l].sort((a, b) => a.romaji.localeCompare(b.romaji));
    if (sort === "cat") l = [...l].sort((a, b) => a.cat.localeCompare(b.cat));
    return l;
  }, [vocab, cat, q, sort]);

  const del = (v: Vocab) => {
    const wasKnown = !!known[v.id];
    removeVocab(v.id);
    toast(`"${v.jp}" dihapus.`, () => restoreVocab(v, wasKnown));
  };
  const knownCount = vocab.filter(v => known[v.id]).length;

  return (
    <Reveal>
      <div className="toolbar">
        <button className="btn btn-primary" onClick={() => setModal({})}>+ Tambah kata</button>
        <input className="inp" style={{ maxWidth: 220 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kata atau arti…" aria-label="Cari kosakata" />
        <select className="inp" style={{ maxWidth: 160 }} value={sort} onChange={e => setSort(e.target.value as Sort)} aria-label="Urutkan">
          <option value="manual">Urutan lu (drag)</option><option value="az">Romaji A–Z</option><option value="cat">Kategori</option>
        </select>
        <span className="chip gold static">{list.length} kata</span>
        <span className="chip green static">★ {knownCount}/{vocab.length}</span>
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        <button className={cat === "all" ? "chip on" : "chip"} onClick={() => setCat("all")}>Semua</button>
        {CATS.map(c => <button key={c.id} className={cat === c.id ? "chip on" : "chip"} onClick={() => setCat(c.id)}>{c.jp} {c.label}</button>)}
      </div>
      {list.length === 0 && <div className="empty">Belum ada kata yang cocok. Coba filter lain, atau tambahkan kata baru.</div>}
      <div className="vgrid">
        {list.map(v => (
          <div key={v.id} className={`card vcard ${overId === v.id ? "drag-over" : ""}`}
            draggable={sort === "manual"}
            onDragStart={() => { dragId.current = v.id; }}
            onDragOver={e => { e.preventDefault(); if (dragId.current !== v.id) setOverId(v.id); }}
            onDragLeave={() => setOverId(o => (o === v.id ? null : o))}
            onDrop={e => { e.preventDefault(); if (dragId.current) reorderVocab(dragId.current, v.id); dragId.current = null; setOverId(null); }}
            onDragEnd={() => { dragId.current = null; setOverId(null); }}>
            {sort === "manual" && <span className="grip" aria-hidden>⠿</span>}
            <button className="vj" onClick={() => speak(v.jp)} title="Dengar">{v.jp}</button>
            <p className="vr">{v.romaji}</p>
            <p className="va">{v.arti}</p>
            <div className="v-actions">
              <span className="chip static" style={{ fontSize: 10, padding: "3px 9px" }}>{CATS.find(c => c.id === v.cat)?.jp}</span>
              <span className="grow" />
              <button className={`icon-btn ${known[v.id] ? "known-star" : ""}`} onClick={() => toggleVocab(v.id)} title={known[v.id] ? "Batalkan hafal" : "Tandai hafal dan jadwalkan tinjauan"} aria-pressed={!!known[v.id]}>{known[v.id] ? "★" : "☆"}</button>
              <button className="icon-btn" onClick={() => setModal({ v })} title="Ubah">✎</button>
              <button className="icon-btn" onClick={() => del(v)} title="Hapus">🗑</button>
            </div>
            {v.note && <p className="vn">{v.note}</p>}
          </div>
        ))}
      </div>
      {modal && <VocabModal v={modal.v} onClose={() => setModal(null)} onDelete={del} />}
    </Reveal>
  );
}

function VocabModal({ v, onClose, onDelete }: { v?: Vocab; onClose: () => void; onDelete: (v: Vocab) => void }) {
  const saveVocab = useStore(s => s.saveVocab);
  const toast = useUI(s => s.toast);
  const [romaji, setRomaji] = useState(v?.romaji ?? "");
  const [jp, setJp] = useState(v?.jp ?? "");
  const [arti, setArti] = useState(v?.arti ?? "");
  const [cat, setCat] = useState<VocabCat>(v?.cat ?? "buatan");
  const [note, setNote] = useState(v?.note ?? "");
  useLockBody(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !useUI.getState().palette) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const valid = romaji.trim() && jp.trim() && arti.trim();
  const save = () => {
    if (!valid) return;
    saveVocab({ id: v?.id ?? uid(), jp: jp.trim(), romaji: romaji.trim(), arti: arti.trim(), cat, note: note.trim() || undefined, custom: v ? v.custom : true });
    toast(v ? "Kata diperbarui ✓" : `"${jp.trim()}" tersimpan ✓`);
    onClose();
  };
  return (
    <div className="scrim" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label="Editor kosakata" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <span className="kanji-badge">語</span>
          <div><b>{v ? "Ubah kata" : "Kosakata baru"}</b><p className="muted" style={{ fontSize: 12 }}>{v ? "Perbaiki, lalu simpan." : "Tambahkan kata lu sendiri"}</p></div>
          <button className="icon-btn close" onClick={onClose} aria-label="Tutup">✕</button>
        </div>
        <p className="muted" style={{ fontSize: 13 }}>
          Ketik romaji-nya. Sistem memilih <b>ひらがな</b> untuk kata dan nama Jepang, serta <b>カタカナ</b> untuk kata serapan dan nama asing. Tidak perlu memilih aksara lagi.
        </p>
        <p className="muted" style={{ fontSize: 11, marginTop: 8 }}>
          Contoh: <b className="jp">mizu</b> → みず · <b className="jp">rani</b> → らに · <b className="jp">pensil</b> → ペンシル · <b className="jp">koohii</b> → コーヒー · <b className="jp">evan</b> → エヴァン
        </p>

        <AutoKanaInput
          romaji={romaji} onRomaji={setRomaji} jp={jp} onJp={setJp}
          label="Romaji (Hepburn) *" jpLabel="Kata atau frasa Jepang * (terisi otomatis, tetap bisa diubah)"
          placeholder="mis. mizu / rani / pensil / koohii / evan"
          jpPlaceholder="みず" startManual={!!v} autoFocus />

        <label className="f">Arti (Indonesia) *</label>
        <input className="inp" value={arti} onChange={e => setArti(e.target.value)} placeholder="air" />
        <label className="f">Kategori</label>
        <select className="inp" value={cat} onChange={e => setCat(e.target.value as VocabCat)}>
          {CATS.map(c => <option key={c.id} value={c.id}>{c.label} {c.jp}</option>)}
        </select>
        <label className="f">Catatan (opsional)</label>
        <textarea className="inp" value={note} onChange={e => setNote(e.target.value)} placeholder="mis. versi sopannya memakai ございます" />
        <label className="f">Pratinjau kartu</label>
        <div className="preview-card">
          <b>{jp || "みず"}</b><span>{romaji || "mizu"}</span><p>{arti || "air"}</p>
        </div>
        <div className="cta-row">
          <button className="btn btn-primary" disabled={!valid} onClick={save}>Simpan kata</button>
          <button className="btn" onClick={onClose}>Batal</button>
          {v && <button className="btn btn-danger" style={{ marginLeft: "auto" }} onClick={() => { onDelete(v); onClose(); }}>🗑 Hapus kata ini</button>}
        </div>
      </div>
    </div>
  );
}