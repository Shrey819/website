import type { ActiveFilterChip, BrandFilterOption, CategoryFilterState, PaginationState, PriceBounds, RatingFilter, SortOption, StockFilter } from "@/types/categoryFilters";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export const CATEGORY_PAGE_SIZE = 6;
export const CATEGORY_RESULTS_HASH = "category-results";

export const stockOptions: { value: StockFilter; label: string }[] = [
  { value: "all", label: "All availability" },
  { value: "in-stock", label: "In Stock" },
  { value: "out-of-stock", label: "Out of Stock" },
];

export const ratingOptions: { value: "" | RatingFilter; label: string }[] = [
  { value: "", label: "Any rating" },
  { value: 3, label: "3+ stars" },
  { value: 4, label: "4+ stars" },
  { value: 4.5, label: "4.5+ stars" },
];

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "rating-desc", label: "Rating: High to Low" },
];

const supportedRatings: RatingFilter[] = [3, 4, 4.5];
const supportedStocks: StockFilter[] = ["all", "in-stock", "out-of-stock"];
const supportedSorts: SortOption[] = ["relevance", "price-asc", "price-desc", "name-asc", "rating-desc"];

const firstValue = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

const allValues = (value: string | string[] | undefined) => {
  const values = Array.isArray(value) ? value : value ? [value] : [];
  return values.flatMap((item) => item.split(",")).map((item) => item.trim()).filter(Boolean);
};

const parsePrice = (value: string | string[] | undefined) => {
  const rawValue = firstValue(value);

  if (!rawValue) {
    return null;
  }

  const parsed = Number(rawValue);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
};

const parsePage = (value: string | string[] | undefined) => {
  const rawValue = firstValue(value);

  if (!rawValue) {
    return 1;
  }

  const parsed = Number(rawValue);
  return Number.isSafeInteger(parsed) && parsed > 0 && parsed < 10000 ? parsed : 1;
};

export const getCategoryPriceBounds = (products: Product[]): PriceBounds => {
  if (products.length === 0) {
    return { min: 0, max: 0 };
  }

  return {
    min: Math.floor(Math.min(...products.map((product) => product.price))),
    max: Math.ceil(Math.max(...products.map((product) => product.price))),
  };
};

export const getBrandOptions = (products: Product[]): BrandFilterOption[] => {
  const counts = products.reduce<Record<string, number>>((brandCounts, product) => {
    brandCounts[product.brand] = (brandCounts[product.brand] ?? 0) + 1;
    return brandCounts;
  }, {});

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((first, second) => first.name.localeCompare(second.name));
};

export const parseCategoryFilters = (
  searchParams: RawSearchParams,
  brandOptions: BrandFilterOption[],
): CategoryFilterState => {
  const availableBrands = new Map(brandOptions.map((brand) => [brand.name.toLowerCase(), brand.name]));
  const selectedBrands = Array.from(
    new Set(
      allValues(searchParams.brands)
        .map((brand) => availableBrands.get(brand.toLowerCase()))
        .filter((brand): brand is string => Boolean(brand)),
    ),
  ).sort((first, second) => first.localeCompare(second));

  let minPrice = parsePrice(searchParams.minPrice);
  let maxPrice = parsePrice(searchParams.maxPrice);

  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }

  const stockValue = firstValue(searchParams.stock) as StockFilter | undefined;
  const stock = stockValue && supportedStocks.includes(stockValue) ? stockValue : "all";

  const ratingValue = Number(firstValue(searchParams.rating));
  const rating = supportedRatings.includes(ratingValue as RatingFilter) ? (ratingValue as RatingFilter) : null;

  const sortValue = firstValue(searchParams.sort) as SortOption | undefined;
  const sort = sortValue && supportedSorts.includes(sortValue) ? sortValue : "relevance";

  return {
    brands: selectedBrands,
    minPrice,
    maxPrice,
    stock,
    rating,
    sort,
    page: parsePage(searchParams.page),
  };
};

export const applyCategoryFilters = (products: Product[], filters: CategoryFilterState) => {
  const selectedBrands = new Set(filters.brands);

  return products.filter((product) => {
    const matchesBrand = selectedBrands.size === 0 || selectedBrands.has(product.brand);
    const matchesMinPrice = filters.minPrice === null || product.price >= filters.minPrice;
    const matchesMaxPrice = filters.maxPrice === null || product.price <= filters.maxPrice;
    const matchesStock =
      filters.stock === "all" ||
      (filters.stock === "in-stock" && product.inStock) ||
      (filters.stock === "out-of-stock" && !product.inStock);
    const matchesRating = filters.rating === null || product.rating >= filters.rating;

    return matchesBrand && matchesMinPrice && matchesMaxPrice && matchesStock && matchesRating;
  });
};

const compareById = (first: Product, second: Product) => first.id.localeCompare(second.id);

export const sortCategoryProducts = (products: Product[], sort: SortOption) => {
  const sorted = [...products];

  switch (sort) {
    case "price-asc":
      return sorted.sort((first, second) => first.price - second.price || compareById(first, second));
    case "price-desc":
      return sorted.sort((first, second) => second.price - first.price || compareById(first, second));
    case "name-asc":
      return sorted.sort((first, second) => first.name.localeCompare(second.name) || compareById(first, second));
    case "rating-desc":
      return sorted.sort((first, second) => second.rating - first.rating || compareById(first, second));
    case "relevance":
    default:
      return sorted.sort(compareById);
  }
};

