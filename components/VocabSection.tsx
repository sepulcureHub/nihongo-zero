"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useStore, useUI } from "@/lib/store";
import { CATS, uid, type Vocab, type VocabCat } from "@/lib/vocab";
import { speak } from "@/lib/audio";
import { Reveal, useLockBody } from "@/components/ui";
import AutoKanaInput from "@/components/AutoKana";
import { flushSave, syncInfo } from "@/lib/cloudSync";
import { analyzeRomaji, composeKana } from "@/lib/autoKana";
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
    void flushSave();
    toast(`"${v.jp}" dihapus.`, () => { restoreVocab(v, wasKnown); void flushSave(); });
  };
  const knownCount = vocab.filter(v => known[v.id]).length;
  const info = syncInfo();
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
        <span className={info.uid ? "chip green static" : "chip static"}>{info.uid ? "☁ Tersimpan ke akun" : "Sesi ini saja — masuk untuk permanen"}</span>
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        <button className={cat === "all" ? "chip on" : "chip"} onClick={() => setCat("all")}>Semua</button>
        {CATS.map(c => <button key={c.id} className={cat === c.id ? "chip on" : "chip"} onClick={() => setCat(c.id)}>{c.jp} {c.label}</button>)}
      </div>
      {list.length === 0 && <div className="empty">{vocab.length === 0 ? <>Kamus lu masih kosong. Klik <b>+ Tambah kata</b> untuk mulai — ketik romaji-nya, huruf Jepang keisi sendiri.</> : <>Belum ada kata yang cocok. Coba filter lain, atau tambahkan kata baru.</>}</div>}
      <div className="vgrid">
        {list.map(v => (
          <div key={v.id} className={`card vcard ${overId === v.id ? "drag-over" : ""}`}
            draggable={sort === "manual"}
            onDragStart={() => { dragId.current = v.id; }}
            onDragOver={e => { e.preventDefault(); if (dragId.current !== v.id) setOverId(v.id); }}
            onDragLeave={() => setOverId(o => (o === v.id ? null : o))}
            onDrop={e => { e.preventDefault(); if (dragId.current) { reorderVocab(dragId.current, v.id); void flushSave(); } dragId.current = null; setOverId(null); }}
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
  const idRef = useRef(v?.id ?? uid());
  const [romaji, setRomaji] = useState(v?.romaji ?? "");
  const [jp, setJp] = useState(v?.jp ?? "");
  const [arti, setArti] = useState(v?.arti ?? "");
  const [cat, setCat] = useState<VocabCat>(v?.cat ?? "buatan");
  const [note, setNote] = useState(v?.note ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useLockBody(true);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !useUI.getState().palette && !busy) onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, busy]);
  const jpAuto = useMemo(() => composeKana(analyzeRomaji(romaji), {}), [romaji]);
  const jpFinal = (jp.trim() || jpAuto).trim();
  const valid = !!(romaji.trim() && jpFinal && arti.trim());
  const missing = [!romaji.trim() ? "romaji" : "", !jpFinal ? "huruf Jepang" : "", !arti.trim() ? "arti" : ""].filter(Boolean).join(" · ");
  const save = async () => {
    if (!valid || busy) return;
    setBusy(true); setErr("");
    saveVocab({ id: idRef.current, jp: jpFinal, romaji: romaji.trim(), arti: arti.trim(), cat, note: note.trim() || undefined, custom: v ? v.custom : true });
    const ok = await flushSave();
    setBusy(false);
    const info = syncInfo();
    if (!info.uid) { toast(`"${jpFinal}" tersimpan di sesi ini. Masuk supaya tersimpan permanen.`); onClose(); return; }
    if (ok) { toast(`✓ "${jpFinal}" tersimpan ke akun lu.`); onClose(); return; }
    setErr(info.error || "Gagal menyimpan ke server. Periksa koneksi, lalu coba lagi.");
  };
  return (
    <div className="scrim" onClick={() => { if (!busy) onClose(); }}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label="Editor kosakata" onClick={e => e.stopPropagation()} style={{ display: "flex", flexDirection: "column", overflow: "hidden", padding: 0 }}>
        <div style={{ overflowY: "auto", padding: 24, flex: 1 }}>
          <div className="modal-head">
            <span className="kanji-badge">語</span>
            <div><b>{v ? "Ubah kata" : "Kosakata baru"}</b><p className="muted" style={{ fontSize: 12 }}>{v ? "Perbaiki, lalu simpan." : "Tambahkan kata lu sendiri"}</p></div>
            <button className="icon-btn close" onClick={onClose} aria-label="Tutup" disabled={busy}>✕</button>
          </div>
          <p className="muted" style={{ fontSize: 13 }}>
            Ketik romaji-nya. Sistem memilih <b>ひらがな</b> untuk kata dan nama Jepang, serta <b>カタカナ</b> untuk kata serapan dan nama asing. Kolom Jepang boleh dibiarkan kosong — nanti diisi otomatis saat menyimpan.
          </p>
          <p className="muted" style={{ fontSize: 11, marginTop: 8 }}>
            Contoh: <b className="jp">mizu</b> → みず · <b className="jp">rani</b> → らに · <b className="jp">pensil</b> → ペンシル · <b className="jp">koohii</b> → コーヒー · <b className="jp">evan</b> → エヴァン
          </p>
          <AutoKanaInput
            romaji={romaji} onRomaji={setRomaji} jp={jp} onJp={setJp}
            label="Romaji (Hepburn) *" jpLabel="Kata atau frasa Jepang (kosong = isi otomatis)"
            placeholder="mis. mizu / rani / pensil / koohii / evan"
            jpPlaceholder={jpAuto || "みず"} startManual={!!v} autoFocus />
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
            <b>{jpFinal || "みず"}</b><span>{romaji || "mizu"}</span><p>{arti || "air"}</p>
          </div>
          {err && <p className="trap" style={{ marginTop: 14 }}><b>⚠ Belum masuk server:</b> {err} Kata sudah ada di sesi ini — klik simpan lagi buat mencoba ulang, nggak akan jadi dobel.</p>}
        </div>
        <div className="cta-row" style={{ marginTop: 0, padding: "14px 24px", borderTop: "1px solid var(--line)", background: "var(--surface2)", flexShrink: 0 }}>
          <button className="btn btn-primary" disabled={!valid || busy} onClick={() => void save()}>{busy ? "Menyimpan…" : err ? "Coba simpan lagi" : "Simpan kata"}</button>
          <button className="btn" onClick={onClose} disabled={busy}>Batal</button>
          {!valid && !busy && <span className="muted" style={{ fontSize: 11.5 }}>Kurang: {missing}</span>}
          {v && <button className="btn btn-danger" style={{ marginLeft: "auto" }} disabled={busy} onClick={() => { onDelete(v); onClose(); }}>🗑 Hapus kata ini</button>}
        </div>
      </div>
    </div>
  );
}