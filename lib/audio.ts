import { useStore } from "./store";
let voice: SpeechSynthesisVoice | null = null;
let ctx: AudioContext | null = null;

export function initAudio(): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return () => {};
  const pick = () => { voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith("ja")) ?? null; };
  pick();
  speechSynthesis.addEventListener("voiceschanged", pick);
  return () => speechSynthesis.removeEventListener("voiceschanged", pick);
}
export function hasJapaneseVoice(): boolean { return !!voice; }
const utter = (text: string, pitch: number) => {
  const p = useStore.getState().prefs;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = Math.min(1.3, Math.max(0.5, p.speechRate));
  u.pitch = Math.min(1.4, Math.max(0.7, p.speechPitch * pitch));
  if (voice) u.voice = voice;
  return u;
};
export function speak(text: string) {
  if (!useStore.getState().audio || typeof window === "undefined" || !("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter(text, 1));
}
export function speakSeq(texts: string[]) {
  if (!useStore.getState().audio || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const list = texts.filter(Boolean);
  if (!list.length) return;
  speechSynthesis.cancel();
  list.forEach((t, i) => speechSynthesis.speak(utter(t, i % 2 === 0 ? 1 : 1.16)));
}
export function stopSpeech() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
}
export function blip(ok: boolean) {
  const s = useStore.getState();
  if (!s.audio || !s.prefs.blip || typeof window === "undefined") return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = ok ? "sine" : "square";
    o.frequency.setValueAtTime(ok ? 740 : 180, t);
    o.frequency.exponentialRampToValueAtTime(ok ? 1180 : 120, t + 0.14);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(ok ? 0.12 : 0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + 0.24);
  } catch { /* audio tidak didukung — umpan balik visual tetap jalan */ }
}