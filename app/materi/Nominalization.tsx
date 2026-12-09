"use client";
import PatternBoard from "./PatternBoard";
import { NOM_PATTERNS, NOM_VS } from "@/lib/nominalization";
export default function Nominalization() {
  return (
    <PatternBoard
      kanji="名" title="Kata Benda Kerja の・こと" jp="名詞化" color="var(--gold)"
      intro="の dan こと membungkus seluruh kalimat jadi satu kata benda, sehingga bisa ditempeli partikel dan dipakai dengan すき, できる, atau aturan. Ini kunci kalimat panjang yang terasa dewasa. Keduanya mirip, tapi tidak selalu bisa ditukar — peta bedanya ada di bawah."
      patterns={NOM_PATTERNS} drillLabel="Uji nominalisasi"
      prevHref="/materi?sub=2.29" prevLabel="Penyambung Kalimat"
    >
      <div className="grid g2" style={{ marginTop: 18 }}>
        {NOM_VS.map(v => (
          <div key={v.side} className="card" style={{ borderLeft: `3px solid ${v.side === "の" ? "var(--red)" : "var(--blue)"}` }}>
            <p className="mini-label" style={{ color: v.side === "の" ? "var(--red)" : "var(--blue)" }}>{v.side} · {v.use}</p>
            <p style={{ fontSize: 13 }}>{v.words}</p>
            <p className="jp" style={{ marginTop: 8, color: "var(--gold)" }}>{v.ex}</p>
          </div>
        ))}
      </div>
    </PatternBoard>
  );
}