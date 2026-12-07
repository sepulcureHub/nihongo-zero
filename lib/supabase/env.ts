export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
export const SUPABASE_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

export type SupabaseStatus =
  | { ok: true }
  | { ok: false; reason: "missing-url" | "missing-key" | "invalid-url" | "invalid-key" };

export function getSupabaseStatus(): SupabaseStatus {
  if (!SUPABASE_URL) return { ok: false, reason: "missing-url" };
  if (!SUPABASE_ANON_KEY) return { ok: false, reason: "missing-key" };
  // Terima https (cloud) dan http (self-hosted / local dev)
  if (!/^https?:\/\//i.test(SUPABASE_URL) || SUPABASE_URL.length < 12) return { ok: false, reason: "invalid-url" };
  if (SUPABASE_ANON_KEY.length < 20) return { ok: false, reason: "invalid-key" };
  return { ok: true };
}

export const supabaseEnabled = getSupabaseStatus().ok === true;
export const supabaseStatus = getSupabaseStatus();

export const AUTH_ROUTES = ["/login", "/register", "/auth/reset"];
export const PUBLIC_ROUTES = ["/login", "/register", "/auth/callback", "/auth/reset"];
export const isAuthRoute = (path: string) => AUTH_ROUTES.some(p => path === p || path.startsWith(`${p}/`));

export const STATUS_MESSAGE: Record<Extract<SupabaseStatus, { ok: false }>["reason"], { title: string; body: string }> = {
  "missing-url": {
    title: "NEXT_PUBLIC_SUPABASE_URL belum diisi",
    body: "Tambahin baris NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co di file .env.local."
  },
  "missing-key": {
    title: "NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi",
    body: "Tambahin baris NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon public key> di file .env.local."
  },
  "invalid-url": {
    title: "Format URL Supabase tidak valid",
    body: "URL harus diawali https:// atau http:// (untuk local). Cek lagi di .env.local."
  },
  "invalid-key": {
    title: "Anon key terlalu pendek",
    body: "Anon key Supabase biasanya panjang (200+ karakter). Cek lagi di dashboard Supabase → Settings → API Keys."
  }
};