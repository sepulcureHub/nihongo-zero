import { getSupabase } from "./supabase/client";
import { useStore, snapshot, type Data } from "./store";

const DEBOUNCE_MS = 2500;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSyncedJson = "";
let activeUid: string | null = null;

export function setActiveUser(uid: string | null) {
  activeUid = uid;
  lastSyncedJson = "";
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
}

export async function loadFromCloud(uid: string): Promise<void> {
  const sb = getSupabase();
  if (!sb) return;
  try {
    const { data, error } = await sb
      .from("user_progress")
      .select("data")
      .eq("user_id", uid)
      .maybeSingle();
    if (error || !data?.data || typeof data.data !== "object") return;
    const saved = data.data as Partial<Data>;
    useStore.getState().restoreAll(saved as Data);
    lastSyncedJson = JSON.stringify(snapshot());
  } catch { /* offline atau error jaringan — pakai data localStorage */ }
}

export async function saveToCloud(uid: string): Promise<void> {
  const sb = getSupabase();
  if (!sb) return;
  const data = snapshot();
  const json = JSON.stringify(data);
  if (json === lastSyncedJson) return;
  lastSyncedJson = json;
  try {
    await sb.from("user_progress").upsert(
      { user_id: uid, data, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    );
  } catch { /* simpan gagal — data tetap aman di localStorage */ }
}

export function scheduleSave(): void {
  if (!activeUid) return;
  if (saveTimer) clearTimeout(saveTimer);
  const uid = activeUid;
  saveTimer = setTimeout(() => { void saveToCloud(uid); }, DEBOUNCE_MS);
}

export async function flushSave(): Promise<void> {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (activeUid) await saveToCloud(activeUid);
}