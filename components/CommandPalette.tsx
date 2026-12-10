"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore, useUI } from "@/lib/store";
import { ALL_KANA, GROUPS, type Kana } from "@/lib/kana";
import { PARTICLES } from "@/lib/grammar";
import { EXTRA_PARTICLES } from "@/lib/grammarExtra";
import { KANJI } from "@/lib/kanji";
import { REG_LEVELS, KEIGO_ROWS } from "@/lib/register";
import { END_GROUPS } from "@/lib/endParticles";
import { PATTERNS, PAT_META } from "@/lib/verbPatterns";
import { ADJECTIVES } from "@/lib/adjectives";
import { DEMO_ROWS } from "@/lib/demonstratives";
import { POT_VERBS } from "@/lib/potential";
import { COND_WORDS, COND_META } from "@/lib/conditional";
import { J_VERBS } from "@/lib/juju";
import { COMP_PATTERNS } from "@/lib/comparison";
import { CONN_PATTERNS } from "@/lib/connectors";
import { NOM_PATTERNS } from "@/lib/nominalization";
import type { Vocab } from "@/lib/vocab";
import type { Conversation } from "@/lib/conversation";
import { useLockBody } from "./ui";

type Item = { key: string; icon: string; label: string; sub: string; run: () => void };
const BASE_PAGES = [
  { label: "Mulai di Sini", jp: "零 · はじめまして", href: "/" },
  { label: "Materi", jp: "材 · 章と節", href: "/materi" },
  { label: "Tabel Kana", jp: "一 · 五十音", href: "/materi?sub=1.2" },
  { label: "Aturan Baca", jp: "二 · dakuten & yōon", href: "/materi?sub=1.3" },
  { label: "Latihan Menulis", jp: "三 · 書き練習", href: "/materi?sub=1.4" },
  { label: "Flashcard", jp: "四 · 暗記カード", href: "/materi?sub=1.5" },
  { label: "Pengantar Partikel", jp: "文 · 助詞の役割", href: "/materi?sub=2.1" },
  { label: "Kalimat Percakapan", jp: "語 · 会話文", href: "/materi?sub=2.11" },
  { label: "Aturan Pemakaian Partikel", jp: "則 · 助詞の規則", href: "/materi?sub=2.12" },
  { label: "Partikel Pelengkap", jp: "補 · や から まで より", href: "/materi?sub=2.13" },
  { label: "Angka, Waktu & Counter", jp: "数 · 数字と助数詞", href: "/materi?sub=2.14" },
  { label: "Konjugasi です & ます", jp: "活 · 活用", href: "/materi?sub=2.15" },
  { label: "Kata Kerja & Bentuk て", jp: "動 · 動詞の形", href: "/materi?sub=2.16" },
  { label: "Kanji Pertama", jp: "漢 · 基礎漢字三十", href: "/materi?sub=2.17" },
  { label: "Sopan & Santai", jp: "敬 · 敬語と普通体", href: "/materi?sub=2.18" },
  { label: "Partikel Akhir", jp: "終 · 文末表現", href: "/materi?sub=2.19" },
  { label: "Pola Bentuk て", jp: "接 · て形の文型", href: "/materi?sub=2.20" },
  { label: "Pola Bentuk た", jp: "経 · た形の文型", href: "/materi?sub=2.21" },
  { label: "Pola Bentuk ない", jp: "否 · ない形の文型", href: "/materi?sub=2.22" },
  { label: "Kata Sifat い & な", jp: "形 · 形容詞", href: "/materi?sub=2.23" },
  { label: "Kata Tunjuk & Tanya", jp: "指 · こそあど", href: "/materi?sub=2.24" },
  { label: "Potensial & Perintah", jp: "能 · 可能形と命令形", href: "/materi?sub=2.25" },
  { label: "Kondisional", jp: "条 · と ば たら なら", href: "/materi?sub=2.26" },
  { label: "Memberi & Menerima", jp: "授 · 授受表現", href: "/materi?sub=2.27" },
  { label: "Perbandingan", jp: "比 · 比較の表現", href: "/materi?sub=2.28" },
  { label: "Penyambung Kalimat", jp: "続 · 接続の表現", href: "/materi?sub=2.29" },
  { label: "Kata Benda Kerja の・こと", jp: "名 · 名詞化", href: "/materi?sub=2.30" },
  { label: "Kamus", jp: "辞 · ことば帳", href: "/kamus" },
  { label: "Latihan", jp: "練 · 小テスト", href: "/latihan" },
  { label: "Progres", jp: "録 · ダッシュボード", href: "/progres" },
  { label: "Ke Jepang", jp: "道 · 日本への道", href: "/ke-jepang" },
  { label: "Minna no Nihongo", jp: "皆 · みんなの日本語", href: "/minna" },
  { label: "Minna · Pengenalan", jp: "皆 · 導入", href: "/minna/intro" },
  { label: "Minna · Bab 1", jp: "皆 · 第1課", href: "/minna/bab-1" }
];
const PAGES = [
  ...BASE_PAGES,
  ...PARTICLES.map(p => ({ label: `Partikel ${p.jp} — ${p.name}`, jp: `${p.jp} · ${p.romaji}`, href: `/materi?sub=${p.sub}` }))
];
export default function CommandPalette() {
  const open = useUI(s => s.palette);
  const setPalette = useUI(s => s.setPalette);
  const openKana = useUI(s => s.openKana);
  const vocab = useStore(s => s.vocab);
  const conversations = useStore(s => s.conversations);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  useLockBody(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette(!useUI.getState().palette); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setPalette]);
  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(() => inputRef.current?.focus(), 30); } }, [open]);

  const items = useMemo<Item[]>(() => {
    const ql = q.trim().toLowerCase();
    const go = (href: string) => () => { setPalette(false); router.push(href); };
    const kanaItem = (k: Kana) => ({
      key: "k" + k.id, icon: k.jp, label: `${k.jp} · ${k.romaji}`, sub: k.script === "h" ? "ひらがな" : "カタカナ",
      run: () => openKana(k.group, GROUPS[k.group].findIndex(x => x.id === k.id))
    });
    const vocabItem = (v: Vocab) => ({
      key: "v" + v.id, icon: "辞", label: `${v.jp} · ${v.romaji}`, sub: v.arti,
      run: () => { setPalette(false); router.push(`/kamus?q=${encodeURIComponent(v.romaji)}`); }
    });
    const convItem = (v: Conversation) => ({
      key: "c" + v.id, icon: "語", label: v.jp.length > 34 ? `${v.jp.slice(0, 34)}…` : v.jp, sub: v.arti,
      run: () => { setPalette(false); router.push(`/materi?sub=2.11&q=${encodeURIComponent(v.romaji)}`); }
    });
    if (!ql) return PAGES.map(p => ({ key: "p" + p.href, icon: p.jp[0], label: p.label, sub: p.jp, run: go(p.href) }));
    const kana = ALL_KANA.filter(k => k.romaji.startsWith(ql) || k.jp.includes(q.trim())).slice(0, 5).map(kanaItem);
    const voc = vocab.filter(v => v.jp.includes(q.trim()) || v.romaji.toLowerCase().includes(ql) || v.arti.toLowerCase().includes(ql)).slice(0, 3).map(vocabItem);
    const conv = conversations.filter(v => v.jp.includes(q.trim()) || v.romaji.toLowerCase().includes(ql) || v.arti.toLowerCase().includes(ql)).slice(0, 2).map(convItem);
    const ex = EXTRA_PARTICLES.filter(p => p.romaji.startsWith(ql) || p.jp.includes(q.trim()) || p.name.toLowerCase().includes(ql)).slice(0, 2)
      .map(p => ({ key: "x" + p.id, icon: p.jp, label: `Partikel ${p.jp} — ${p.name}`, sub: p.role, run: go("/materi?sub=2.13") }));
    const kj = KANJI.filter(k => k.char.includes(q.trim()) || k.arti.toLowerCase().includes(ql) || k.kun.includes(q.trim()) || k.on.includes(q.trim())).slice(0, 3)
      .map(k => ({ key: "j" + k.id, icon: k.char, label: `${k.char} — ${k.arti}`, sub: `音 ${k.on} · 訓 ${k.kun}`, run: go("/materi?sub=2.17") }));
    const rg = REG_LEVELS.filter(l => l.name.toLowerCase().includes(ql) || l.jp.includes(q.trim())).slice(0, 2)
      .map(l => ({ key: "g" + l.id, icon: "敬", label: `Tingkat ${l.jp} — ${l.name}`, sub: l.who, run: go("/materi?sub=2.18") }));
    const kg = KEIGO_ROWS.filter(r => r.arti.toLowerCase().includes(ql) || r.sonkei.includes(q.trim()) || r.kenjou.includes(q.trim())).slice(0, 2)
      .map(r => ({ key: "h" + r.dict, icon: r.dict, label: `${r.dict} — ${r.arti}`, sub: `尊敬 ${r.sonkei} · 謙譲 ${r.kenjou}`, run: go("/materi?sub=2.18") }));
    const eg = END_GROUPS.filter(g => g.mark.includes(q.trim()) || g.name.toLowerCase().includes(ql)).slice(0, 2)
      .map(g => ({ key: "e" + g.id, icon: g.mark.slice(0, 2), label: `Akhiran ${g.mark} — ${g.name}`, sub: g.feel, run: go("/materi?sub=2.19") }));
    const pt = PATTERNS.filter(p => p.suffix.includes(q.trim()) || p.name.toLowerCase().includes(ql) || p.meaning.toLowerCase().includes(ql)).slice(0, 2)
      .map(p => {
        const m = PAT_META.find(x => x.id === p.form)!;
        return { key: "t" + p.id, icon: m.kanji, label: `${p.suffix} — ${p.name}`, sub: p.meaning, run: go(`/materi?sub=${m.sub}`) };
      });
    const aj = ADJECTIVES.filter(a => a.kana.includes(q.trim()) || a.romaji.includes(ql) || a.arti.toLowerCase().includes(ql)).slice(0, 3)
      .map(a => ({ key: "a" + a.id, icon: "形", label: `${a.kana} — ${a.arti}`, sub: `${a.type === "i" ? "い形容詞" : "な形容詞"}${a.trap ? " ⚠ jebakan" : ""}`, run: go("/materi?sub=2.23") }));
    const dm = DEMO_ROWS.flatMap(r => r.cells.map((c, i) => ({ r, c, i })))
      .filter(({ c }) => c.jp.includes(q.trim()) || c.romaji.includes(ql) || c.arti.toLowerCase().includes(ql)).slice(0, 3)
      .map(({ r, c, i }) => ({ key: "d" + r.id + i, icon: c.jp.slice(0, 2), label: `${c.jp} — ${c.arti}`, sub: `${r.label} · ${c.romaji}`, run: go("/materi?sub=2.24") }));
    const pv = POT_VERBS.filter(x => x.kana.includes(q.trim()) || x.romaji.includes(ql) || x.arti.toLowerCase().includes(ql) || x.pot.includes(q.trim())).slice(0, 2)
      .map(x => ({ key: "n" + x.id, icon: "能", label: `${x.dict} → ${x.pot}`, sub: `bisa ${x.arti} · grup ${x.group}`, run: go("/materi?sub=2.25") }));
    const cw = COND_WORDS.filter(x => x.romaji.includes(ql) || x.arti.toLowerCase().includes(ql) || x.dict.includes(q.trim())).slice(0, 2)
      .map(x => ({ key: "w" + x.id, icon: "条", label: `${x.dict} — ${x.arti}`, sub: `${x.to} · ${x.ba} · ${x.tara} · ${x.nara}`, run: go("/materi?sub=2.26") }));
    const cm = COND_META.filter(m => m.mark.includes(q.trim()) || m.name.toLowerCase().includes(ql)).slice(0, 2)
      .map(m => ({ key: "m" + m.id, icon: m.mark, label: `${m.mark} — ${m.name}`, sub: m.core, run: go("/materi?sub=2.26") }));
    const jv = J_VERBS.filter(x => x.base.includes(q.trim()) || x.romaji.includes(ql) || x.keigo.includes(q.trim())).slice(0, 2)
      .map(x => ({ key: "u" + x.base, icon: "授", label: `${x.base} → ${x.keigo}`, sub: x.use, run: go("/materi?sub=2.27") }));
    const cp = COMP_PATTERNS.filter(p => p.mark.includes(q.trim()) || p.name.toLowerCase().includes(ql) || p.meaning.toLowerCase().includes(ql)).slice(0, 2)
      .map(p => ({ key: "cp" + p.id, icon: "比", label: `${p.mark} — ${p.name}`, sub: p.meaning, run: go("/materi?sub=2.28") }));
    const cn = CONN_PATTERNS.filter(p => p.mark.includes(q.trim()) || p.name.toLowerCase().includes(ql) || p.meaning.toLowerCase().includes(ql)).slice(0, 2)
      .map(p => ({ key: "cn" + p.id, icon: "続", label: `${p.mark} — ${p.name}`, sub: p.meaning, run: go("/materi?sub=2.29") }));
    const nm = NOM_PATTERNS.filter(p => p.mark.includes(q.trim()) || p.name.toLowerCase().includes(ql) || p.meaning.toLowerCase().includes(ql)).slice(0, 2)
      .map(p => ({ key: "nm" + p.id, icon: "名", label: `${p.mark} — ${p.name}`, sub: p.meaning, run: go("/materi?sub=2.30") }));
    const pages = PAGES.filter(p => p.label.toLowerCase().includes(ql)).slice(0, 6).map(p => ({ key: "p" + p.href, icon: p.jp[0], label: p.label, sub: p.jp, run: go(p.href) }));
    return [...kana, ...aj, ...dm, ...pv, ...cw, ...cm, ...jv, ...cp, ...cn, ...nm, ...ex, ...kj, ...rg, ...kg, ...eg, ...pt, ...voc, ...conv, ...pages];
  }, [q, vocab, conversations, router, setPalette, openKana]);

  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => { listRef.current?.querySelector(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" }); }, [active]);
  if (!open) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setPalette(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => (a + 1) % Math.max(items.length, 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => (a - 1 + Math.max(items.length, 1)) % Math.max(items.length, 1)); }
    else if (e.key === "Enter" && items[active]) items[active].run();
  };
  return (
    <div className="scrim pal-scrim" onClick={() => setPalette(false)}>
      <div className="pal card" role="dialog" aria-modal="true" aria-label="Pencarian" onClick={e => e.stopPropagation()} onKeyDown={onKey}>
        <div className="pal-head">
          <span>🔍</span>
          <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari kana, kata, kalimat, pola, atau halaman…" aria-label="Kata kunci" />
          <button className="icon-btn" onClick={() => setPalette(false)} aria-label="Tutup">✕</button>
        </div>
        <div className="pal-list" ref={listRef}>
          {items.length === 0 && <p className="pal-empty">“{q}” belum ketemu. Coba romaji seperti <b>ka</b>, kanji seperti <b>時</b>, atau arti seperti <b>bisa</b>.</p>}
          {items.map((it, i) => (
            <button key={it.key} data-idx={i} className={`pal-item ${i === active ? "on" : ""}`}
              onMouseEnter={() => setActive(i)} onClick={it.run}>
              <span className="pal-icon">{it.icon}</span>
              <span className="pal-t"><b>{it.label}</b><small>{it.sub}</small></span>
              {i === active && <kbd>↵</kbd>}
            </button>
          ))}
        </div>
        <div className="pal-foot"><kbd>↑</kbd><kbd>↓</kbd> memilih · <kbd>Enter</kbd> membuka · <kbd>Esc</kbd> menutup</div>
      </div>
    </div>
  );
}