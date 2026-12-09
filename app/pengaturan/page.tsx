"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useStore, useUI, snapshot, DEFAULT_PREFS, type Data, type Prefs } from "@/lib/store";
import { levelOf, mastery, readCount, ALL_SUB_IDS, bestPct, baseKnown } from "@/lib/stats";
import { SRS_BOX_META, srsDue, srsBoxes, srsForecast } from "@/lib/srs";
import { KANJI } from "@/lib/kanji";
import { PARTICLES } from "@/lib/grammar";
import { EXTRA_PARTICLES } from "@/lib/grammarExtra";
import { speak, speakSeq, blip, stopSpeech, hasJapaneseVoice } from "@/lib/audio";
import { flushSave, loadFromCloud, syncInfo, saveDisplayName } from "@/lib/cloudSync";
import { storageKeyFor, scopeToUser } from "@/lib/userScope";
import { getSupabase } from "@/lib/supabase/client";
import { useAuth } from "@/components/AuthProvider";
import { Reveal, Ring, useLockBody } from "@/components/ui";

interface SRow { label: string; hint?: string; keys?: string; reset?: (keyof Prefs)[]; node: ReactNode }
interface SSec { id: string; kanji: string; label: string; desc: string; rows: SRow[]; extra?: ReactNode }
const DECKS = [
  { id: "review", label: "復習 Tinjauan Hari Ini" }, { id: "h", label: "ひらがな Hiragana" },
  { id: "k", label: "カタカナ Katakana" }, { id: "mix", label: "混合 Campur" },
  { id: "vocab", label: "語 Kosakata" }, { id: "conv", label: "会話 Percakapan" }, { id: "grammar", label: "助詞 Partikel" }
];
const TARGETS = [5, 10, 15, 20, 30];
const LIMITS = [0, 10, 20, 30, 50];
const THEME_KEY = "nihongo-zero-theme";
const SIDE_KEY = "nihongo-zero-sidebar";
const fmtAt = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const PREF_KEYS = Object.keys(DEFAULT_PREFS) as (keyof Prefs)[];
type ConfirmKind = "prefs" | "progress" | "cache" | "vocab" | "conv" | null;

