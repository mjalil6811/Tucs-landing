import { NextResponse, type NextRequest } from "next/server";

/**
 * Idiomas por URL:
 *   /…     → español (se sirve internamente desde /es/…, la URL no cambia)
 *   /en/…  → inglés
 * Las páginas viven en app/[lang]/. Ver lib/i18n/config.ts.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  // /es/… duplicaría la versión en español: redirige a la URL sin prefijo.
  // (Las imágenes para redes sí se sirven desde /es/opengraph-image.)
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    if (pathname.endsWith("/opengraph-image")) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/es" : `/es${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Todo menos archivos internos de Next, archivos con extensión
  // (imágenes, PDF, robots.txt, sitemap.xml) y el ícono de Apple.
  matcher: ["/((?!_next/|api/|apple-icon|.*\\..*).*)"],
};
