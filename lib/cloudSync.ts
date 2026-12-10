import { getSupabase } from "./supabase/client";
import { useStore, snapshot, type Data } from "./store";

const DEBOUNCE_MS = 2500;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSyncedJson = "";
let activeUid: string | null = null;
let lastSyncedAt = 0;
let lastError = "";
let busy = false;

const friendlyError = (raw: string): string => {
  const m = raw.toLowerCase();
  if (m.includes("permission denied") || m.includes("row-level security") || m.includes("new row violates") || m.includes("insufficient_privilege"))
    return "Akses ditolak oleh Supabase (permission/RLS). Jalankan skrip SQL perbaikan tabel di Supabase → SQL Editor, lalu coba lagi.";
  if (m.includes("does not exist") || m.includes("could not find") || m.includes("schema cache"))
    return "Tabel belum ada atau belum terbaca. Jalankan skrip SQL pembuatan tabel di Supabase → SQL Editor.";
  if (m.includes("jwt") || m.includes("token") || m.includes("expired"))
    return "Sesi login kedaluwarsa. Keluar lalu masuk lagi.";
  if (m.includes("fetch") || m.includes("network") || m.includes("failed to fetch") || m.includes("load failed"))
    return "Tidak bisa terhubung ke server. Periksa koneksi internet lu.";
  return raw;
};

export interface SyncInfo { uid: string | null; at: number; pending: boolean; busy: boolean; error: string }
export const syncInfo = (): SyncInfo => ({ uid: activeUid, at: lastSyncedAt, pending: !!saveTimer, busy, error: lastError });

export function setActiveUser(uid: string | null) {
  activeUid = uid;
  lastSyncedJson = "";
  lastError = "";
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
}
export async function loadFromCloud(uid: string): Promise<void> {
  const sb = getSupabase();
  if (!sb) return;
  busy = true;
  try {
    const { data, error } = await sb.from("user_progress").select("data").eq("user_id", uid).maybeSingle();
    if (error) { lastError = friendlyError(error.message ?? "Gagal memuat."); return; }
    if (data?.data && typeof data.data === "object") {
      useStore.getState().restoreAll(data.data as Partial<Data> as Data);
      lastSyncedJson = JSON.stringify(snapshot());
      lastSyncedAt = Date.now();
      lastError = "";
    }
  } catch { lastError = friendlyError("Gagal menghubungi server."); }
  finally { busy = false; }
}
export async function saveToCloud(uid: string): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;
  const data = snapshot();
  const json = JSON.stringify(data);
  if (json === lastSyncedJson) return true;
  busy = true;
  try {
    const { error } = await sb.from("user_progress").upsert(
      { user_id: uid, data, updated_at: new Date().toISOString() },
      { onConflict: "user_id" }
    );
    if (error) { lastError = friendlyError(error.message ?? "Gagal menyimpan."); return false; }
    lastSyncedJson = json;
    lastSyncedAt = Date.now();
    lastError = "";
    return true;
  } catch { lastError = friendlyError("Gagal menghubungi server."); return false; }
  finally { busy = false; }
}
export function scheduleSave(): void {
  if (!activeUid) return;
  if (saveTimer) clearTimeout(saveTimer);
  const uid = activeUid;
  saveTimer = setTimeout(() => { saveTimer = null; void saveToCloud(uid); }, DEBOUNCE_MS);
}
export async function flushSave(): Promise<boolean> {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (!activeUid) return false;
  return saveToCloud(activeUid);
}
// Menyimpan nama panggilan ke kolom profiles.display_name di Supabase.
// Baris profil sudah dibuat otomatis saat daftar lewat trigger, jadi cukup
// update — ini lebih andal dengan RLS daripada upsert.
export async function saveDisplayName(name: string): Promise<boolean> {
  const sb = getSupabase();
  if (!sb || !activeUid) return false;
  busy = true;
  try {
    const { error } = await sb.from("profiles")
      .update({ display_name: name, updated_at: new Date().toISOString() })
      .eq("id", activeUid);
    if (error) { lastError = friendlyError(error.message ?? "Gagal menyimpan nama."); return false; }
    lastError = "";
    return true;
  } catch { lastError = friendlyError("Gagal menghubungi server."); return false; }
  finally { busy = false; }
}
export interface CloudPeek { ok: boolean; count: number; at: number; sample: string[]; error: string }
export async function peekCloud(): Promise<CloudPeek> {
  const sb = getSupabase();
  if (!sb || !activeUid) return { ok: false, count: 0, at: 0, sample: [], error: "Masuk dulu untuk mengecek isi server." };
  try {
    const { data, error } = await sb.from("user_progress").select("data, updated_at").eq("user_id", activeUid).maybeSingle();
    if (error) return { ok: false, count: 0, at: 0, sample: [], error: friendlyError(error.message ?? "Gagal membaca server.") };
    if (!data) return { ok: true, count: 0, at: 0, sample: [], error: "" };
    const row = data as { data?: { vocab?: unknown }; updated_at?: string };
    const raw = row.data?.vocab;
    const list: { jp?: unknown }[] = Array.isArray(raw) ? raw : [];
    const t = row.updated_at ? Date.parse(row.updated_at) : 0;
    return { ok: true, count: list.length, at: Number.isFinite(t) ? t : 0, sample: list.slice(0, 8).map(v => (typeof v.jp === "string" ? v.jp : "—")), error: "" };
  } catch { return { ok: false, count: 0, at: 0, sample: [], error: friendlyError("Gagal menghubungi server.") }; }
}