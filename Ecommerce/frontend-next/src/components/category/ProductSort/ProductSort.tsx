"use client";

import { useRouter } from "next/navigation";
import { UI_IDS } from "@/constants/identifiers";
import type { CategoryFilterState, SortOption } from "@/types/categoryFilters";
import { buildCategoryHref, CATEGORY_RESULTS_HASH, sortOptions } from "@/utils/categoryFilters";

type ProductSortProps = {
  categorySlug: string;
  currentFilters: CategoryFilterState;
};

export default function ProductSort({ categorySlug, currentFilters }: ProductSortProps) {
  const router = useRouter();

  return (
    <label className="grid gap-1 text-sm font-black text-[var(--navy)]" htmlFor={UI_IDS.categorySort}>
      Sort products
      <select
        id={UI_IDS.categorySort}
        className="min-h-11 min-w-56 rounded-lg border border-[var(--border)] bg-white px-3 text-sm font-bold text-[var(--foreground)] outline-none focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15"
        value={currentFilters.sort}
        onChange={(event) => {
          router.push(buildCategoryHref(categorySlug, { ...currentFilters, sort: event.target.value as SortOption, page: 1 }, { hash: CATEGORY_RESULTS_HASH }));
        }}
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
