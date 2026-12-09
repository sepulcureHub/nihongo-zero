"use client";
import PatternBoard from "./PatternBoard";
import { COMP_PATTERNS } from "@/lib/comparison";
export default function Comparison() {
  return (
    <PatternBoard
      kanji="比" title="Perbandingan" jp="比較の表現" color="var(--teal)"
      intro="Dari mana sesuatu mulai, sampai mana, dan seberapa — itu wilayah perbandingan. より sudah lu kenal di Partikel Pelengkap; di sini dia bergabung dengan のほうが, いちばん, ほど, dan くらい jadi satu sistem lengkap untuk membandingkan dan memperkirakan kadar."
      patterns={COMP_PATTERNS} drillLabel="Uji perbandingan"
      prevHref="/materi?sub=2.27" prevLabel="Memberi & Menerima"
      nextHref="/materi?sub=2.29" nextLabel="Penyambung Kalimat"
    />
  );
}