export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
export function todayKey(): string {
  return dateKey(new Date());
}
export function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}
export function calcStreak(log: Record<string, number>): number {
  let streak = 0;
  let d = new Date();
  // kalau hari ini belum ada aktivitas, streak masih "hidup" — hitung dari kemarin
  if (!log[dateKey(d)]) d = addDays(d, -1);
  while (log[dateKey(d)]) {
    streak++;
    d = addDays(d, -1);
  }
  return streak;
}