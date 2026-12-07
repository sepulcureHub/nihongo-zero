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
export function speak(text: string) {
  if (!useStore.getState().audio || typeof window === "undefined" || !("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP"; u.rate = 0.82; u.pitch = 1;
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}
export function blip(ok: boolean) {
  if (!useStore.getState().audio || typeof window === "undefined") return;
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
  } catch { /* audio unsupported — visual feedback tetap jalan */ }
}