export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabaseEnabled = SUPABASE_URL.startsWith("http") && SUPABASE_ANON_KEY.length > 20;
export const AUTH_ROUTES = ["/login", "/register", "/auth/reset"];
export const isAuthRoute = (path: string) => AUTH_ROUTES.some(p => path === p || path.startsWith(`${p}/`));