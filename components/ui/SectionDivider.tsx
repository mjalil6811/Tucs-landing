import PulseLine from "./PulseLine";

/** Divisor entre secciones con el pulso de marca (sello visual que se repite). */
export default function SectionDivider() {
  return (
    <div className="relative h-10 w-full overflow-hidden" aria-hidden="true">
      <PulseLine className="absolute inset-0 h-full w-full" />
    </div>
  );
}
