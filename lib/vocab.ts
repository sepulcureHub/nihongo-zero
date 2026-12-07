export type VocabCat = "sapaan" | "rumah" | "kerja" | "buatan";
export interface Vocab { id: string; jp: string; romaji: string; arti: string; cat: VocabCat; note?: string; custom?: boolean }
export const CATS: { id: VocabCat; label: string; jp: string }[] = [
  { id: "sapaan", label: "Sapaan", jp: "あいさつ" }, { id: "rumah", label: "Rumah", jp: "家庭" },
  { id: "kerja", label: "Kerja", jp: "仕事" }, { id: "buatan", label: "Buatan lu", jp: "自分で" }
];
const s = (id: string, jp: string, romaji: string, arti: string, cat: VocabCat, note?: string): Vocab => ({ id, jp, romaji, arti, cat, note, custom: false });
export const SEED_VOCAB: Vocab[] = [
  s("v1","おはよう","ohayō","selamat pagi","sapaan","Versi sopan: おはようございます"),
  s("v2","こんにちは","konnichiwa","halo / selamat siang","sapaan","は di sini dibaca wa — partikel spesial"),
  s("v3","ありがとう","arigatō","terima kasih","sapaan","Versi sopan: ありがとうございます"),
  s("v4","すみません","sumimasen","permisi / maaf","sapaan","Serbaguna: manggil pelayan juga bisa"),
  s("v5","さようなら","sayōnara","selamat tinggal","sapaan"),
  s("v6","みず","mizu","air","rumah"),
  s("v7","ごはん","gohan","nasi / makan","rumah"),
  s("v8","いえ","ie","rumah","rumah"),
  s("v9","しごと","shigoto","kerja / pekerjaan","kerja"),
  s("v10","かいしゃ","kaisha","perusahaan","kerja"),
  s("v11","せんせい","sensei","guru / sensei","kerja","Buat manggil dokter & guru, bukan buat diri sendiri"),
  s("v12","がんばる","ganbaru","berjuang / semangat","kerja","がんばって！= semangat!")
];
export const uid = (): string =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;