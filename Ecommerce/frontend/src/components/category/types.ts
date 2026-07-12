export type StockFilter = "all" | "in" | "out";

export type SortOption = "relevance" | "price-asc" | "price-desc" | "name-asc" | "rating" | "newest";

export type CategoryFilters = {
  brands: string[];
  minPrice: string;
  maxPrice: string;
  stock: StockFilter;
  rating: string;
};

export const sortLabels: Record<SortOption, string> = {
  relevance: "Relevance",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "name-asc": "Name: A to Z",
  rating: "Rating",
  newest: "Newest",
};
