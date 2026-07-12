import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";
import type { ActiveFilterChip } from "@/types/categoryFilters";

type ActiveFiltersProps = {
  chips: ActiveFilterChip[];
  clearHref: string;
};

export default function ActiveFilters({ chips, clearHref }: ActiveFiltersProps) {
  if (chips.length === 0) {
    return null;
  }

  return (
    <section id={UI_IDS.categoryActiveFilters} className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-white p-3" aria-label="Active filters">
      <span className="text-sm font-black text-[var(--navy)]">Active filters:</span>
      {chips.map((chip) => (
        <Link
          key={chip.key}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--blue)]/20 bg-[var(--blue)]/10 px-3 text-sm font-bold text-[var(--blue-dark)] hover:border-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          href={chip.href}
          aria-label={chip.removeLabel}
        >
          {chip.label}
          <span aria-hidden="true">x</span>
        </Link>
      ))}
      <Link className="inline-flex min-h-9 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-black text-[var(--navy)] hover:border-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]" href={clearHref}>
        Clear All
      </Link>
    </section>
  );
}
