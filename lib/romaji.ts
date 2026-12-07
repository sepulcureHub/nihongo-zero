import { HIRA, DAK_H, YOO_H, type Script } from "./kana";
const M: Record<string, string> = {};
for (const k of [...DAK_H, ...YOO_H, ...HIRA]) M[k.romaji] = k.jp;
M["ji"] = "じ"; M["zu"] = "ず"; M["dji"] = "ぢ"; M["dzu"] = "づ";

export function romajiToKana(input: string, script: Script): string {
  const s = input.toLowerCase()
    .replace(/[āâ]/g, "aa").replace(/[īî]/g, "ii").replace(/[ūû]/g, "uu")
    .replace(/[ēê]/g, "ee").replace(/[ōô]/g, "ou").replace(/[^a-z' -]/g, "");
  let out = "", i = 0;
  while (i < s.length) {
    const rest = s.slice(i);
    if (rest.startsWith("nn")) { out += "ん"; i += /[aeiouy]/.test(rest[2] ?? "") ? 1 : 2; continue; }
    if (rest[0] === "n" && (rest.length === 1 || !/[aeiouy]/.test(rest[1]))) { out += "ん"; i++; continue; }
    if (rest[0] === "'") { i++; continue; }
    if (rest[0] === " ") { out += " "; i++; continue; }
    if (rest[0] === "-") { out += script === "k" ? "ー" : "う"; i++; continue; }
    if (rest.startsWith("tch")) { out += "っ"; i++; continue; }
    if (/[bcdfghjklmpqrstvwxyz]/.test(rest[0]) && rest[0] === rest[1]) { out += "っ"; i++; continue; }
    const c3 = rest.slice(0, 3), c2 = rest.slice(0, 2);
    if (M[c3]) { out += M[c3]; i += 3; continue; }
    if (M[c2]) { out += M[c2]; i += 2; continue; }
    if (M[rest[0]]) { out += M[rest[0]]; i++; continue; }
    i++;
  }
  if (script === "k") {
    out = [...out].map(c => { const n = c.charCodeAt(0); return n >= 0x3041 && n <= 0x3096 ? String.fromCharCode(n + 0x60) : c; }).join("")
      .replace(/([オコソトノホモヨロヲゴゾドボポョ])ウ/g, "$1ー")
      .replace(/([イキシチニヒミリギジヂビピ])イ/g, "$1ー")
      .replace(/([ウクスツヌフムユルグズブプ])ウ/g, "$1ー");
  }
  return out;
}