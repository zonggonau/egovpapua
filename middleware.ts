import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("next-auth.session-token")?.value || 
                req.cookies.get("__Secure-next-auth.session-token")?.value;

  // Route publik yang tidak perlu autentikasi
  const publicRoutes = ["/", "/login", "/portfolio", "/blog", "/pricing", "/contact", "/upload","/template"];
  const isPublicRoute = publicRoutes.includes(pathname) || 
                         pathname.startsWith("/blog/") || 
                         pathname.startsWith("/api/") ||
                         pathname.startsWith("/uploads/") ||
                         pathname.startsWith("/_next/") ||
                         pathname.includes("favicon.ico");

  // Jika route publik, izinkan akses
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Jika mengakses /admin
  if (pathname.startsWith("/admin")) {
    // Jika mengakses /admin tanpa path spesifik, alihkan ke dashboard
    if (pathname === "/admin") {
      // Jika sudah ada token (sudah login), alihkan ke dashboard
      if (token) {
        return NextResponse.redirect(new URL("/admin/dashboard", req.url));
      }
      // Jika belum ada token, alihkan ke login
      return NextResponse.redirect(new URL("/login", req.url));
    }
    
    // Untuk route admin lainnya, jika tidak ada token alihkan ke login
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    
    return NextResponse.next();
  }

  // Untuk route lain yang tidak dikenal, alihkan ke login
  return NextResponse.redirect(new URL("/login", req.url));
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