function Sw({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return <button className={on ? "sw on" : "sw"} role="switch" aria-checked={on} aria-label={label} onClick={onClick} />;
}
export default function Pengaturan() {
  const s = useStore();
  const p = s.prefs;
  const toast = useUI(x => x.toast);
  const { user, isDemo, signOut } = useAuth();
  const [q, setQ] = useState("");
  const [nameDraft, setNameDraft] = useState(s.name);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [confirm, setConfirm] = useState<ConfirmKind>(null);
  const [syncAt, setSyncAt] = useState(0);
  const [syncBusy, setSyncBusy] = useState(false);
  const [nameBusy, setNameBusy] = useState(false);
  const backupRef = useRef<HTMLInputElement>(null);
  const prefRef = useRef<HTMLInputElement>(null);
  useLockBody(!!confirm);

  useEffect(() => {
    const read = () => setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  useEffect(() => { setNameDraft(s.name); }, [s.name]);
  useEffect(() => {
    if (!confirm) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setConfirm(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirm]);

  const pct = mastery({
    memorized: s.memorized, vocab: s.vocab, vocabKnown: s.vocabKnown,
    conversations: s.conversations, convKnown: s.convKnown,
    grammarKnown: s.grammarKnown, subRead: s.subRead,
    extraKnown: s.extraKnown, kanjiKnown: s.kanjiKnown, runs: s.runs
  });
  const lv = levelOf(pct);
  const due = srsDue(s.srs).length;
  const boxes = srsBoxes(s.srs);
  const forecast = srsForecast(s.srs, 7);
  const maxF = Math.max(1, ...forecast);
  const maxIv = Math.max(...p.srsIntervals);
  const info = syncInfo();
  const customVocab = s.vocab.filter(v => v.custom).length;
  const seedVocab = s.vocab.length - customVocab;
  const customConv = s.conversations.filter(c => c.custom).length;
  const seedConv = s.conversations.length - customConv;
  const dirty = (k: keyof Prefs) => JSON.stringify(p[k]) !== JSON.stringify(DEFAULT_PREFS[k]);
  const changed = PREF_KEYS.filter(dirty).length;
  const set = <K extends keyof Prefs>(k: K, v: Prefs[K]) => s.setPref(k, v);
  const applyTheme = (t: "light" | "dark") => {
    document.documentElement.dataset.theme = t;
    setTheme(t);
    try { localStorage.setItem(THEME_KEY, t); } catch { /* mode privat */ }
  };
  const setIv = (i: number, days: number) => {
    const iv = [...p.srsIntervals];
    iv[i] = Math.min(90, Math.max(1, Math.round(days || 1)));
    set("srsIntervals", iv);
  };
  const saveName = async () => {
    const n = nameDraft.trim();
    if (!n) { toast("Nama panggilan tidak boleh kosong."); setNameDraft(s.name); return; }
    if (n === s.name) return;
    s.setName(n);
    if (user && !isDemo) {
      setNameBusy(true);
      const ok = await saveDisplayName(n);
      setNameBusy(false);
      toast(ok
        ? `Nama "${n}" tersimpan & tersinkron ke akun ✓`
        : (syncInfo().error || `Nama "${n}" tersimpan lokal, tapi gagal sinkron ke profil server. Coba klik Simpan lagi.`));
    } else {
      toast("Nama panggilan diperbarui ✓");
    }
  };
  const doSync = async () => {
    if (isDemo || !user) { toast("Masuk dulu untuk menyinkronkan ke server."); return; }
    setSyncBusy(true);
    const ok = await flushSave();
    const err = syncInfo().error;
    setSyncBusy(false); setSyncAt(Date.now());
    toast(ok ? "Progres terkirim ke server ✓" : (err || "Gagal mengirim. Periksa koneksi, lalu coba lagi."));
  };
  const pullCloud = async () => {
    if (isDemo || !user) { toast("Masuk dulu untuk memuat dari server."); return; }
    setSyncBusy(true);
    await loadFromCloud(user.id);
    const err = syncInfo().error;
    setSyncBusy(false); setSyncAt(Date.now());
    toast(err ? err : "Progres dimuat dari server ✓");
  };
  const download = (kind: "full" | "prefs") => {
    const payload = kind === "full"
      ? { app: "nihongo-zero", kind: "backup", version: 8, exportedAt: new Date().toISOString(), ...snapshot() }
      : { app: "nihongo-zero", kind: "prefs", version: 1, exportedAt: new Date().toISOString(), prefs: p };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `nihongo-zero-${kind === "full" ? "cadangan" : "pengaturan"}-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    URL.revokeObjectURL(url);
    toast(kind === "full" ? "Cadangan penuh diunduh ✓" : "Berkas pengaturan diunduh ✓");
  };
  const restoreBackup = async (f: File) => {
    try {
      const d = JSON.parse(await f.text());
      if (!d || typeof d !== "object" || typeof d.memorized !== "object" || !Array.isArray(d.vocab)) throw new Error();
      s.restoreAll(d as Data);
      toast("Cadangan dipulihkan ✓");
    } catch { toast("Berkas cadangan tidak valid ✗"); }
  };
  const restorePrefs = async (f: File) => {
    try {
      const d = JSON.parse(await f.text());
      const raw = d?.prefs ?? d;
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error();
      s.restoreAll({ ...snapshot(), prefs: raw as Prefs });
      toast("Pengaturan diterapkan ✓");
    } catch { toast("Berkas pengaturan tidak valid ✗"); }
  };
  const copySummary = async () => {
    const lines = [
      `NIHONGO ZERO — pengaturan ${s.name}`,
      `Tema: ${theme === "dark" ? "gelap" : "terang"} · huruf: ${p.fontSize === "s" ? "kecil" : p.fontSize === "l" ? "besar" : "normal"} · kepadatan: ${p.density === "compact" ? "padat" : "longgar"}`,
      `Animasi dikurangi: ${p.reduceMotion ? "ya" : "tidak"} · sidebar terbuka: ${p.sidebarDefault ? "ya" : "tidak"}`,
      `Suara: ${s.audio ? "nyala" : "mati"} · efek: ${p.blip ? "nyala" : "mati"} · kecepatan ${p.speechRate.toFixed(2)}× · nada ${p.speechPitch.toFixed(2)}×`,
      `Target harian: ${s.dailyTarget} aksi · soal: ${p.quizCount} · timer: ${p.quizTimed ? `${p.quizSeconds}s` : "mati"} · 9 partikel: ${p.quizPalette ? "ya" : "tidak"}`,
      `Deck bawaan: ${p.deckDefault} · batas tinjauan: ${p.reviewLimit === 0 ? "semua" : p.reviewLimit}`,
      `Interval Leitner: ${p.srsIntervals.join(" / ")} hari`,
      `Romaji tabel: ${p.showRomaji ? "tampil" : "sembunyi"} · aksara awal: ${p.defaultScript === "h" ? "hiragana" : "katakana"}`,
      `Kosakata: ${s.vocab.length} (${seedVocab} bawaan, ${customVocab} buatan) · Percakapan: ${s.conversations.length} (${seedConv} bawaan, ${customConv} buatan)`
    ].join("\n");
    try { await navigator.clipboard.writeText(lines); toast("Ringkasan pengaturan disalin ✓"); }
    catch { toast("Browser menolak akses clipboard. Unduh berkas pengaturan saja."); }
  };
  const resetPassword = async () => {
    const sb = getSupabase();
    if (!sb || !user?.email) { toast("Fitur ini hanya untuk akun yang masuk lewat Supabase."); return; }
    const { error } = await sb.auth.resetPasswordForEmail(user.email, { redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset` });
    toast(error ? "Gagal mengirim tautan. Coba lagi sebentar." : "Tautan ganti password dikirim ke email lu ✓");
  };
  const runConfirm = async () => {
    if (confirm === "prefs") {
      s.resetPrefs(); applyTheme("light");
      try { localStorage.removeItem(SIDE_KEY); } catch { /* lewati */ }
      toast("Semua pengaturan kembali ke bawaan ✓");
    } else if (confirm === "progress") {
      const snap = snapshot();
      s.resetAll();
      toast("Semua progres dihapus.", () => { useStore.getState().restoreAll(snap); });
    } else if (confirm === "cache") {
      const uid = user?.id ?? null;
      try { localStorage.removeItem(storageKeyFor(uid)); } catch { /* lewati */ }
      await scopeToUser(uid);
      if (uid && !isDemo) await loadFromCloud(uid);
      toast(uid ? "Cache lokal dibersihkan, data server dimuat ulang ✓" : "Cache lokal dibersihkan ✓");
    } else if (confirm === "vocab") {
      const snap = snapshot();
      const removed = s.vocab.length;
      s.clearAllVocab();
      void flushSave();
      toast(removed > 0 ? `${removed} kata dihapus permanen. Kamus sekarang kosong.` : "Kamus sudah kosong.", () => {
        useStore.getState().restoreAll(snap);
        void flushSave();
      });
    } else if (confirm === "conv") {
      const snap = snapshot();
      const removed = s.conversations.length;
      s.clearAllConv();
      void flushSave();
      toast(removed > 0 ? `${removed} kalimat dihapus permanen. Percakapan sekarang kosong.` : "Percakapan sudah kosong.", () => {
        useStore.getState().restoreAll(snap);
        void flushSave();
      });
    }
    setConfirm(null);
  };

  const preview = (
    <div className="set-preview">
      <p className="mini-label">Pratinjau langsung — ikut semua pengaturan di atas</p>
      <div className="set-pv-card">
        <p className="mini-label">Contoh soal latihan</p>
        <b className="set-pv-jp jp">日本語が話せます。</b>
        <span className="set-pv-r">nihongo ga hanasemasu.</span>
        <span className="set-pv-a">Saya bisa bicara bahasa Jepang.</span>
        <div className="set-pv-opts">
          <span className="set-pv-opt ok">話せる</span>
          <span className="set-pv-opt">話す</span>
        </div>
        <span className="track" style={{ marginTop: 12 }}><span className="fill" style={{ width: "62%", background: "linear-gradient(90deg,var(--blue),var(--teal))" }} /></span>
      </div>
      <div className="set-pv-row">
        <div>
          <p className="mini-label">Sel tabel kana</p>
          <div className="hrow-cells" style={{ maxWidth: 260 }}>
            {[["あ", "a"], ["か", "ka"], ["さ", "sa"], ["た", "ta"], ["な", "na"]].map(([k, r]) => (
              <span key={k} className={`hcell ${p.showRomaji ? "" : "hide-r"}`} aria-hidden>
                <span className="hc-jp">{k}</span><span className="hc-r">{r}</span>
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mini-label">Jeda tinjauan</p>
          <div className="set-pv-iv">
            {p.srsIntervals.map((d, i) => (
              <span key={i} className="set-pv-iv-bar" style={{ height: `${Math.max(8, d / maxIv * 100)}%`, background: SRS_BOX_META[i].color }} title={`Tingkat ${i + 1}: ${d} hari`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
  const sections: SSec[] = [
    {
      id: "profil", kanji: "人", label: "Profil", desc: "Nama yang muncul di sapaan, sidebar, dan halaman progres.",
      rows: [
        {
          label: "Nama panggilan", hint: user && !isDemo ? "Dipakai untuk menyapa lu, dan disinkronkan ke profil akun di server." : "Dipakai untuk menyapa lu di seluruh aplikasi.", keys: "nama profil panggilan sapaan",
          node: (
            <div className="set-inline">
              <input className="inp" style={{ maxWidth: 220 }} value={nameDraft} onChange={e => setNameDraft(e.target.value)}
                onBlur={() => void saveName()} onKeyDown={e => { if (e.key === "Enter") void saveName(); if (e.key === "Escape") setNameDraft(s.name); }} aria-label="Nama panggilan" />
              <button className="btn btn-sm btn-primary" onClick={() => void saveName()} disabled={nameBusy || !nameDraft.trim() || nameDraft.trim() === s.name}>
                {nameBusy ? "Menyimpan…" : "Simpan"}
              </button>
              {nameDraft.trim() !== s.name && !nameBusy && <span className="set-dirty">belum disimpan</span>}
            </div>
          )
        },
        {
          label: "Sapaan yang akan muncul", hint: "Begini nada sapaan lu di halaman Materi dan Progres.", keys: "sapaan halo preview",
          node: <span className="set-say">Halo, <b>{s.name}</b>. Lanjut dari yang terakhir?</span>
        }
      ],
      extra: (
        <div className="set-profile">
          <span className="avatar jp">{(s.name || "零").trim().charAt(0).toUpperCase()}</span>
          <div style={{ flex: 1, minWidth: 190 }}>
            <span className="lv-badge">Lv {lv.lv}</span>
            <b className="set-profile-name">{lv.id} · <span className="jp">{lv.jp}</span></b>
            <p className="muted" style={{ fontSize: 12 }}>Masuk sebagai {user?.email ?? (isDemo ? "Tamu Demo" : "mode lokal")}</p>
            <div className="head-row" style={{ marginTop: 10 }}>
              <span className="chip gold static">Kana <b>{baseKnown(s.memorized)}/92</b></span>
              <span className="chip green static">Partikel <b>{Object.keys(s.grammarKnown).length + Object.keys(s.extraKnown).length}/16</b></span>
              <span className="chip blue static">Kanji <b>{Object.keys(s.kanjiKnown).length}/30</b></span>
            </div>
          </div>
          <Ring pct={pct} size={92} stroke={9} color="var(--gold)" />
        </div>
      )
    },
    {
      id: "tampilan", kanji: "映", label: "Tampilan", desc: "Berlaku langsung ke semua halaman, termasuk halaman masuk.",
      rows: [
        {
          label: "Tema", hint: "Terang memakai kertas washi, gelap memakai tinta sumi.", keys: "tema terang gelap light dark warna",
          node: (
            <div className="seg">
              <button className={theme === "light" ? "on" : ""} onClick={() => applyTheme("light")}>☀️ Terang</button>
              <button className={theme === "dark" ? "on" : ""} onClick={() => applyTheme("dark")}>🌙 Gelap</button>
            </div>
          )
        },
        {
          label: "Ukuran huruf", hint: "Menaikkan teks bacaan tanpa mengubah tata letak.", keys: "ukuran huruf font besar kecil teks", reset: ["fontSize"],
          node: (
            <div className="seg">
              {(["s", "m", "l"] as const).map(v => (
                <button key={v} className={p.fontSize === v ? "on" : ""} onClick={() => set("fontSize", v)}>{v === "s" ? "Kecil" : v === "m" ? "Normal" : "Besar"}</button>
              ))}
            </div>
          )
        },
        {
          label: "Kepadatan", hint: "Padat mengurangi jarak antar kartu supaya lebih banyak terlihat sekaligus.", keys: "kepadatan padat longgar compact density jarak", reset: ["density"],
          node: (
            <div className="seg">
              <button className={p.density === "cozy" ? "on" : ""} onClick={() => set("density", "cozy")}>Longgar</button>
              <button className={p.density === "compact" ? "on" : ""} onClick={() => set("density", "compact")}>Padat</button>
            </div>
          )
        },
        { label: "Kurangi animasi", hint: "Mematikan gerak latar, transisi, dan efek masuk.", keys: "animasi gerak motion transisi ringan performa", reset: ["reduceMotion"], node: <Sw on={p.reduceMotion} onClick={() => set("reduceMotion", !p.reduceMotion)} label="Kurangi animasi" /> },
        { label: "Sidebar terbuka saat masuk", hint: "Hanya berlaku di desktop.", keys: "sidebar panel kiri terbuka default", reset: ["sidebarDefault"], node: <Sw on={p.sidebarDefault} onClick={() => { set("sidebarDefault", !p.sidebarDefault); try { localStorage.setItem(SIDE_KEY, p.sidebarDefault ? "0" : "1"); } catch { /* lewati */ } }} label="Sidebar terbuka" /> }
      ],
      extra: preview
    },
    {
      id: "suara", kanji: "音", label: "Suara", desc: hasJapaneseVoice() ? "Suara Jepang terdeteksi di perangkat ini." : "Perangkat ini belum punya suara Jepang — teks tetap jalan normal.",
      rows: [
        { label: "Semua suara", hint: "Sakelar utama. Mematikan ini juga mematikan efek benar dan salah.", keys: "audio suara mute senyap master", node: <Sw on={s.audio} onClick={() => s.setAudio(!s.audio)} label="Semua suara" /> },
        { label: "Efek benar & salah", hint: "Bunyi pendek saat menjawab soal.", keys: "blip efek bunyi benar salah feedback", reset: ["blip"], node: <Sw on={p.blip} onClick={() => { set("blip", !p.blip); if (!p.blip) blip(true); }} label="Efek benar dan salah" /> },
        {
          label: "Kecepatan bicara", hint: "Makin kecil makin lambat dan jelas.", keys: "kecepatan rate lambat bicara pelafalan", reset: ["speechRate"],
          node: <div className="set-slider"><input type="range" min={0.5} max={1.3} step={0.02} value={p.speechRate} onChange={e => set("speechRate", +e.target.value)} aria-label="Kecepatan bicara" /><b>{p.speechRate.toFixed(2)}×</b></div>
        },
        {
          label: "Tinggi nada", hint: "Nada dasar pelafalan.", keys: "nada pitch tinggi suara", reset: ["speechPitch"],
          node: <div className="set-slider"><input type="range" min={0.7} max={1.4} step={0.02} value={p.speechPitch} onChange={e => set("speechPitch", +e.target.value)} aria-label="Tinggi nada" /><b>{p.speechPitch.toFixed(2)}×</b></div>
        },
        {
          label: "Coba suara sekarang", hint: "Dengar hasil pengaturan sebelum memakainya belajar.", keys: "tes coba suara dengar dialog stop",
          node: (
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button className="btn btn-sm" onClick={() => speak("こんにちは。はじめまして。")}>🔊 Sapaan</button>
              <button className="btn btn-sm" onClick={() => speakSeq(["日本語を勉強しています。", "そうですね、いっしょにがんばりましょう。"])}>▶ Dialog</button>
              <button className="btn btn-sm" onClick={() => blip(true)}>✓ Benar</button>
              <button className="btn btn-sm" onClick={() => blip(false)}>✗ Salah</button>
              <button className="btn btn-sm" onClick={stopSpeech}>■ Stop</button>
            </div>
          )
        }
      ]
    },
    {
      id: "latihan", kanji: "練", label: "Latihan", desc: "Nilai awal tiap kali halaman Latihan dibuka. Tetap bisa diubah di halaman itu.",
      rows: [
        {
          label: "Target aksi harian", hint: "Jumlah aksi belajar per hari untuk mengisi cincin target dan menjaga streak.", keys: "target harian aksi streak tujuan",
          node: <div className="toolbar" style={{ marginBottom: 0, gap: 6 }}>{TARGETS.map(t => <button key={t} className={s.dailyTarget === t ? "chip on" : "chip"} onClick={() => s.setDailyTarget(t)}>{t}</button>)}</div>
        },
        {
          label: "Jumlah soal bawaan", hint: "Berlaku saat halaman Latihan baru dibuka.", keys: "jumlah soal count latihan", reset: ["quizCount"],
          node: <div className="seg">{[10, 15, 20].map(c => <button key={c} className={p.quizCount === c ? "on" : ""} onClick={() => set("quizCount", c)}>{c}</button>)}</div>
        },
        { label: "Tekanan waktu bawaan", hint: "Kalau aktif, tiap soal punya batas detik sejak awal.", keys: "timer waktu tekanan detik", reset: ["quizTimed"], node: <Sw on={p.quizTimed} onClick={() => set("quizTimed", !p.quizTimed)} label="Tekanan waktu" /> },
        {
          label: "Detik per soal", hint: "Hanya dipakai kalau tekanan waktu aktif.", keys: "detik timer batas waktu soal", reset: ["quizSeconds"],
          node: <div className="set-slider"><input type="range" min={3} max={30} step={1} value={p.quizSeconds} onChange={e => set("quizSeconds", +e.target.value)} aria-label="Detik per soal" disabled={!p.quizTimed} /><b>{p.quizSeconds}s</b></div>
        },
        { label: "Mode 9 partikel bawaan", hint: "Menampilkan sembilan partikel sekaligus, bukan empat pilihan.", keys: "partikel sembilan palette pilihan mode", reset: ["quizPalette"], node: <Sw on={p.quizPalette} onClick={() => set("quizPalette", !p.quizPalette)} label="Mode sembilan partikel" /> },
        { label: "Putar audio otomatis", hint: "Di mode Dengar, audio langsung diputar saat soal muncul.", keys: "audio otomatis dengar autoplay", reset: ["quizAutoAudio"], node: <Sw on={p.quizAutoAudio} onClick={() => set("quizAutoAudio", !p.quizAutoAudio)} label="Putar audio otomatis" /> }
      ]
    },
    {
      id: "flashcard", kanji: "札", label: "Flashcard", desc: "Deck yang terbuka lebih dulu dan berapa banyak kartu diambil per sesi.",
      rows: [
        {
          label: "Deck bawaan", hint: "Dipakai saat Flashcard dibuka tanpa tautan khusus.", keys: "deck flashcard bawaan default kartu", reset: ["deckDefault"],
          node: <select className="inp" style={{ maxWidth: 250 }} value={p.deckDefault} onChange={e => set("deckDefault", e.target.value)} aria-label="Deck bawaan">{DECKS.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}</select>
        },
        {
          label: "Batas kartu per sesi tinjauan", hint: "Nol berarti semua kartu jatuh tempo diambil sekaligus.", keys: "batas kartu sesi tinjauan limit review", reset: ["reviewLimit"],
          node: <div className="toolbar" style={{ marginBottom: 0, gap: 6 }}>{LIMITS.map(l => <button key={l} className={p.reviewLimit === l ? "chip on" : "chip"} onClick={() => set("reviewLimit", l)}>{l === 0 ? "Semua" : l}</button>)}</div>
        }
      ],
      extra: (
        <div className="head-row" style={{ marginTop: 16 }}>
          <span className={due > 0 ? "chip gold static" : "chip green static"}>Jatuh tempo <b>{due}</b></span>
          <span className="chip blue static">Sesi berikutnya ambil <b>{p.reviewLimit === 0 ? due : Math.min(p.reviewLimit, due)}</b></span>
          <Link href="/materi?sub=1.5&deck=review" className="btn btn-sm">復習 Coba tinjauan →</Link>
        </div>
      )
    },
    {
      id: "tulisan", kanji: "字", label: "Tulisan", desc: "Bantuan baca di tabel kana dan aksara yang muncul lebih dulu.",
      rows: [
        { label: "Tampilkan romaji di tabel kana", hint: "Kalau dimatikan, tabel kana langsung masuk mode hafalan.", keys: "romaji latin bantuan baca tabel kana hafalan", reset: ["showRomaji"], node: <Sw on={p.showRomaji} onClick={() => set("showRomaji", !p.showRomaji)} label="Tampilkan romaji" /> },
        {
          label: "Aksara awal tabel kana", hint: "Berlaku kalau lu membuka Tabel Kana tanpa memilih aksara lewat tautan.", keys: "aksara hiragana katakana awal script", reset: ["defaultScript"],
          node: <div className="seg"><button className={p.defaultScript === "h" ? "on" : ""} onClick={() => set("defaultScript", "h")}>ひらがな</button><button className={p.defaultScript === "k" ? "on" : ""} onClick={() => set("defaultScript", "k")}>カタカナ</button></div>
        }
      ]
    },
    {
      id: "tinjauan", kanji: "復", label: "Jadwal tinjauan", desc: "Leitner lima tingkat. Jarak hari menentukan kapan kartu kembali muncul.",
      rows: [
        {
          label: "Jarak hari per tingkat", hint: "Berlaku untuk penilaian berikutnya. Kartu yang sudah terjadwal tidak digeser ulang.", keys: "interval leitner srs hari kotak tingkat jadwal", reset: ["srsIntervals"],
          node: (
            <div className="set-iv">
              {SRS_BOX_META.map((m, i) => (
                <div key={m.label} className="set-iv-row" style={{ borderLeftColor: m.color }}>
                  <span className="set-iv-jp jp" style={{ color: m.color }}>{m.jp}</span>
                  <span className="set-iv-t"><b>Tingkat {i + 1} · {m.label}</b><small>{boxes[i]} kartu di tingkat ini</small></span>
                  <span className="set-iv-track"><span style={{ width: `${p.srsIntervals[i] / maxIv * 100}%`, background: m.color }} /></span>
                  <div className="set-step">
                    <button className="btn btn-sm" onClick={() => setIv(i, p.srsIntervals[i] - 1)} aria-label={`Kurangi hari tingkat ${i + 1}`}>−</button>
                    <input className="inp" type="number" min={1} max={90} value={p.srsIntervals[i]} onChange={e => setIv(i, +e.target.value)} aria-label={`Hari tingkat ${i + 1}`} />
                    <button className="btn btn-sm" onClick={() => setIv(i, p.srsIntervals[i] + 1)} aria-label={`Tambah hari tingkat ${i + 1}`}>+</button>
                    <span className="set-iv-unit">hari</span>
                  </div>
                </div>
              ))}
            </div>
          )
        }
      ],
      extra: (
        <>
          <p className="mini-label" style={{ marginTop: 18 }}>Beban tujuh hari ke depan</p>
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
      )
    },
    {
      id: "konten", kanji: "辞", label: "Kamus & Percakapan", desc: "Kelola kosakata dan kalimat percakapan di akun ini.",
      rows: [
        {
          label: "Hapus semua kosakata", hint: `Menghapus permanen semua ${s.vocab.length} kata di kamus akun ini — ${seedVocab} kata bawaan sistem dan ${customVocab} kata buatan lu. Kamus jadi kosong total.`, keys: "hapus kosakata kamus kosong vocab kata",
          node: <button className="btn btn-sm btn-danger" onClick={() => setConfirm("vocab")}>🗑 Hapus semua kosakata</button>
        },
        {
          label: "Hapus semua kalimat percakapan", hint: `Menghapus permanen semua ${s.conversations.length} kalimat di akun ini — ${seedConv} kalimat bawaan sistem dan ${customConv} kalimat buatan lu.`, keys: "hapus kalimat percakapan kosong conversation dialog",
          node: <button className="btn btn-sm btn-danger" onClick={() => setConfirm("conv")}>🗑 Hapus semua kalimat</button>
        }
      ],
      extra: (
        <>
          <div className="head-row" style={{ marginTop: 16 }}>
            <span className="chip static">Kamus <b>{s.vocab.length}</b> kata · <b>{seedVocab}</b> bawaan · <b>{customVocab}</b> buatan</span>
            <span className="chip static">Percakapan <b>{s.conversations.length}</b> kalimat · <b>{seedConv}</b> bawaan · <b>{customConv}</b> buatan</span>
            {isDemo
              ? <span className="chip blue static">🎮 Demo: bawaan selalu ada, aktivitas tidak tersimpan</span>
              : user
                ? <span className="chip green static">✓ Perubahan lu otomatis tersinkron ke akun</span>
                : <span className="chip gold static">Masuk untuk menyimpan perubahan ke akun</span>}
            <Link href="/kamus" className="btn btn-sm">辞 Buka Kamus →</Link>
            <Link href="/materi?sub=2.11" className="btn btn-sm">語 Buka Percakapan →</Link>
          </div>
          <p className="muted" style={{ fontSize: 11.5, marginTop: 12 }}>
            Bawaan sistem hanya diisi otomatis untuk <b>first-run</b>, <b>akun baru</b>, dan <b>mode demo</b>. Menghapus semua di akun lu tidak memengaruhi akun lain maupun bawaan sistem.
          </p>
        </>
      )
    },
    {
      id: "data", kanji: "庫", label: "Data & sinkron", desc: "Progres disimpan di perangkat ini dan disinkronkan ke akun lu.",
      rows: [
        {
          label: "Sinkron dengan server", hint: "Kirim progres terbaru, atau ambil versi server kalau perangkat ini tertinggal.", keys: "sinkron cloud supabase server kirim ambil",
          node: (
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button className="btn btn-sm btn-primary" onClick={() => void doSync()} disabled={syncBusy || isDemo || !user}>{syncBusy ? "Menyinkron…" : "⇧ Kirim ke server"}</button>
              <button className="btn btn-sm" onClick={() => void pullCloud()} disabled={syncBusy || isDemo || !user}>⇩ Ambil dari server</button>
            </div>
          )
        },
        {
          label: "Cadangan penuh", hint: "JSON berisi seluruh progres dan pengaturan.", keys: "cadangan backup unduh pulihkan json ekspor impor",
          node: (
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button className="btn btn-sm" onClick={() => download("full")}>⇩ Unduh cadangan</button>
              <button className="btn btn-sm" onClick={() => backupRef.current?.click()}>⇧ Pulihkan cadangan</button>
              <input ref={backupRef} type="file" accept=".json,application/json" hidden onChange={e => { const f = e.target.files?.[0]; if (f) void restoreBackup(f); e.target.value = ""; }} />
            </div>
          )
        },
        {
          label: "Berkas pengaturan saja", hint: "Simpan atau terapkan pengaturan tanpa menyentuh progres belajar.", keys: "pengaturan ekspor impor berkas prefs salin ringkasan",
          node: (
            <div className="cta-row" style={{ marginTop: 0 }}>
              <button className="btn btn-sm" onClick={() => download("prefs")}>⇩ Unduh pengaturan</button>
              <button className="btn btn-sm" onClick={() => prefRef.current?.click()}>⇧ Terapkan pengaturan</button>
              <button className="btn btn-sm" onClick={() => void copySummary()}>⧉ Salin ringkasan</button>
              <input ref={prefRef} type="file" accept=".json,application/json" hidden onChange={e => { const f = e.target.files?.[0]; if (f) void restorePrefs(f); e.target.value = ""; }} />
            </div>
          )
        },
        {
          label: "Bersihkan cache lokal", hint: "Menghapus salinan di perangkat ini lalu memuat ulang dari server.", keys: "cache lokal bersihkan hapus salinan",
          node: <button className="btn btn-sm" onClick={() => setConfirm("cache")}>🧹 Bersihkan cache</button>
        }
      ],
      extra: (
        <>
          <div className="set-sync">
            <span className={isDemo ? "chip blue static" : user ? "chip green static" : "chip gold static"}>
              {isDemo ? "🎮 Demo — tidak disinkron" : user ? "☁ Tersambung ke akun" : "⚠ Belum masuk"}
            </span>
            <span className="chip static">Terakhir sinkron <b>{(syncAt || info.at) ? fmtAt.format(syncAt || info.at) : "belum pernah"}</b></span>
            {info.pending && <span className="chip gold static">menunggu kirim…</span>}
            {info.error && <span className="chip static" style={{ color: "var(--danger)", borderColor: "var(--danger)" }}>{info.error}</span>}
          </div>
          <div className="set-danger">
            <p className="mini-label" style={{ color: "var(--danger)" }}>Hapus semua progres</p>
            <p className="muted" style={{ fontSize: 12.5 }}>Kana, partikel, kanji, sub-bab dipahami, skor, streak, jadwal tinjauan, dan pencapaian kembali ke nol. Kosakata & kalimat dikembalikan ke bawaan sistem. Pengaturan dan nama panggilan tetap. Masih bisa dibatalkan lewat notifikasi sesaat setelah menghapus.</p>
            <button className="btn btn-danger btn-sm" style={{ marginTop: 12 }} onClick={() => setConfirm("progress")}>Hapus semua progres</button>
          </div>
        </>
      )
    },
    {
      id: "akun", kanji: "鍵", label: "Akun", desc: isDemo ? "Lu sedang memakai mode demo." : user ? "Akun Supabase aktif." : "Belum ada akun yang masuk.",
      rows: user && !isDemo ? [
        { label: "Email", hint: "Dipakai untuk masuk dan menerima tautan verifikasi.", keys: "email akun surel", node: <span className="set-mail">{user.email}</span> },
        { label: "Ganti password", hint: "Kami kirim tautan ganti password ke email lu. Berlaku sekali.", keys: "password sandi ganti reset tautan", node: <button className="btn btn-sm" onClick={() => void resetPassword()}>✉ Kirim tautan</button> },
        { label: "Keluar", hint: "Progres dikirim ke server dulu sebelum sesi ditutup.", keys: "keluar logout sign out sesi", node: <button className="btn btn-danger btn-sm" onClick={() => void signOut()}>⏻ Keluar</button> }
      ] : [],
      extra: isDemo ? (
        <>
          <p className="trap"><b>🎮 Mode demo:</b> semua fitur terbuka dan bawaan sistem selalu ada, tapi aktivitas lu tidak tersimpan di mana pun dan hilang begitu keluar. Buat akun supaya semuanya tersimpan.</p>
          <div className="cta-row">
            <button className="btn btn-primary btn-sm" onClick={() => void signOut("/register")}>Buat akun →</button>
            <button className="btn btn-sm" onClick={() => void signOut()}>Keluar dari demo</button>
          </div>
        </>
      ) : !user ? (
        <div className="cta-row">
          <Link href="/login" className="btn btn-primary btn-sm">Masuk →</Link>
          <Link href="/register" className="btn btn-sm">Buat akun →</Link>
        </div>
      ) : undefined
    },
    {
      id: "tentang", kanji: "零", label: "Tentang", desc: "Isi sistem yang sedang terpasang di perangkat ini.",
      rows: [],
      extra: (
        <>
          <div className="grid g3">
            <div className="card stat"><b>{ALL_SUB_IDS.length}</b><span>sub-bab materi</span></div>
            <div className="card stat"><b>{PARTICLES.length + EXTRA_PARTICLES.length}</b><span>partikel</span></div>
            <div className="card stat"><b>{KANJI.length}</b><span>kanji dasar</span></div>
            <div className="card stat"><b>{s.vocab.length}</b><span>kata di kamus</span></div>
            <div className="card stat"><b>{s.conversations.length}</b><span>kalimat percakapan</span></div>
            <div className="card stat"><b>{readCount(s.subRead, ALL_SUB_IDS)}</b><span>sub-bab dipahami</span></div>
            <div className="card stat"><b>{s.runs.length}</b><span>sesi latihan</span></div>
            <div className="card stat"><b>{bestPct(s.runs)}%</b><span>rekor kuis</span></div>
            <div className="card stat"><b>{s.flashSessions}</b><span>sesi flashcard</span></div>
          </div>
          <div className="mini-card">
            <p className="mini-label">Cara sistem ini bekerja</p>
            <p style={{ fontSize: 12.5, lineHeight: 1.85 }} className="muted">
              Materi hanya berisi bacaan dan alat bantu. Semua ujian ada di halaman Latihan. Kartu yang lu tandai hafal masuk jadwal Leitner lima tingkat, lalu muncul lagi di deck Tinjauan Hari Ini. Kosakata dan kalimat yang lu tambah atau hapus otomatis tersinkron ke akun lu. Progres disimpan per akun di perangkat ini dan di Supabase, jadi tetap ada walau lu keluar lalu masuk lagi.
            </p>
          </div>
          <div className="cta-row" style={{ marginTop: 16 }}>
            <Link href="/materi" className="btn btn-sm">材 Materi</Link>
            <Link href="/latihan" className="btn btn-sm">練 Latihan</Link>
            <Link href="/progres" className="btn btn-sm">録 Progres</Link>
            <Link href="/ke-jepang" className="btn btn-sm">道 Ke Jepang</Link>
          </div>
        </>
      )
    }
  ];
  const ql = q.trim().toLowerCase();
  const hit = (t: string) => t.toLowerCase().includes(ql);
  const filtered = sections.map(sec => {
    if (!ql) return { sec, rows: sec.rows, extra: sec.extra, secHit: true };
    const secHit = hit(`${sec.label} ${sec.desc}`);
    const rows = secHit ? sec.rows : sec.rows.filter(r => hit([r.label, r.hint, r.keys].filter(Boolean).join(" ")));
    return { sec, rows, extra: secHit ? sec.extra : undefined, secHit };
  }).filter(x => x.rows.length > 0 || (x.secHit && !!x.extra));
  const secDirty = (rows: SRow[]) => {
    const keys = new Set<keyof Prefs>();
    rows.forEach(r => r.reset?.forEach(k => keys.add(k)));
    return [...keys];
  };
  const confirmText: Record<Exclude<ConfirmKind, null>, { title: string; body: string; ok: string }> = {
    prefs: { title: "Kembalikan semua pengaturan?", body: "Tampilan, suara, cara latihan, dan jadwal tinjauan kembali ke bawaan. Progres belajar tidak tersentuh.", ok: "Ya, reset pengaturan" },
    progress: { title: "Hapus semua progres?", body: "Semua hasil belajar kembali ke nol, dan kosakata serta kalimat dikembalikan ke bawaan sistem. Masih bisa dibatalkan lewat notifikasi sesaat setelah menghapus.", ok: "Ya, hapus semua" },
    cache: { title: "Bersihkan cache lokal?", body: "Salinan progres di perangkat ini dihapus, lalu dimuat ulang dari server. Data di akun lu tetap aman.", ok: "Ya, bersihkan" },
    vocab: { title: "Hapus SEMUA kosakata?", body: `Semua ${s.vocab.length} kata di kamus akun ini akan dihapus permanen — termasuk ${seedVocab} kata bawaan sistem dan ${customVocab} kata buatan lu. Kamus jadi kosong total. Untuk akun terdaftar, ini tersinkron ke server dan tetap kosong di login berikutnya. Masih bisa dibatalkan sesaat setelah menghapus.`, ok: "Ya, hapus semua kata" },
    conv: { title: "Hapus SEMUA kalimat percakapan?", body: `Semua ${s.conversations.length} kalimat di akun ini akan dihapus permanen — termasuk ${seedConv} kalimat bawaan sistem dan ${customConv} kalimat buatan lu. Untuk akun terdaftar, ini tersinkron ke server dan tetap kosong di login berikutnya. Masih bisa dibatalkan sesaat setelah menghapus.`, ok: "Ya, hapus semua kalimat" }
  };

  return (
    <>
      <Reveal className="page-head">
        <p className="eyebrow"><span className="kanji-badge">設</span> Pengaturan · 設定</p>
        <h1>Pengaturan — atur sekali, kepakai di semua halaman</h1>
        <p className="lead">Semua yang lu ubah di sini langsung berlaku: tampilan, suara, cara latihan, jadwal tinjauan, sampai isi kamus dan percakapan. Pengaturan tersimpan per akun, jadi ikut kebawa waktu lu masuk di perangkat lain. Halaman ini cuma bisa dibuka dari menu profil di kanan atas.</p>
        <div className="head-row">
          <span className={changed ? "chip gold static" : "chip green static"}>{changed ? <>{changed} pengaturan diubah</> : <>Semua masih bawaan</>}</span>
          <span className="chip static">{due} kartu jatuh tempo</span>
          {isDemo && <span className="chip blue static">🎮 Demo — tidak tersimpan</span>}
          <button className="btn btn-sm" onClick={() => void copySummary()}>⧉ Salin ringkasan</button>
          <button className="btn btn-sm" onClick={() => setConfirm("prefs")} disabled={!changed && theme === "light"}>↺ Reset semua</button>
        </div>
      </Reveal>

      <div className="toolbar">
        <input className="inp" style={{ maxWidth: 320 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari pengaturan… mis. timer, romaji, hapus kosakata" aria-label="Cari pengaturan" />
        {q && <button className="btn btn-sm" onClick={() => setQ("")}>✕ Bersihkan pencarian</button>}
        <span className="chip static">{filtered.length} dari {sections.length} bagian</span>
        <Link href="/progres" className="chip">録 Kembali ke Progres →</Link>
      </div>

      {filtered.length === 0 && <div className="empty">Belum ada pengaturan yang cocok dengan “{q}”. Coba kata seperti <b>suara</b>, <b>timer</b>, <b>romaji</b>, atau <b>hapus kosakata</b>.</div>}

      <div className="set-grid">
        <nav className="set-nav" aria-label="Navigasi pengaturan">
          {filtered.map(({ sec, rows }) => {
            const keys = secDirty(sec.rows);
            const n = keys.filter(dirty).length;
            return (
              <a key={sec.id} href={`#set-${sec.id}`} className="set-nav-link">
                <span className="kanji-badge">{sec.kanji}</span>
                <span>{sec.label}</span>
                {n > 0 && <i className="set-nav-n">{n}</i>}
                <small className="set-nav-c">{rows.length || "—"}</small>
              </a>
            );
          })}
          <div className="set-nav-foot">
            <Ring pct={pct} size={52} stroke={6} color="var(--gold)" />
            <div><b>Lv {lv.lv}</b><small>{lv.id}</small></div>
          </div>
        </nav>

        <div className="set-panels">
          {filtered.map(({ sec, rows, extra }) => {
            const keys = secDirty(sec.rows);
            const n = keys.filter(dirty).length;
            return (
              <section key={sec.id} id={`set-${sec.id}`} className="card set-sec">
                <div className="set-head">
                  <span className="kanji-badge">{sec.kanji}</span>
                  <div><h2>{sec.label}</h2><p>{sec.desc}</p></div>
                  {keys.length > 0 && (
                    <button className="btn btn-sm" disabled={n === 0}
                      onClick={() => { s.resetPrefGroup(keys); if (sec.id === "tampilan") applyTheme("light"); toast(`${sec.label} kembali ke bawaan ✓`); }}>
                      ↺ {n > 0 ? `Reset ${n}` : "Bawaan"}
                    </button>
                  )}
                </div>
                {rows.map(r => (
                  <div key={r.label} className="set-row">
                    <div className="set-row-t">
                      <b>{r.label}{r.reset?.some(dirty) && <i className="set-dot" title="Berbeda dari bawaan" />}</b>
                      {r.hint && <small>{r.hint}</small>}
                    </div>
                    <div className="set-row-c">
                      {r.node}
                      {r.reset && r.reset.some(dirty) && (
                        <button className="icon-btn" title="Kembalikan ke bawaan" aria-label={`Reset ${r.label}`} onClick={() => s.resetPrefGroup(r.reset!)}>↺</button>
                      )}
                    </div>
                  </div>
                ))}
                {extra}
              </section>
            );
          })}
        </div>
      </div>

      {confirm && (
        <div className="scrim" onClick={() => setConfirm(null)}>
          <div className="modal card" role="alertdialog" aria-modal="true" aria-label="Konfirmasi" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <span className="kanji-badge" style={{ background: "linear-gradient(135deg,var(--red),var(--red-deep))", color: "#fff" }}>危</span>
              <b>{confirmText[confirm].title}</b>
              <button className="icon-btn close" onClick={() => setConfirm(null)} aria-label="Tutup">✕</button>
            </div>
            <p className="muted" style={{ fontSize: 13 }}>{confirmText[confirm].body}</p>
            <div className="cta-row">
              <button className="btn" onClick={() => setConfirm(null)}>Batal</button>
              <button className="btn btn-danger" onClick={() => void runConfirm()}>{confirmText[confirm].ok}</button>
            </div>
            <p className="hints"><kbd>Esc</kbd> untuk batal</p>
          </div>
        </div>
      )}
    </>
  );
}