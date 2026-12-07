import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_URL, SUPABASE_ANON_KEY, supabaseEnabled, isAuthRoute } from "@/lib/supabase/env";

type CookieSet = { name: string; value: string; options?: Record<string, unknown> };
const PUBLIC = ["/login", "/register", "/auth/callback", "/auth/reset"];

export async function middleware(request: NextRequest) {
  if (!supabaseEnabled) return NextResponse.next();

  let response = NextResponse.next({ request: { headers: request.headers } });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list: CookieSet[]) => {
        for (const c of list) request.cookies.set(c.name, c.value);
        response = NextResponse.next({ request: { headers: request.headers } });
        for (const c of list) response.cookies.set(c.name, c.value, c.options ?? {});
      }
    }
  });

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  const isPublic = PUBLIC.some(p => path === p || path.startsWith(`${p}/`));

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(path)}`;
    return NextResponse.redirect(url);
  }
  if (user && isAuthRoute(path)) {
    const url = request.nextUrl.clone();
    url.pathname = "/progres";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"]
};