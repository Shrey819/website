import ProductSort from "@/components/category/ProductSort";
import { UI_IDS } from "@/constants/identifiers";
import type { CategoryFilterState } from "@/types/categoryFilters";

type CategoryResultsHeaderProps = {
  categoryName: string;
  filteredCount: number;
  totalCount: number;
  startItem: number;
  endItem: number;
  categorySlug: string;
  currentFilters: CategoryFilterState;
};

export default function CategoryResultsHeader({
  categoryName,
  filteredCount,
  totalCount,
  startItem,
  endItem,
  categorySlug,
  currentFilters,
}: CategoryResultsHeaderProps) {
  const countText =
    filteredCount === 0
      ? `No matching products from ${totalCount}`
      : filteredCount === totalCount
        ? `Showing ${startItem}-${endItem} of ${totalCount} products`
        : `Showing ${startItem}-${endItem} of ${filteredCount} matching products from ${totalCount}`;

  return (
    <section
      id={UI_IDS.categoryResults}
      className="grid gap-4 rounded-xl border border-[var(--border)] bg-white p-4 shadow-[0_10px_24px_rgba(11,31,53,0.05)] md:grid-cols-[1fr_auto] md:items-center"
      aria-labelledby="category-results-title"
    >
      <div className="grid gap-1">
        <h2 id="category-results-title" className="text-xl font-black text-[var(--navy)]">
          {categoryName} products
        </h2>
        <p className="text-sm font-semibold text-[var(--muted)]">{countText}</p>
      </div>

      <ProductSort categorySlug={categorySlug} currentFilters={currentFilters} />
    </section>
  );
}
