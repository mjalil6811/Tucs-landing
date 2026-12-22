/**
 * Completa los marcadores {clave} de un texto del diccionario.
 * fill("Hola {brand}", { brand: "EVOTUC" }) → "Hola EVOTUC"
 * Un marcador sin valor queda tal cual, para que el error se vea.
 */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
