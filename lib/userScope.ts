import { createJSONStorage } from "zustand/middleware";
import { useStore } from "./store";

const BASE = "nihongo-zero-v1";
const DEMO_KEY = "nihongo-zero-demo";
export const storageKeyFor = (uid: string | null) => (uid ? `${BASE}:u:${uid}` : BASE);

export async function scopeToUser(uid: string | null, demo = false) {
  if (demo) {
    // Demo: sessionStorage, bukan localStorage. Tutup tab = data hilang.
    useStore.persist.setOptions({
      name: DEMO_KEY,
      storage: createJSONStorage(() => sessionStorage)
    });
    useStore.setState(useStore.getInitialState());
    await useStore.persist.rehydrate();
    useStore.getState().migrateSrs();
    useStore.getState().migrateConv();
    return;
  }

  // Normal: localStorage scoped per user.
  const targetKey = storageKeyFor(uid);
  let savedState: Record<string, unknown> | null = null;
  try {
    const raw = localStorage.getItem(targetKey);
    if (raw) savedState = JSON.parse(raw)?.state ?? null;
  } catch { /* data korup, mulai fresh */ }

  useStore.persist.setOptions({
    name: targetKey,
    storage: createJSONStorage(() => localStorage)
  });
  useStore.setState(useStore.getInitialState());
  if (savedState) useStore.setState(savedState);
  useStore.getState().migrateSrs();
  useStore.getState().migrateConv();
}