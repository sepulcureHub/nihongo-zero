"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { VERBS, TE_RULES, GROUP_INFO, type VGroup } from "@/lib/conjugation";
import { speak } from "@/lib/audio";
import { Reveal } from "@/components/ui";

const FORMS = [
  { id: "masu", label: "ます", jp: "ます形" },
  { id: "masen", label: "ません", jp: "否定" },
  { id: "mashita", label: "ました", jp: "過去" },
  { id: "te", label: "て", jp: "て形" },
  { id: "ta", label: "た", jp: "た形" },
  { id: "nai", label: "ない", jp: "ない形" }
] as const;
type FormId = typeof FORMS[number]["id"];
export default function Verbs() {
  const [group, setGroup] = useState<"all" | VGroup>("all");
  const [form, setForm] = useState<FormId>("te");
  const list = useMemo(() => VERBS.filter(v => group === "all" || v.group === group), [group]);
  const formLabel = FORMS.find(f => f.id === form)!;

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">動</span>
        <div><h2>Kata kerja — 動詞の形</h2>
          <p>Tiga golongan kata kerja, enam bentuk yang paling dipakai, dan aturan bentuk て yang jadi pintu ke tata bahasa tingkat berikutnya.</p></div>
      </div>

      <div className="card prose">
        <p>Kata kerja Jepang dibagi jadi tiga golongan. <b>Golongan ini menentukan cara mengubahnya</b>, jadi langkah pertama selalu mengenali golongannya, bukan langsung menghafal bentuknya.</p>
        <p>Grup 1 atau 五段 mengubah akhiran -u menjadi -i untuk bentuk ます. Grup 2 atau 一段 cukup membuang る. Grup 3 hanya berisi する dan くる beserta kata benda yang ditempeli する. Jebakan terbesarnya: beberapa kata kerja berakhiran -iru atau -eru ternyata grup 1, seperti <b>かえる</b> (pulang) dan <b>はいる</b> (masuk). Keduanya harus dihafal sebagai pengecualian.</p>
        <p><b>Bentuk て</b> adalah bentuk penyambung. Dengan bentuk て lu bisa menyatakan sedang berlangsung, meminta tolong, menyambung dua tindakan, dan meminta izin. Karena itu bentuk て dipelajari lebih dulu daripada bentuk lampau biasa.</p>
        <p className="muted">Tabel di bawah alat bantu untuk membandingkan bentuk, bukan ujian. Untuk mengukur hafalan, buka <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>Latihan</Link> dengan sumber <b>Konjugasi</b>.</p>
      </div>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {GROUP_INFO.map(g => (
          <div key={g.g} className="card" style={{ borderLeft: `3px solid ${g.color}` }}>
            <p className="mini-label" style={{ color: g.color }}>{g.name}</p>
            <p style={{ fontSize: 13 }}>{g.rule}</p>
            <p className="trap"><b>⚠ Jebakan:</b> {g.trap}</p>
          </div>
        ))}
      </div>

      <div className="toolbar" style={{ marginTop: 18 }}>
        <button className={group === "all" ? "chip on" : "chip"} onClick={() => setGroup("all")}>Semua ({VERBS.length})</button>
        {GROUP_INFO.map(g => (
          <button key={g.g} className={group === g.g ? "chip on" : "chip"} onClick={() => setGroup(g.g)}>
            Grup {g.g} ({VERBS.filter(v => v.group === g.g).length})
          </button>
        ))}
      </div>
      <div className="toolbar" style={{ gap: 6 }}>
        {FORMS.map(f => (
          <button key={f.id} className={form === f.id ? "chip on" : "chip"} onClick={() => setForm(f.id)}>
            <span className="jp">{f.jp}</span> {f.label}
          </button>
        ))}
      </div>

      <div className="card">
        <p className="mini-label">Bentuk {formLabel.label} — klik baris untuk mendengar</p>
        <div className="vtbl">
          {list.map(v => (
            <button key={v.id} className="vrow" onClick={() => speak(v[form])}>
              <b className="jp vrow-a">{v.dict}</b>
              <span className="jp vrow-b">{v[form]}</span>
              <span className="vrow-c">{v.romaji} · {v.arti}</span>
              <span className="vrow-n">{v.note ?? `Grup ${v.group}`}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <p className="mini-label">Aturan bentuk て — tujuh pola</p>
        <div className="vtbl">
          {TE_RULES.map(r => (
            <div key={r.end} className="vrow static">
              <b className="jp vrow-a">{r.end}</b>
              <span className="jp vrow-b">{r.change}</span>
              <span className="jp vrow-c">{r.example}</span>
              <span className="vrow-n">{r.note}</span>
            </div>
          ))}
        </div>
        <div className="cta-row" style={{ marginTop: 16 }}>
          <Link href="/latihan" className="btn btn-primary">練 Uji kata kerja →</Link>
          <Link href="/materi?sub=2.15" className="btn">← Konjugasi です &amp; ます</Link>
          <Link href="/materi?sub=2.17" className="btn">Lanjut ke kanji →</Link>
        </div>
      </div>
    </Reveal>
  );
}