import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import ActiveFilters from "../../components/category/ActiveFilters";
import CategoryHeader from "../../components/category/CategoryHeader";
import EmptyProductState from "../../components/category/EmptyProductState";
import MobileFilterDrawer from "../../components/category/MobileFilterDrawer";
import Pagination from "../../components/category/Pagination";
import ProductFilters from "../../components/category/ProductFilters";
import ProductSort from "../../components/category/ProductSort";
import type { CategoryFilters, SortOption, StockFilter } from "../../components/category/types";
import { sortLabels } from "../../components/category/types";
import { UI_IDS } from "../../constants/identifiers";
import Breadcrumb from "../../components/layout/Breadcrumb";
import Sidebar from "../../components/layout/Sidebar";
import ProductCard from "../../components/product/ProductCard";
import ProductGrid from "../../components/product/ProductGrid";
import { categories } from "../../data/categories";
import { products } from "../../data/products";
import type { Product } from "../../types/product";

const productsPerPage = 8;
const stockValues: StockFilter[] = ["all", "in", "out"];
const sortValues: SortOption[] = ["relevance", "price-asc", "price-desc", "name-asc", "rating", "newest"];
const ratingValues = ["3", "3.5", "4", "4.5"];

const getPositivePrice = (value: string | null) => {
  if (!value) {
    return "";
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? String(parsed) : "";
};

const getSort = (value: string | null): SortOption => {
  return value && sortValues.includes(value as SortOption) ? (value as SortOption) : "relevance";
};

const getStock = (value: string | null): StockFilter => {
  return value && stockValues.includes(value as StockFilter) ? (value as StockFilter) : "all";
};

const getRating = (value: string | null) => {
  return value && ratingValues.includes(value) ? value : "";
};

const sortProducts = (items: Product[], sort: SortOption) => {
  const sorted = [...items];

  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "newest":
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    case "relevance":
    default:
      return sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
  }
};

