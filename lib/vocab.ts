export type VocabCat = "sapaan" | "rumah" | "kerja" | "buatan";
export interface Vocab { id: string; jp: string; romaji: string; arti: string; cat: VocabCat; note?: string; custom?: boolean }
export const CATS: { id: VocabCat; label: string; jp: string }[] = [
  { id: "sapaan", label: "Sapaan", jp: "あいさつ" }, { id: "rumah", label: "Rumah", jp: "家庭" },
  { id: "kerja", label: "Kerja", jp: "仕事" }, { id: "buatan", label: "Buatan lu", jp: "自分で" }
];
export const uid = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;