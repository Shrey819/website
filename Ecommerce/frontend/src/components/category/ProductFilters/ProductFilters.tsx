import type { CategoryFilters, StockFilter } from "../types";

type ProductFiltersProps = {
  filters: CategoryFilters;
  availableBrands: string[];
  priceBounds: { min: number; max: number };
  onBrandToggle: (brand: string) => void;
  onPriceChange: (field: "minPrice" | "maxPrice", value: string) => void;
  onStockChange: (value: StockFilter) => void;
  onRatingChange: (value: string) => void;
  onClearAll: () => void;
  formId?: string;
};

const ratingOptions = ["4.5", "4", "3.5", "3"];

const ProductFilters = ({
  filters,
  availableBrands,
  priceBounds,
  onBrandToggle,
  onPriceChange,
  onStockChange,
  onRatingChange,
  onClearAll,
  formId,
}: ProductFiltersProps) => {
  const stockInputName = formId ? `${formId}-stock` : "stock";

  return (
    <form id={formId} className="product-filters" aria-label="Product filters" onSubmit={(event) => event.preventDefault()}>
      <div className="product-filters__head">
        <h3>Filters</h3>
        <button type="button" onClick={onClearAll}>Clear All</button>
      </div>

      <fieldset>
        <legend>Brand</legend>
        {availableBrands.map((brand) => (
          <label key={brand} className="filter-option">
            <input
              type="checkbox"
              checked={filters.brands.includes(brand)}
              onChange={() => onBrandToggle(brand)}
            />
            <span>{brand}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Price</legend>
        <div className="price-filter">
          <label>
            <span>Min</span>
            <input
              type="number"
              min={priceBounds.min}
              max={priceBounds.max}
              value={filters.minPrice}
              placeholder={String(priceBounds.min)}
              onChange={(event) => onPriceChange("minPrice", event.target.value)}
            />
          </label>
          <label>
            <span>Max</span>
            <input
              type="number"
              min={priceBounds.min}
              max={priceBounds.max}
              value={filters.maxPrice}
              placeholder={String(priceBounds.max)}
              onChange={(event) => onPriceChange("maxPrice", event.target.value)}
            />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Availability</legend>
        <label className="filter-option">
          <input type="radio" name={stockInputName} checked={filters.stock === "all"} onChange={() => onStockChange("all")} />
          <span>All stock</span>
        </label>
        <label className="filter-option">
          <input type="radio" name={stockInputName} checked={filters.stock === "in"} onChange={() => onStockChange("in")} />
          <span>In stock</span>
        </label>
        <label className="filter-option">
          <input type="radio" name={stockInputName} checked={filters.stock === "out"} onChange={() => onStockChange("out")} />
          <span>Out of stock</span>
        </label>
      </fieldset>

      <fieldset>
        <legend>Minimum rating</legend>
        <select value={filters.rating} onChange={(event) => onRatingChange(event.target.value)}>
          <option value="">Any rating</option>
          {ratingOptions.map((rating) => (
            <option key={rating} value={rating}>{rating}+ stars</option>
          ))}
        </select>
      </fieldset>
    </form>
  );
};

export default ProductFilters;



