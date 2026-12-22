import { brand } from "@/lib/brand";
import type { Dictionary } from "@/lib/i18n";
import { BoltIcon, CheckIcon } from "@/components/ui/Icons";

/**
 * Franja oscura con los sellos de confianza. Con `showPartner` (solo en
 * /socios) muestra además "En alianza con GOU"; la home es solo EVOTUC.
 */
export default function AllianceBar({
  t,
  chips,
  showPartner = false,
}: {
  t: Dictionary["alliance"];
  chips: string[];
  showPartner?: boolean;
}) {
  return (
    <section
      aria-label={showPartner ? `${t.label} ${brand.partner.name}` : chips.join(" · ")}
      className="bg-ink py-5"
    >
      <div
        className={`container-evotuc flex flex-col items-center gap-4 text-paper sm:flex-row ${
          showPartner ? "justify-between" : "justify-center"
        }`}
      >
        {showPartner && (
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-paper/80">
            {t.label} <span className="font-bold text-volt">{brand.partner.name}</span>
          </p>
        )}
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {chips.map((chip, i) => {
            const Icon = i === 0 ? BoltIcon : CheckIcon;
            return (
              <li key={chip} className="flex items-center gap-2 text-sm text-paper/90">
                <Icon className="h-4 w-4 text-volt" />
                {chip}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
