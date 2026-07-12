export type StockFilter = "all" | "in-stock" | "out-of-stock";

export type SortOption = "relevance" | "price-asc" | "price-desc" | "name-asc" | "rating-desc";

export type RatingFilter = 3 | 4 | 4.5;

export type CategoryFilterState = {
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  stock: StockFilter;
  rating: RatingFilter | null;
  sort: SortOption;
  page: number;
};

export type BrandFilterOption = {
  name: string;
  count: number;
};

export type PriceBounds = {
  min: number;
  max: number;
};

export type ActiveFilterChip = {
  key: string;
  label: string;
  href: string;
  removeLabel: string;
};

export type PaginationState = {
  pageSize: number;
  totalPages: number;
  currentPage: number;
  startItem: number;
  endItem: number;
};
