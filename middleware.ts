import { NextRequest, NextResponse } from "next/server";

const protectedPath = (path: string) =>
  path === "/plans" ||
  ["/dashboard", "/billing", "/support", "/referrals", "/affiliate", "/account", "/admin"].some(
    (prefix) => path === prefix || path.startsWith(prefix + "/"),
  );

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let token = req.cookies.get("tp_session")?.value;
  const refreshToken = req.cookies.get("tp_refresh")?.value;
  let response = NextResponse.next();

  if (token && supabaseUrl && anonKey) {
    let valid = false;
    try {
      const check = await fetch(`${supabaseUrl}/auth/v1/user`, {
        headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      valid = check.ok;

      if (!valid && refreshToken) {
        const renewed = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=refresh_token`, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: anonKey },
          body: JSON.stringify({ refresh_token: refreshToken }),
          cache: "no-store",
        });

        if (renewed.ok) {
          const data = await renewed.json();
          if (typeof data.access_token === "string" && data.access_token.length > 0) {
            const accessToken: string = data.access_token;
            token = accessToken;
            response = NextResponse.next();
            response.cookies.set("tp_session", accessToken, {
              httpOnly: true,
              secure: process.env.NODE_ENV === "production",
              sameSite: "lax",
              path: "/",
              maxAge: typeof data.expires_in === "number" ? data.expires_in : 3600,
            });
            if (typeof data.refresh_token === "string" && data.refresh_token.length > 0) {
              response.cookies.set("tp_refresh", data.refresh_token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 24 * 30,
              });
            }
            const recheck = await fetch(`${supabaseUrl}/auth/v1/user`, {
              headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
              cache: "no-store",
            });
            valid = recheck.ok;
          }
        }
      }
    } catch {
      valid = false;
    }

    if (!valid) {
      token = undefined;
      response = NextResponse.next();
      response.cookies.delete("tp_session");
      response.cookies.delete("tp_refresh");
    }
  }

  if (protectedPath(path) && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if ((path === "/login" || path === "/register") && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return response;
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/billing/:path*",
    "/support/:path*",
    "/referrals/:path*",
    "/affiliate/:path*",
    "/account/:path*",
    "/admin/:path*",
    "/login",
    "/register",
    "/plans",
  ],
};