export const getPaginationState = (filteredCount: number, requestedPage: number): PaginationState => {
  if (filteredCount === 0) {
    return {
      pageSize: CATEGORY_PAGE_SIZE,
      totalPages: 0,
      currentPage: 1,
      startItem: 0,
      endItem: 0,
    };
  }

  const totalPages = Math.max(1, Math.ceil(filteredCount / CATEGORY_PAGE_SIZE));
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);
  const startItem = (currentPage - 1) * CATEGORY_PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * CATEGORY_PAGE_SIZE, filteredCount);

  return {
    pageSize: CATEGORY_PAGE_SIZE,
    totalPages,
    currentPage,
    startItem,
    endItem,
  };
};

export const paginateProducts = <T>(items: T[], pagination: PaginationState) => {
  if (pagination.totalPages === 0) {
    return [];
  }

  const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
  return items.slice(startIndex, startIndex + pagination.pageSize);
};

export const buildCategoryHref = (
  categorySlug: string,
  filters: Partial<CategoryFilterState>,
  options: { hash?: string } = {},
) => {
  const params = new URLSearchParams();
  const brands = filters.brands?.filter(Boolean).sort((first, second) => first.localeCompare(second)) ?? [];

  if (brands.length > 0) {
    params.set("brands", brands.join(","));
  }

  if (filters.minPrice !== null && filters.minPrice !== undefined) {
    params.set("minPrice", String(filters.minPrice));
  }

  if (filters.maxPrice !== null && filters.maxPrice !== undefined) {
    params.set("maxPrice", String(filters.maxPrice));
  }

  if (filters.stock && filters.stock !== "all") {
    params.set("stock", filters.stock);
  }

  if (filters.rating !== null && filters.rating !== undefined) {
    params.set("rating", String(filters.rating));
  }

  if (filters.sort && filters.sort !== "relevance") {
    params.set("sort", filters.sort);
  }

  if (filters.page && filters.page > 1) {
    params.set("page", String(filters.page));
  }

  const query = params.toString();
  const hash = options.hash ? `#${options.hash}` : "";
  return query ? `/category/${categorySlug}?${query}${hash}` : `/category/${categorySlug}${hash}`;
};

export const hasActiveFilters = (filters: CategoryFilterState) =>
  filters.brands.length > 0 ||
  filters.minPrice !== null ||
  filters.maxPrice !== null ||
  filters.stock !== "all" ||
  filters.rating !== null ||
  filters.sort !== "relevance";

export const getActiveFilterChips = (categorySlug: string, filters: CategoryFilterState): ActiveFilterChip[] => {
  const chips: ActiveFilterChip[] = [];

  filters.brands.forEach((brand) => {
    chips.push({
      key: `brand-${brand}`,
      label: `Brand: ${brand}`,
      removeLabel: `Remove brand filter ${brand}`,
      href: buildCategoryHref(categorySlug, {
        ...filters,
        brands: filters.brands.filter((item) => item !== brand),
        page: 1,
      }, { hash: CATEGORY_RESULTS_HASH }),
    });
  });

  if (filters.minPrice !== null) {
    chips.push({
      key: "min-price",
      label: `Minimum: ${formatCurrency(filters.minPrice)}`,
      removeLabel: "Remove minimum price filter",
      href: buildCategoryHref(categorySlug, { ...filters, minPrice: null, page: 1 }, { hash: CATEGORY_RESULTS_HASH }),
    });
  }

  if (filters.maxPrice !== null) {
    chips.push({
      key: "max-price",
      label: `Maximum: ${formatCurrency(filters.maxPrice)}`,
      removeLabel: "Remove maximum price filter",
      href: buildCategoryHref(categorySlug, { ...filters, maxPrice: null, page: 1 }, { hash: CATEGORY_RESULTS_HASH }),
    });
  }

  if (filters.stock !== "all") {
    chips.push({
      key: "stock",
      label: filters.stock === "in-stock" ? "In Stock" : "Out of Stock",
      removeLabel: "Remove stock filter",
      href: buildCategoryHref(categorySlug, { ...filters, stock: "all", page: 1 }, { hash: CATEGORY_RESULTS_HASH }),
    });
  }

  if (filters.rating !== null) {
    chips.push({
      key: "rating",
      label: `Rating: ${filters.rating}+ stars`,
      removeLabel: "Remove minimum rating filter",
      href: buildCategoryHref(categorySlug, { ...filters, rating: null, page: 1 }, { hash: CATEGORY_RESULTS_HASH }),
    });
  }

  if (filters.sort !== "relevance") {
    const label = sortOptions.find((option) => option.value === filters.sort)?.label ?? "Selected sort";
    chips.push({
      key: "sort",
      label: `Sort: ${label}`,
      removeLabel: "Reset sorting to relevance",
      href: buildCategoryHref(categorySlug, { ...filters, sort: "relevance", page: 1 }, { hash: CATEGORY_RESULTS_HASH }),
    });
  }

  return chips;
};
