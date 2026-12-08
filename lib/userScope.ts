import { createJSONStorage } from "zustand/middleware";
import { useStore } from "./store";

const BASE = "nihongo-zero-v1";
const DEMO_KEY = "nihongo-zero-demo";

// Storage khusus mode demo: hidup di memori (variabel modul), BUKAN di
// localStorage / sessionStorage / Supabase. Isunya hilang begitu halaman
// di-reload atau saat keluar demo, sesuai aturan demo: aktivitas tidak
// boleh tersimpan di mana pun.
const memory: Record<string, string> = {};
const memoryStorage = {
  getItem: (name: string) => memory[name] ?? null,
  setItem: (name: string, value: string) => { memory[name] = value; },
  removeItem: (name: string) => { delete memory[name]; }
};
const clearMemory = () => { for (const k of Object.keys(memory)) delete memory[k]; };

export const storageKeyFor = (uid: string | null) => (uid ? `${BASE}:u:${uid}` : BASE);

export async function scopeToUser(uid: string | null, demo = false) {
  if (demo) {
    // Demo selalu mulai dari state awal: kosakata & kalimat bawaan ada,
    // memori demo sebelumnya dibersihkan dulu supaya tidak ada sisa.
    clearMemory();
    useStore.persist.setOptions({ name: DEMO_KEY, storage: createJSONStorage(() => memoryStorage) });
    useStore.setState(useStore.getInitialState());
    useStore.getState().migrateSrs();
    useStore.getState().migrateConv();
    return;
  }

  // Keluar dari demo / akun terdaftar / guest: bersihkan sisa memori demo
  // supaya tidak ada jejak yang tertinggal di mana pun.
  clearMemory();
  const targetKey = storageKeyFor(uid);
  let savedState: Record<string, unknown> | null = null;
  try {
    const raw = localStorage.getItem(targetKey);
    if (raw) savedState = JSON.parse(raw)?.state ?? null;
  } catch { /* data korup, mulai dari awal */ }

  useStore.persist.setOptions({ name: targetKey, storage: createJSONStorage(() => localStorage) });
  useStore.setState(useStore.getInitialState());
  if (savedState) useStore.setState(savedState);
  useStore.getState().migrateSrs();
  useStore.getState().migrateConv();
}