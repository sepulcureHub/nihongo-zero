"use client";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MINNA_ARCHIVE_BASE, MINNA_BOOKS, MINNA_LESSONS, MINNA_SECTIONS, MINNA_BATCHES } from "@/lib/minna";
import { Reveal } from "@/components/ui";
import IntroClient from "./intro/IntroClient";
import BabSatuClient from "./bab-1/BabSatuClient";
import BabDuaClient from "./bab-2/BabDuaClient";
import BabTigaClient from "./bab-3/BabTigaClient";
interface MinnaUnit { id: string; kanji: string; label: string; title: string; desc: string; group: string; book: number; meta: string; ready: boolean }
const UNITS: MinnaUnit[] = [
  { id: "peta", kanji: "図", label: "Peta Buku", title: "Peta & anatomi Minna no Nihongo", desc: "Dua buku, empat seksi per pelajaran, dan rencana integrasi ke sistem NIHONGO ZERO.", group: "Fondasi", book: 0, meta: "mulai di sini", ready: true },
  { id: "intro", kanji: "序", label: "Pengenalan", title: "Fondasi sebelum Pelajaran 1", desc: "Ciri khas bahasa Jepang, kana & mora, vokal panjang, aksen, intonasi, ungkapan kelas, dan salam.", group: "Fondasi", book: 0, meta: "wajib dibaca pertama", ready: true },
  { id: "bab-1", kanji: "一", label: "Pelajaran 1", title: "わたしは マイク・ミラーです", desc: "Kalimat nominal です, partikel は・も・の・か, akhiran ～さん／～ちゃん, dan perkenalan diri.", group: "Pelajaran", book: 0, meta: "6 tata bahasa · 20 soal", ready: true },
  { id: "bab-2", kanji: "二", label: "Pelajaran 2", title: "これは 辞書です — kata tunjuk & benda", desc: "これ・それ・あれ, この・その・あの, kepemilikan の, jawaban そうです／違います, plus etiket salam tetangga baru.", group: "Pelajaran", book: 0, meta: "3 tata bahasa · 20 soal", ready: true },
  { id: "bab-3", kanji: "三", label: "Pelajaran 3", title: "ここは 食堂です — tempat & lokasi", desc: "ここ／そこ／あそこ, こちら／そちら／あちら, どこ／どちら, asal barang dengan の, plus 11 lantai toserba.", group: "Pelajaran", book: 0, meta: "4 tata bahasa · 20 soal", ready: true },
  { id: "soon-1", kanji: "…", label: "Pelajaran 4–25", title: "Menyusul bertahap", desc: "Unit berikutnya dibangun berurutan setelah Pelajaran 3 diverifikasi.", group: "Pelajaran", book: 0, meta: "menyusul", ready: false },
  { id: "soon-2", kanji: "…", label: "Pelajaran 26–50", title: "Menyusul setelah Buku I tuntas", desc: "Pasif, kausatif, keigo, dan bacaan panjang — dibuka setelah jalur Buku I selesai.", group: "Pelajaran", book: 1, meta: "menyusul", ready: false }
];
const READY = UNITS.filter(u => u.ready);
const STEPS = READY.filter(u => u.id !== "peta");
const PATH = UNITS.filter(u => u.id !== "peta");
const STEP_NO = new Map(STEPS.map((u, i) => [u.id, i + 1] as const));
const ACCENT = ["var(--red)", "var(--blue)"];
const STEP_ACCENT = ["var(--gold)", "var(--red)", "var(--blue)", "var(--green)"];
const READ_KEY = "nihongo-zero-minna-read";
export default function MinnaClient() {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get("unit");
  const unitId = query && UNITS.some(u => u.id === query && u.ready) ? query : "peta";
  const active = UNITS.find(u => u.id === unitId) ?? UNITS[0];
  const [open, setOpen] = useState<number | null>(null);
  const [read, setRead] = useState<Record<string, 1>>({});
  const [rail, setRail] = useState({ p: 0, max: 0 });
  const [docked, setDocked] = useState(false);
  const booksRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railTarget = useRef(0);
  const railRaf = useRef(0);
  const totalLessons = MINNA_LESSONS.length;
  const totalArchivePages = MINNA_BOOKS.reduce((n, b) => n + b.pages, 0);
  const done = READY.filter(u => read[u.id]).length;
  const pos = READY.findIndex(u => u.id === unitId);
  const prev = pos > 0 ? READY[pos - 1] : null;
  const next = pos >= 0 && pos < READY.length - 1 ? READY[pos + 1] : null;
  const upcoming = next ? null : PATH.find(u => !u.ready) ?? null;
  const go = useCallback((id: string) => {
    setOpen(null);
    router.replace(`/minna?unit=${id}`, { scroll: false });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }, [router]);
  const railTick = useCallback(function step() {
    const el = railRef.current;
    if (!el) { railRaf.current = 0; return; }
    const diff = railTarget.current - el.scrollLeft;
    if (Math.abs(diff) < 0.6) { el.scrollLeft = railTarget.current; railRaf.current = 0; return; }
    el.scrollLeft += diff * 0.2;
    railRaf.current = requestAnimationFrame(step);
  }, []);
  const railGo = useCallback((to: number) => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    railTarget.current = Math.max(0, Math.min(max, to));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.scrollLeft = railTarget.current; return; }
    if (!railRaf.current) railRaf.current = requestAnimationFrame(railTick);
  }, [railTick]);
  const nudge = (dir: number) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".mn-step");
    const step = card ? card.offsetWidth + 14 : el.clientWidth * 0.8;
    railGo((railRaf.current ? railTarget.current : el.scrollLeft) + dir * step);
  };
  useEffect(() => {
    try {
      const saved = localStorage.getItem(READ_KEY);
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (parsed && typeof parsed === "object") setRead(parsed as Record<string, 1>);
    } catch { /* storage tidak tersedia, progres sesi ini saja */ }
  }, []);
  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 460);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key === "ArrowLeft" && prev) { e.preventDefault(); go(prev.id); }
      if (e.key === "ArrowRight" && next) { e.preventDefault(); go(next.id); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, go]);
  useEffect(() => {
    if (open === null) return;
    const onDown = (e: MouseEvent) => { if (booksRef.current && !booksRef.current.contains(e.target as Node)) setOpen(null); };
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onEsc);
    dropRef.current?.querySelector<HTMLButtonElement>("[data-unit]")?.focus();
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onEsc); };
  }, [open]);
  useEffect(() => {
    if (unitId !== "peta") return;
    const el = railRef.current;
    if (!el) return;
    const halt = () => { if (railRaf.current) { cancelAnimationFrame(railRaf.current); railRaf.current = 0; } };
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setRail(prevRail => (prevRail.max === max && Math.abs(prevRail.p - p) < 0.004 ? prevRail : { p, max }));
      if (!railRaf.current) railTarget.current = el.scrollLeft;
    };
    const onWheel = (e: WheelEvent) => {
      const max = el.scrollWidth - el.clientWidth;
      if (max < 2 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
      const dy = e.deltaY * unit;
      if (!dy) return;
      const from = railRaf.current ? railTarget.current : el.scrollLeft;
      const to = Math.max(0, Math.min(max, from + dy));
      if (to === from) return;
      e.preventDefault();
      railGo(to);
    };
    let dragging = false, moved = false, sx = 0, sl = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if ((e.target as HTMLElement).closest("button,a")) return;
      halt();
      dragging = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 4) { moved = true; el.classList.add("dragging"); el.setPointerCapture(e.pointerId); }
      if (!moved) return;
      el.scrollLeft = sl - dx;
      railTarget.current = el.scrollLeft;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", sync);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    sync();
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", sync);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      ro.disconnect();
      halt();
    };
  }, [unitId, railGo]);
  const toggleRead = (id: string) => setRead(prevRead => {
    const nextRead = { ...prevRead };
    if (nextRead[id]) delete nextRead[id]; else nextRead[id] = 1;
    try { localStorage.setItem(READ_KEY, JSON.stringify(nextRead)); } catch { /* abaikan */ }
    return nextRead;
  });
  const onDropKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const items = Array.from(dropRef.current?.querySelectorAll<HTMLButtonElement>("[data-unit]") ?? []);
    if (!items.length) return;
    e.preventDefault();
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const step = e.key === "ArrowDown" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[step]?.focus();
  };
  return (
    <>
      <div className="mn-bar">
        <div className="mn-books" ref={booksRef}>
          {MINNA_BOOKS.map((b, i) => {
            const list = UNITS.filter(u => u.book === i);
            const ready = list.filter(u => u.ready).length;
            const isOpen = open === i;
            const groups = Array.from(new Set(list.map(u => u.group)));
            return (
              <div key={b.id} className="mn-book">
                <button className={`mn-book-btn ${isOpen ? "on" : ""}`} style={{ borderLeftColor: ACCENT[i] }} onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-haspopup="true">
                  <span className="kanji-badge">{i === 0 ? "一" : "二"}</span>
                  <span className="mn-book-t">
                    <b>Buku {b.num} · {b.jp}</b>
                    <small className="muted">Pelajaran {b.lessonRange[0]}–{b.lessonRange[1]} · {b.pages} halaman arsip</small>
                  </span>
                  <span className={`chip static ${ready ? "green" : ""}`}>{ready ? `${ready} unit` : "menyusul"}</span>
                  <span className={`mn-chev ${isOpen ? "up" : ""}`} aria-hidden>▾</span>
                </button>
                {isOpen && (
                  <div className="mn-drop" ref={dropRef} onKeyDown={onDropKey} role="menu">
                    {groups.map(g => (
                      <div key={g}>
                        <p className="mn-drop-group muted">{g}</p>
                        {list.filter(u => u.group === g).map((u, j) => u.ready ? (
                          <button key={u.id} data-unit role="menuitem" className={`mn-unit ${u.id === unitId ? "on" : ""}`} style={{ animationDelay: `${j * 45}ms` }} onClick={() => go(u.id)}>
                            <span className="kanji-badge">{u.kanji}</span>
                            <span className="mn-unit-t"><b>{u.label} · {u.title}</b><small className="muted">{u.desc}</small></span>
                            <span className={read[u.id] ? "chip green static" : "chip static"}>{read[u.id] ? "✓ dipahami" : u.meta}</span>
                            <span className="mn-unit-go" aria-hidden>→</span>
                          </button>
                        ) : (
                          <div key={u.id} className="mn-unit locked" style={{ animationDelay: `${j * 45}ms` }}>
                            <span className="kanji-badge">{u.kanji}</span>
                            <span className="mn-unit-t"><b>{u.label} · {u.title}</b><small className="muted">{u.desc}</small></span>
                            <span className="chip static">{u.meta}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mn-strip">
          <span className="kanji-badge">{active.kanji}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <b style={{ fontSize: 14 }}>{active.label} · {active.title}</b>
            <p className="muted" style={{ fontSize: 12, marginTop: 2 }}>Buku {active.book === 0 ? "I" : "II"} · {active.group}</p>
          </div>
          <span className="chip gold static">{done}/{READY.length} dipahami</span>
          <span className="mn-meter" aria-hidden><i style={{ width: `${Math.round(done / READY.length * 100)}%` }} /></span>
        </div>
        <div className="mn-pager">
          <span className="mn-pager-side">
            <button className="btn btn-ghost" disabled={!prev} onClick={() => prev && go(prev.id)}>← Kembali</button>
            <button className="btn btn-ghost" disabled={unitId === "peta"} onClick={() => go("peta")}>図 Peta</button>
          </span>
          <span className="mn-pager-mid">
            <span className="mn-pager-now">{active.label}</span>
            <span className="mn-dots" aria-hidden>{READY.map(u => <i key={u.id} className={u.id === unitId ? "on" : read[u.id] ? "done" : ""} />)}</span>
            <span className="muted" style={{ fontSize: 11.5 }}>Unit {pos + 1} dari {READY.length}</span>
          </span>
          {next ? (
            <button className="btn btn-primary" onClick={() => go(next.id)}>Materi selanjutnya: {next.label} →</button>
          ) : (
            <button className="btn" onClick={() => go("peta")}>図 Kembali ke Peta Buku</button>
          )}
        </div>
      </div>
      {unitId === "peta" && (
        <>
          <Reveal className="page-head mn-head">
            <span className="mn-hero-kanji" aria-hidden>皆</span>
            <div className="mn-head-t">
              <p className="eyebrow"><span className="kanji-badge">皆</span> Minna no Nihongo · みんなの日本語</p>
              <h1>Minna no Nihongo — buku teks legendaris, kini menetap di app lu</h1>
              <p className="lead">{totalLessons} pelajaran terstruktur dari dua buku terbitan 3A Corporation, versi Terjemahan &amp; Keterangan Tata Bahasa berbahasa Indonesia. Pilih unit lewat tombol buku di atas — polanya sama persis dengan dropdown Bab di halaman Materi.</p>
              <div className="head-row">
                <span className="chip gold static">2 buku · {totalLessons} pelajaran</span>
                <span className="chip static">{totalArchivePages} halaman arsip</span>
                <span className="chip green static">Bahasa Indonesia</span>
                <span className="chip blue static">Terjemahan &amp; Tata Bahasa</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="card prose">
              <p>Minna no Nihongo adalah buku teks bahasa Jepang yang paling banyak dipakai di kelas dan lembaga pelatihan di seluruh dunia, termasuk Indonesia. Yang lu lihat di sini adalah volume pendampingnya: <b>Terjemahan dan Keterangan Tata Bahasa</b>. Isinya bukan dialog penuh dalam bahasa Jepang, melainkan <b>kosa kata dengan terjemahan, penjelasan pola kalimat yang runtut, dan catatan pemakaian</b> — persis bahan yang lu butuh untuk paham, bukan sekadar meniru.</p>
              <p>Materinya diambil dari arsip terbuka <b>renren-archive</b> (skema JSON per halaman), jadi tiap pelajaran dibaca langsung dari sumbernya saat lu membukanya. Kosakata, dialog, dan pola yang lu temukan di sini nantinya bisa diimpor ke Kamus, Kalimat Percakapan, dan Latihan — masuk ke jadwal tinjauan yang sama dengan materi Fase 1 dan 2 lu.</p>
              <div className="cta-row">
                <a href={MINNA_ARCHIVE_BASE} target="_blank" rel="noopener noreferrer" className="btn">🌐 Buka arsip sumber</a>
                <a href="https://github.com/nemuirenren/renren-archive" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub renren-archive</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">道</span>
              <div><h2>Mulai dari Pengenalan, lanjut per pelajaran</h2><p>Urutannya fixed: fondasi baca dan bunyi dulu, baru kalimat nominal, baru kata tunjuk. Relnya digeser ke samping — makin banyak pelajaran, makin panjang jalurnya.</p></div>
            </div>
          </Reveal>
          <Reveal delay={110}>
            <div className="mn-rail" ref={railRef} tabIndex={0} role="region" aria-label="Jalur belajar Minna no Nihongo">
              {PATH.map(u => {
                const no = STEP_NO.get(u.id);
                const accent = no ? STEP_ACCENT[no - 1] : "var(--mark)";
                return (
                  <div key={u.id} className="card mn-step" style={{ borderLeftColor: accent }}>
                    <span className="mn-step-k" aria-hidden>{u.kanji}</span>
                    <div className="mn-step-b">
                      <p className="mini-label" style={no ? { color: accent } : undefined}>{no ? `LANGKAH 0${no}` : "MENYUSUL"}</p>
                      <h3 style={{ fontSize: 17, marginTop: 6 }}><span className="kanji-badge" style={{ marginRight: 8 }}>{u.kanji}</span>{u.label}</h3>
                      <p className="jp muted" style={{ fontSize: 13, marginTop: 6 }}>{u.title}</p>
                      <p className="muted" style={{ fontSize: 12.5, marginTop: 8, flex: 1 }}>{u.desc}</p>
                      <div className="toolbar" style={{ marginTop: 12, marginBottom: 0, gap: 6 }}>
                        <span className={u.ready && read[u.id] ? "chip green static" : "chip static"}>{u.ready && read[u.id] ? "✓ dipahami" : u.meta}</span>
                      </div>
                      {u.ready ? (
                        <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => go(u.id)}>{u.id === "intro" ? "Mulai Pengenalan →" : `Buka ${u.label} →`}</button>
                      ) : (
                        <span className="chip static" style={{ marginTop: 14, alignSelf: "flex-start" }}>Belum dibuka</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={130}>
            <div className="mn-rail-foot">
              <span className="chip static">{PATH.length} unit di jalur</span>
              <span className="muted" style={{ fontSize: 11.5 }}>Scroll mouse ke bawah = rel geser ke kanan · bisa juga ditarik atau pakai tombol</span>
              <span className="mn-rail-track" aria-hidden><i style={{ width: `${Math.round(rail.p * 100)}%` }} /></span>
              <span className="mn-rail-btns">
                <button className="btn btn-ghost" disabled={rail.p <= 0.002} onClick={() => nudge(-1)} aria-label="Geser rel ke kiri">←</button>
                <button className="btn btn-ghost" disabled={rail.max < 2 || rail.p >= 0.998} onClick={() => nudge(1)} aria-label="Geser rel ke kanan">→</button>
              </span>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">構</span>
              <div><h2>Anatomi satu pelajaran</h2><p>Setiap pelajaran dari nomor 1 sampai 50 dibangun dari empat seksi yang sama, jadi ritmenya konsisten dari awal sampai akhir.</p></div>
            </div>
          </Reveal>
          <div className="grid g4">
            {MINNA_SECTIONS.map((s, i) => (
              <Reveal key={s.no} delay={i * 60}>
                <div className="card" style={{ height: "100%" }}>
                  <p className="mini-label">{s.no} · {s.jp}</p>
                  <h3 style={{ fontSize: 15 }}>{s.label}</h3>
                  <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={90}>
            <div className="sec-head" style={{ marginTop: 26 }}>
              <span className="kanji-badge">計</span>
              <div><h2>Rencana integrasi ke app</h2><p>Minna tidak berdiri sendiri — tiap potongannya akan masuk ke sistem yang sudah lu punya, selangkah demi selangkah.</p></div>
            </div>
          </Reveal>
          <div className="grid" style={{ gap: 12 }}>
            {MINNA_BATCHES.map((b, i) => (
              <Reveal key={b.id} delay={i * 50}>
                <div className="card mn-batch-row">
                  <span className="mn-batch-id">{b.id.slice(1)}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 14 }}>{b.id} · {b.label}</b>
                    <p className="muted" style={{ fontSize: 12, marginTop: 2 }}>{b.desc}</p>
                  </div>
                  <span className={`chip static mn-batch-status ${b.status === "aktif" ? "green" : ""}`}>{b.status === "aktif" ? "● sedang dibangun" : "menyusul"}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p className="trap" style={{ marginTop: 18 }}>
              <b>⚠ Sumber &amp; hak cipta:</b> Minna no Nihongo adalah hak cipta 3A Corporation. Teks diambil dari arsip renren-archive (perlu koneksi internet saat membuka pelajaran) dan ditampilkan untuk belajar pribadi, bukan untuk dikomersialkan. Suara yang lu dengar dihasilkan Web Speech API bawaan browser, bukan audio asli bukunya.
            </p>
          </Reveal>
        </>
      )}
      {unitId === "intro" && <IntroClient />}
      {unitId === "bab-1" && <BabSatuClient />}
      {unitId === "bab-2" && <BabDuaClient />}
      {unitId === "bab-3" && <BabTigaClient />}
      <div className="mn-readbar">
        <button className={`btn ${read[unitId] ? "btn-primary" : ""}`} onClick={() => toggleRead(unitId)}>{read[unitId] ? "✓ Sudah dipahami" : "Tandai dipahami"}</button>
        <span className="muted" style={{ fontSize: 12.5, flex: 1, minWidth: 160 }}>{read[unitId] ? "Unit ini sudah masuk hitungan progres Minna lu." : "Tandai kalau lu sudah selesai membaca unit ini."}</span>
        <span className="chip static">Alt + ← / → buat pindah unit</span>
      </div>
      <div className="mn-ends">
        {prev ? (
          <button className="card mn-end" onClick={() => go(prev.id)}>
            <span className="mini-label">← KEMBALI</span>
            <span className="mn-end-row"><span className="kanji-badge">{prev.kanji}</span><b>{prev.label}</b></span>
            <span className="muted">{prev.title}</span>
          </button>
        ) : (
          <div className="card mn-end void">
            <span className="mini-label">AWAL JALUR</span>
            <span className="mn-end-row"><span className="kanji-badge">図</span><b>Peta Buku</b></span>
            <span className="muted">Lu ada di unit pertama. Lanjut ke Pengenalan buat mulai belajarnya.</span>
          </div>
        )}
        {next ? (
          <button className="card mn-end next" onClick={() => go(next.id)}>
            <span className="mini-label">MATERI SELANJUTNYA →</span>
            <span className="mn-end-row"><b>{next.label}</b><span className="kanji-badge">{next.kanji}</span></span>
            <span className="muted">{next.title}</span>
          </button>
        ) : upcoming ? (
          <div className="card mn-end next locked">
            <span className="mini-label">MATERI SELANJUTNYA</span>
            <span className="mn-end-row"><b>{upcoming.label}</b><span className="kanji-badge">{upcoming.kanji}</span></span>
            <span className="muted">Unit ini belum dibuka. Balik ke Peta Buku buat lihat jalur lengkap dan unit yang sudah siap.</span>
            <button className="btn btn-ghost" style={{ marginTop: 6 }} onClick={() => go("peta")}>図 Kembali ke Peta Buku</button>
          </div>
        ) : null}
      </div>
      {docked && (
        <div className="mn-dock">
          <button className="btn btn-ghost" disabled={!prev} onClick={() => prev && go(prev.id)} aria-label="Kembali ke unit sebelumnya">←</button>
          <b>{active.label}</b>
          {next ? (
            <button className="btn btn-primary" onClick={() => go(next.id)} aria-label="Ke materi selanjutnya">→</button>
          ) : (
            <button className="btn btn-ghost" onClick={() => go("peta")} aria-label="Kembali ke Peta Buku">図</button>
          )}
        </div>
      )}
    </>
  );
}