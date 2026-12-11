export interface MinnaWord { jp: string; kanji?: string; r: string; id: string; note?: string }
export interface VocabLike { id: string; jp: string; romaji: string; arti: string; cat: string; note?: string; custom?: boolean }
export interface Draft { id: string; jp: string; romaji: string; arti: string; note: string }
const LETTER: Record<string, string> = { a: "ē", b: "bī", c: "shī", d: "dī", e: "ī", f: "efu", g: "jī", h: "eichi", i: "ai", j: "jē", k: "kē", l: "eru", m: "emu", n: "enu", o: "ō", p: "pī", q: "kyū", r: "āru", s: "esu", t: "tī", u: "yū", v: "bui", w: "daburyū", x: "ekkusu", y: "wai", z: "zetto" };
const DASH_TILDE = /[—－\-~～〜]/g;
const PUNCT = /[\[\]（）()「」『』。．.、,，？?！!_＿]/g;
const hasVowel = (s: string) => /[aiueoāīūēō]/i.test(s);
export function cleanJp(raw: string): string {
  return (raw || "").replace(DASH_TILDE, "").replace(PUNCT, "").replace(/\s+/g, " ").trim();
}
export function spellLetters(src: string): string {
  return (src || "").toLowerCase().replace(/[^a-z]/g, "").split("").map(c => LETTER[c] ?? "").filter(Boolean).join(" ");
}
export function cleanRomaji(raw: string, jp: string): string {
  const s = (raw || "").toLowerCase().replace(DASH_TILDE, " ").replace(PUNCT, "").replace(/\s+/g, " ").trim();
  if (hasVowel(s)) return s;
  const spelled = spellLetters(/[a-z]/i.test(jp) ? jp : raw);
  return hasVowel(spelled) ? spelled : "";
}
export function toDraft(id: string, w: MinnaWord, tag: string): Draft | null {
  const jp = cleanJp(w.kanji || "") || cleanJp(w.jp);
  if (!jp) return null;
  const romaji = cleanRomaji(w.r, /[a-z]/i.test(jp) ? jp : w.jp);
  if (!romaji) return null;
  const arti = (w.id || "").trim() || jp;
  const note = w.note ? `${tag} — ${w.note}` : tag;
  return { id, jp, romaji, arti, note };
}
export interface RepairReport<T> { fixed: { row: T; from: string; to: string }[]; dupes: string[]; total: number }
export function repairRows<T extends VocabLike>(rows: T[]): RepairReport<T> {
  const fixed: { row: T; from: string; to: string }[] = [];
  const seen = new Map<string, string>();
  const dupes: string[] = [];
  for (const row of rows) {
    const jp = cleanJp(row.jp) || row.jp;
    const romaji = cleanRomaji(row.romaji, /[a-z]/i.test(jp) ? jp : row.jp) || row.romaji;
    const prev = seen.get(jp);
    if (prev && prev !== row.id) dupes.push(jp); else seen.set(jp, row.id);
    if (jp !== row.jp || romaji !== row.romaji) {
      fixed.push({ row: { ...row, jp, romaji } as T, from: `${row.jp} · ${row.romaji}`, to: `${jp} · ${romaji}` });
    }
  }
  return { fixed, dupes, total: rows.length };
}