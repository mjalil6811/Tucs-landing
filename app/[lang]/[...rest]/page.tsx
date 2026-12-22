import { notFound } from "next/navigation";

/*
 * Cualquier ruta que no existe (p. ej. /algo o /en/algo) cae acá y muestra
 * app/[lang]/not-found.tsx con el diseño del sitio, en vez del 404 genérico.
 */
export default function CatchAll() {
  notFound();
}