const Category = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasMountedPageRef = useRef(false);

  const category = categories.find((item) => item.slug === slug);

  const categoryProducts = useMemo(
    () => products.filter((product) => product.categorySlug === category?.slug),
    [category?.slug],
  );

  const availableBrands = useMemo(
    () => Array.from(new Set(categoryProducts.map((product) => product.brand))).sort(),
    [categoryProducts],
  );

  const priceBounds = useMemo(() => {
    if (categoryProducts.length === 0) {
      return { min: 0, max: 0 };
    }

    return {
      min: Math.floor(Math.min(...categoryProducts.map((product) => product.price))),
      max: Math.ceil(Math.max(...categoryProducts.map((product) => product.price))),
    };
  }, [categoryProducts]);

  const filters = useMemo<CategoryFilters>(() => {
    const brands = (searchParams.get("brands") ?? "")
      .split(",")
      .map((brand) => brand.trim())
      .filter((brand) => availableBrands.includes(brand));

    return {
      brands,
      minPrice: getPositivePrice(searchParams.get("minPrice")),
      maxPrice: getPositivePrice(searchParams.get("maxPrice")),
      stock: getStock(searchParams.get("stock")),
      rating: getRating(searchParams.get("rating")),
    };
  }, [availableBrands, searchParams]);

  const sort = getSort(searchParams.get("sort"));
  const requestedPage = Number(searchParams.get("page"));
  const parsedPage = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const filteredProducts = useMemo(() => {
    const minPrice = filters.minPrice ? Number(filters.minPrice) : null;
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : null;
    const minRating = filters.rating ? Number(filters.rating) : null;

    return categoryProducts.filter((product) => {
      const matchesBrand = filters.brands.length === 0 || filters.brands.includes(product.brand);
      const matchesMin = minPrice === null || product.price >= minPrice;
      const matchesMax = maxPrice === null || product.price <= maxPrice;
      const matchesStock = filters.stock === "all" || (filters.stock === "in" ? product.inStock : !product.inStock);
      const matchesRating = minRating === null || product.rating >= minRating;

      return matchesBrand && matchesMin && matchesMax && matchesStock && matchesRating;
    });
  }, [categoryProducts, filters]);

  const sortedProducts = useMemo(() => sortProducts(filteredProducts, sort), [filteredProducts, sort]);
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / productsPerPage));
  const currentPage = Math.min(parsedPage, totalPages);
  const visibleProducts = sortedProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

  useEffect(() => {
    hasMountedPageRef.current = false;
  }, [category?.slug, filters.brands.join(","), filters.minPrice, filters.maxPrice, filters.stock, filters.rating, sort]);

  useEffect(() => {
    if (!hasMountedPageRef.current) {
      hasMountedPageRef.current = true;
      return;
    }

    resultsHeadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentPage]);

  const commitParams = (next: URLSearchParams, resetPage = true) => {
    if (resetPage) {
      next.delete("page");
    }

    setSearchParams(next);
  };

  const updateParam = (key: string, value: string, resetPage = true) => {
    const next = new URLSearchParams(searchParams);

    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    commitParams(next, resetPage);
  };

  const handleBrandToggle = (brand: string) => {
    const nextBrands = filters.brands.includes(brand)
      ? filters.brands.filter((item) => item !== brand)
      : [...filters.brands, brand].sort();

    updateParam("brands", nextBrands.join(","));
  };

  const handlePriceChange = (field: "minPrice" | "maxPrice", value: string) => {
    updateParam(field, getPositivePrice(value));
  };

  const handleStockChange = (value: StockFilter) => {
    updateParam("stock", value === "all" ? "" : value);
  };

  const handleRatingChange = (value: string) => {
    updateParam("rating", getRating(value));
  };

  const handleSortChange = (value: SortOption) => {
    updateParam("sort", value === "relevance" ? "" : value);
  };

  const handlePageChange = (page: number) => {
    const next = new URLSearchParams(searchParams);
    if (page <= 1) {
      next.delete("page");
    } else {
      next.set("page", String(page));
    }
    commitParams(next, false);
  };

  const clearAll = () => {
    setSearchParams(new URLSearchParams());
  };

  const clearField = (field: "minPrice" | "maxPrice" | "stock" | "rating" | "sort") => {
    updateParam(field, "");
  };

  const renderFilterControls = (formId: string) => (
    <ProductFilters
      filters={filters}
      availableBrands={availableBrands}
      priceBounds={priceBounds}
      onBrandToggle={handleBrandToggle}
      onPriceChange={handlePriceChange}
      onStockChange={handleStockChange}
      onRatingChange={handleRatingChange}
      onClearAll={clearAll}
      formId={formId}
    />
  );

  if (!category) {
    return (
      <div className="category-page">
        <Breadcrumb
          items={[
            { label: "Home", path: "/" },
            { label: "Category", path: "/search" },
            { label: "Not Found" },
          ]}
        />
        <section className="category-not-found">
          <span className="section-kicker">Category not found</span>
          <h1>We could not find that automation category</h1>
          <p>The category may have moved, or the link may be incorrect.</p>
          <Link to="/search" className="button button--primary">Browse All Products</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="category-page">
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Category", path: "/search" },
          { label: category.name },
        ]}
      />

      <CategoryHeader category={category} productCount={categoryProducts.length} />

      <div className="category-toolbar">
        <MobileFilterDrawer isOpen={isFilterOpen} onOpen={() => setIsFilterOpen(true)} onClose={() => setIsFilterOpen(false)}>
          {renderFilterControls(UI_IDS.mobileCategoryFilters)}
        </MobileFilterDrawer>
        <ProductSort value={sort} onChange={handleSortChange} />
      </div>

      <ActiveFilters
        filters={filters}
        sort={sort}
        onRemoveBrand={handleBrandToggle}
        onClearField={clearField}
        onClearAll={clearAll}
      />

      <div className="category-results-layout">
        <div className="category-sidebar">
          <Sidebar title="Filter Products">{renderFilterControls(UI_IDS.categoryFilters)}</Sidebar>
        </div>

        <section id={UI_IDS.categoryResults} className="category-results" aria-labelledby="category-results-title">
          <div className="category-results__head">
            <div>
              <h2 id="category-results-title" ref={resultsHeadingRef}>Product Results</h2>
              <p>
                Showing {visibleProducts.length} of {sortedProducts.length} products. Sort: {sortLabels[sort]}.
              </p>
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <>
              <ProductGrid>
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </ProductGrid>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          ) : (
            <EmptyProductState onReset={clearAll} />
          )}
        </section>
      </div>
    </div>
  );
};

export default Category;











