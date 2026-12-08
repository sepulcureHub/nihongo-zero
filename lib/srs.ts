export interface SrsCard { box: number; due: number }
export const SRS_INTERVALS = [1, 3, 7, 14, 30];
export const SRS_MAX = 5;
const DAY = 86400000;
const clampBox = (b: number) => Math.min(SRS_MAX, Math.max(1, b));
export const schedule = (box: number, now = Date.now(), intervals: number[] = SRS_INTERVALS): number => {
  const iv = intervals.length === SRS_MAX ? intervals : SRS_INTERVALS;
  const days = Math.min(90, Math.max(1, Number(iv[clampBox(box) - 1]) || 1));
  return now + days * DAY;
};
export const srsDue = (srs: Record<string, SrsCard>, now = Date.now()): string[] =>
  Object.keys(srs).filter(id => srs[id].due <= now).sort((a, b) => srs[a].due - srs[b].due || srs[a].box - srs[b].box);
export const srsBoxes = (srs: Record<string, SrsCard>): number[] => {
  const c = [0, 0, 0, 0, 0];
  for (const id in srs) c[clampBox(srs[id].box) - 1]++;
  return c;
};
export const srsMature = (srs: Record<string, SrsCard>): number => Object.values(srs).filter(c => c.box >= 4).length;
export const srsNext = (srs: Record<string, SrsCard>): number => {
  const v = Object.values(srs);
  return v.length ? Math.min(...v.map(c => c.due)) : 0;
};
export const srsForecast = (srs: Record<string, SrsCard>, days = 7, now = Date.now()): number[] => {
  const start = new Date(now); start.setHours(0, 0, 0, 0);
  const out = Array.from({ length: days }, () => 0);
  for (const id in srs) {
    const idx = Math.floor((srs[id].due - start.getTime()) / DAY);
    if (idx < 0) out[0]++; else if (idx < days) out[idx]++;
  }
  return out;
};
export const SRS_BOX_META = [
  { label: "Baru", jp: "新規", color: "var(--red)" },
  { label: "Rapuh", jp: "弱い", color: "var(--gold)" },
  { label: "Tumbuh", jp: "成長", color: "var(--teal)" },
  { label: "Kuat", jp: "強い", color: "var(--blue)" },
  { label: "Matang", jp: "熟成", color: "var(--green)" }
];