import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_URL, SUPABASE_ANON_KEY, supabaseEnabled, isAuthRoute, PUBLIC_ROUTES } from "@/lib/supabase/env";

type CookieSet = { name: string; value: string; options?: Record<string, unknown> };

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_ROUTES.some(p => pathname === p || pathname.startsWith(`${p}/`));
  const isDemo = request.cookies.get("nz-demo")?.value === "1";

  // Demo mode: bypass Supabase auth sepenuhnya
  if (isDemo) {
    if (isAuthRoute(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/progres";
      url.search = "";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Supabase belum dikonfigurasi: proteksi semua halaman app
  if (!supabaseEnabled) {
    if (isPublic) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname)}&err=config`;
    return NextResponse.redirect(url);
  }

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

  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  if (user && isAuthRoute(pathname)) {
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