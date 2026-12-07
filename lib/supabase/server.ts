import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL, SUPABASE_ANON_KEY, supabaseEnabled } from "./env";

type CookieSet = { name: string; value: string; options?: Record<string, unknown> };
export async function getSupabaseServer(): Promise<SupabaseClient | null> {
  if (!supabaseEnabled) return null;
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list: CookieSet[]) => {
        try {
          for (const c of list) store.set(c.name, c.value, c.options ?? {});
        } catch { /* dipanggil dari Server Component — refresh session diurus middleware */ }
      }
    }
  });
}