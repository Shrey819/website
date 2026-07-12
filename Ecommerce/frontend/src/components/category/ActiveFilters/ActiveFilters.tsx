import type { CategoryFilters, SortOption } from "../types";
import { sortLabels } from "../types";

type ActiveFiltersProps = {
  filters: CategoryFilters;
  sort: SortOption;
  onRemoveBrand: (brand: string) => void;
  onClearField: (field: "minPrice" | "maxPrice" | "stock" | "rating" | "sort") => void;
  onClearAll: () => void;
};

const ActiveFilters = ({ filters, sort, onRemoveBrand, onClearField, onClearAll }: ActiveFiltersProps) => {
  const hasFilters =
    filters.brands.length > 0 ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.stock !== "all" ||
    filters.rating !== "" ||
    sort !== "relevance";

  if (!hasFilters) {
    return null;
  }

  return (
    <div className="active-filters" aria-label="Active filters">
      {filters.brands.map((brand) => (
        <button type="button" key={brand} onClick={() => onRemoveBrand(brand)}>
          Brand: {brand} <span aria-hidden="true">x</span>
        </button>
      ))}
      {filters.minPrice ? (
        <button type="button" onClick={() => onClearField("minPrice")}>Min: ${filters.minPrice} <span aria-hidden="true">x</span></button>
      ) : null}
      {filters.maxPrice ? (
        <button type="button" onClick={() => onClearField("maxPrice")}>Max: ${filters.maxPrice} <span aria-hidden="true">x</span></button>
      ) : null}
      {filters.stock !== "all" ? (
        <button type="button" onClick={() => onClearField("stock")}>{filters.stock === "in" ? "In stock" : "Out of stock"} <span aria-hidden="true">x</span></button>
      ) : null}
      {filters.rating ? (
        <button type="button" onClick={() => onClearField("rating")}>{filters.rating}+ stars <span aria-hidden="true">x</span></button>
      ) : null}
      {sort !== "relevance" ? (
        <button type="button" onClick={() => onClearField("sort")}>Sort: {sortLabels[sort]} <span aria-hidden="true">x</span></button>
      ) : null}
      <button type="button" className="active-filters__clear" onClick={onClearAll}>Clear All</button>
    </div>
  );
};

export default ActiveFilters;

