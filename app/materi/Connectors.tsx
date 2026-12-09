"use client";
import PatternBoard from "./PatternBoard";
import { CONN_PATTERNS } from "@/lib/connectors";
export default function Connectors() {
  return (
    <PatternBoard
      kanji="続" title="Penyambung Kalimat" jp="接続の表現" color="var(--blue)"
      intro="Kalimat Jepang yang nyata jarang berdiri sendiri. ので, けど, し, ても, dan kawan-kawannya menyambung alasan, kontras, dan urutan jadi satu aliran yang enak diikuti. から sudah lu pegang dari Partikel Pelengkap; di sini dia dapat teman yang lebih halus dan lebih presisi."
      patterns={CONN_PATTERNS} drillLabel="Uji penyambung"
      prevHref="/materi?sub=2.28" prevLabel="Perbandingan"
      nextHref="/materi?sub=2.30" nextLabel="Nominalisasi の・こと"
    />
  );
}