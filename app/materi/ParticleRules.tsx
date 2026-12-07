"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { PARTICLE_MAP } from "@/lib/grammar";
import { GLOBAL_RULES, SLOTS, RULE_GROUPS, PARTICLE_RULES, COMBOS_OK, COMBOS_BAD, BUILD_STEPS } from "@/lib/particleRules";
import { useStore } from "@/lib/store";
import { Reveal } from "@/components/ui";

const ANCHORS = [
  { id: "r-umum", label: "Aturan umum" },
  { id: "r-urutan", label: "Urutan blok" },
  { id: "r-grup", label: "Per partikel" },
  { id: "r-uji", label: "Uji cepat" },
  { id: "r-kombinasi", label: "Kombinasi" },
  { id: "r-langkah", label: "Menyusun kalimat" }
];
export default function ParticleRules() {
  const grammarKnown = useStore(s => s.grammarKnown);
  const conversations = useStore(s => s.conversations);
  const [group, setGroup] = useState<string>("all");
  const [q, setQ] = useState("");
  const [openAll, setOpenAll] = useState(false);
  const [openPid, setOpenPid] = useState<string | null>(null);
  const [dg, setDg] = useState<string>(RULE_GROUPS[0].id);

  const shown = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return RULE_GROUPS
      .filter(g => group === "all" || g.id === group)
      .map(g => ({
        ...g,
        rules: PARTICLE_RULES.filter(r => {
          if (!g.pids.includes(r.pid)) return false;
          if (!ql) return true;
          const p = PARTICLE_MAP[r.pid];
          const hay = [p.jp, p.romaji, p.name, r.slot, r.attach, r.order, ...r.use, ...r.avoid].join(" ").toLowerCase();
          return hay.includes(ql);
        })
      }))
      .filter(g => g.rules.length > 0);
  }, [group, q]);
  const shownCount = shown.reduce((n, g) => n + g.rules.length, 0);
  const decision = RULE_GROUPS.find(g => g.id === dg) ?? RULE_GROUPS[0];
  const known = Object.keys(grammarKnown).length;

  return (
    <Reveal>
      <div className="sec-head"><span className="kanji-badge">則</span>
        <div><h2>Aturan pemakaian partikel — 助詞の規則</h2>
          <p>Referensi lengkap: syarat pakai, syarat jangan pakai, cara menempel, posisi di kalimat, kombinasi yang sah dan yang dilarang, plus prosedur menyusun kalimat dari nol.</p></div>
      </div>

      <div className="card prose">
        <p>Sub-bab ini adalah <b>aturan main</b>, bukan tempat contoh kalimat. Sembilan partikel sudah dibahas satu per satu di sub-bab各自的, dan seluruh contoh kalimat berkumpul di <Link href="/materi?sub=2.11" style={{ color: "var(--blue)", fontWeight: 700 }}>Kalimat Percakapan</Link>. Di sini yang dibahas adalah <b>kondisi</b>: kapan sebuah partikel wajib dipakai, kapan dia dilarang, apa yang boleh ditempeli, dan di mana dia berdiri di dalam kalimat.</p>
        <p>Partikel dibagi jadi <b>tiga grup</b> berdasarkan tingkat kerjanya. Grup A menentukan peran kata terhadap kata kerja. Grup B menempatkan kejadian di ruang dan waktu. Grup C menyusun isi di dalam satu blok. Memisahkan ketiganya penting karena kesalahan di grup A merusak makna kalimat, sementara kesalahan di grup C biasanya cuma membuat frasa belum selesai — dua masalah yang cara memperbaikinya berbeda.</p>
        <p className="muted">Semua pola di halaman ini ditulis sebagai <b>cetakan</b> (A は B, tempat に A が) supaya lu bisa memakainya untuk kalimat apa pun, bukan menghafal satu contoh. Buat menguji diri, semua ujian ada di <Link href="/latihan" style={{ color: "var(--blue)", fontWeight: 700 }}>halaman Latihan</Link>.</p>
      </div>

      <nav className="rule-nav" aria-label="Navigasi bagian aturan">
        {ANCHORS.map(a => <a key={a.id} href={`#${a.id}`} className="rule-anchor">{a.label}</a>)}
        <span className="rule-nav-stat">{known}/9 dipahami · {conversations.length} kalimat</span>
      </nav>

      <section id="r-umum" className="rule-sec">
        <div className="card">
          <p className="mini-label">A · 8 aturan umum yang berlaku untuk semua partikel</p>
          <div className="grules">
            {GLOBAL_RULES.map((r, i) => (
              <div key={r.id} className="grule">
                <span className="grule-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="grule-b">
                  <div className="grule-head"><b>{r.title}</b><code className="grule-form jp">{r.form}</code></div>
                  <p>{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="r-urutan" className="rule-sec">
        <div className="card">
          <p className="mini-label">B · Urutan alami 6 blok kalimat</p>
          <p className="muted" style={{ fontSize: 12 }}>Urutan ini boleh digeser tanpa mengubah makna inti, karena yang mengunci peran adalah partikelnya. Tapi untuk kalimat yang enak dibaca dan mudah diproses pendengar, ikuti urutan ini sebagai default.</p>
          <div className="slots">
            {SLOTS.map(s => (
              <div key={s.n} className="slot">
                <div className="slot-head"><span className="slot-n">{s.n}</span><b>{s.label}</b></div>
                <code className="slot-mark jp">{s.mark}</code>
                <p>{s.note}</p>
              </div>
            ))}
          </div>
          <p className="slot-tail">Ujung kalimat selalu kata kerja atau kopula — blok ini tidak pernah ditempeli partikel peran.</p>
        </div>
      </section>

      <section id="r-grup" className="rule-sec">
        <div className="toolbar">
          <button className={group === "all" ? "chip on" : "chip"} onClick={() => setGroup("all")}>Semua grup</button>
          {RULE_GROUPS.map(g => (
            <button key={g.id} className={group === g.id ? "chip on" : "chip"} onClick={() => setGroup(g.id)}>
              <span className="jp">{g.jp}</span> {g.label.replace(/^Grup [A-C] — /, "")}
            </button>
          ))}
          <input className="inp" style={{ maxWidth: 210 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Cari aturan / kondisi…" aria-label="Cari aturan" />
          <label className="ctl-row" style={{ marginLeft: "auto", cursor: "pointer" }}>
            Buka semua
            <button className={openAll ? "sw on" : "sw"} role="switch" aria-checked={openAll} aria-label="Buka semua kartu aturan" onClick={() => setOpenAll(v => !v)} />
          </label>
        </div>
        <p className="muted" style={{ fontSize: 12, marginBottom: 14 }}>Menampilkan <b>{shownCount}</b> dari 9 partikel. Klik kepala kartu buat buka syarat pakai, syarat jangan pakai, cara menempel, dan posisinya.</p>

        {shown.length === 0 && <div className="empty">Nggak ada aturan yang cocok dengan “{q}”. Coba kata lain seperti <b>waktu</b>, <b>objek</b>, atau <b>tempat</b>.</div>}
        {shown.map(g => (
          <div key={g.id} className="rgroup">
            <div className="rgroup-head" style={{ borderLeftColor: g.color }}>
              <span className="rgroup-jp jp" style={{ color: g.color }}>{g.jp}</span>
              <div className="rgroup-t">
                <b>{g.label}</b>
                <small>{g.summary}</small>
              </div>
              <span className="rgroup-n">{g.rules.length} partikel</span>
            </div>
            <p className="rgroup-principle">{g.principle}</p>
            <div className="rcards">
              {g.rules.map(r => {
                const p = PARTICLE_MAP[r.pid];
                const open = openAll || openPid === r.pid;
                return (
                  <div key={r.pid} className={`card rcard ${open ? "open" : ""}`} style={{ borderLeftColor: p.color }}>
                    <button className="rcard-head" onClick={() => { setOpenAll(false); setOpenPid(open && !openAll ? null : r.pid); }} aria-expanded={open}>
                      <span className="rcard-jp jp" style={{ color: p.color }}>{p.jp}</span>
                      <span className="rcard-t"><b>{p.name}</b><small>{p.romaji} · {r.slot}</small></span>
                      {grammarKnown[p.id] && <span className="rcard-check">✓</span>}
                      <span className={`chev ${open ? "open" : ""}`}>▾</span>
                    </button>
                    {open && (
                      <div className="rcard-body">
                        <div className="rblock">
                          <p className="rblock-label ok">Pakai kalau</p>
                          <ul className="rlist ok">{r.use.map((x, i) => <li key={i}>{x}</li>)}</ul>
                        </div>
                        <div className="rblock">
                          <p className="rblock-label bad">Jangan pakai kalau</p>
                          <ul className="rlist bad">{r.avoid.map((x, i) => <li key={i}>{x}</li>)}</ul>
                        </div>
                        <div className="rmeta">
                          <div><p className="mini-label">Cara menempel</p><p>{r.attach}</p></div>
                          <div><p className="mini-label">Posisi di kalimat</p><p>{r.order}</p></div>
                        </div>
                        <div className="cta-row" style={{ marginTop: 14 }}>
                          <Link href={`/materi?sub=${p.sub}`} className="btn btn-sm">Baca teori {p.jp} →</Link>
                          <Link href={`/materi?sub=2.11&pid=${p.id}`} className="btn btn-sm">語 Lihat kalimatnya →</Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <section id="r-uji" className="rule-sec">
        <div className="card">
          <p className="mini-label">D · Uji cepat — pertanyaan penentu saat lu ragu</p>
          <p className="muted" style={{ fontSize: 12 }}>Pilih grup yang bikin lu bingung, lalu jalankan pertanyaannya dari atas. Jawaban pertama yang cocok adalah partikel yang lu pakai.</p>
          <div className="toolbar" style={{ marginTop: 12 }}>
            {RULE_GROUPS.map(g => (
              <button key={g.id} className={dg === g.id ? "chip on" : "chip"} onClick={() => setDg(g.id)}>
                <span className="jp">{g.jp}</span> {g.label.replace(/^Grup [A-C] — /, "")}
              </button>
            ))}
          </div>
          <div className="decs">
            {decision.decisions.map((d, i) => (
              <div key={i} className="dec" style={{ borderLeftColor: decision.color }}>
                <span className="dec-n">{i + 1}</span>
                <div className="dec-b"><p className="dec-q">{d.q}</p><p className="dec-a" style={{ color: decision.color }}>→ {d.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="r-kombinasi" className="rule-sec">
        <div className="grid g2">
          <div className="card">
            <p className="mini-label" style={{ color: "var(--green)" }}>✓ Kombinasi yang sah</p>
            <div className="combos">
              {COMBOS_OK.map(c => (
                <div key={c.form} className="combo ok">
                  <code className="combo-form jp">{c.form}</code>
                  <p>{c.note}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <p className="mini-label" style={{ color: "var(--danger)" }}>✗ Kombinasi yang dilarang</p>
            <div className="combos">
              {COMBOS_BAD.map(c => (
                <div key={c.form} className="combo bad">
                  <code className="combo-form jp">{c.form}</code>
                  <p>{c.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="r-langkah" className="rule-sec">
        <div className="card">
          <p className="mini-label">E · Prosedur 7 langkah menyusun kalimat dari nol</p>
          <p className="muted" style={{ fontSize: 12 }}>Jalankan berurutan. Langkah 1 dan 7 tidak boleh dilewat — keduanya yang menjaga kalimat tetap sah secara struktur.</p>
          <div className="bsteps">
            {BUILD_STEPS.map(s => (
              <div key={s.n} className="bstep">
                <span className="bstep-n">{s.n}</span>
                <div className="bstep-b">
                  <div className="bstep-head"><b>{s.title}</b><code className="bstep-form jp">{s.form}</code></div>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="cta-row" style={{ marginTop: 18 }}>
            <Link href="/materi?sub=2.11" className="btn btn-primary">語 Lihat kalimat jadinya →</Link>
            <Link href="/latihan" className="btn">練 Uji di Latihan →</Link>
            <Link href="/materi?sub=2.1" className="btn">← Pengantar partikel</Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}