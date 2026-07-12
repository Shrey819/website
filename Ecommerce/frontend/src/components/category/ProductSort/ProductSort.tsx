import type { SortOption } from "../types";
import { UI_IDS } from "../../../constants/identifiers";
import { sortLabels } from "../types";

type ProductSortProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

const sortOptions = Object.entries(sortLabels) as [SortOption, string][];

const ProductSort = ({ value, onChange }: ProductSortProps) => {
  return (
    <label className="product-sort">
      <span>Sort by</span>
      <select id={UI_IDS.categorySort} value={value} onChange={(event) => onChange(event.target.value as SortOption)}>
        {sortOptions.map(([option, label]) => (
          <option key={option} value={option}>{label}</option>
        ))}
      </select>
    </label>
  );
};

export default ProductSort;



