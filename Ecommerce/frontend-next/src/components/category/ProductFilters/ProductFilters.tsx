"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { UI_IDS } from "@/constants/identifiers";
import type { BrandFilterOption, CategoryFilterState, PriceBounds, RatingFilter, StockFilter } from "@/types/categoryFilters";
import { buildCategoryHref, CATEGORY_RESULTS_HASH, ratingOptions, stockOptions } from "@/utils/categoryFilters";

type ProductFiltersProps = {
  categorySlug: string;
  brandOptions: BrandFilterOption[];
  priceBounds: PriceBounds;
  currentFilters: CategoryFilterState;
  idPrefix: "desktop" | "mobile";
  onApplied?: () => void;
};

export default function ProductFilters({
  categorySlug,
  brandOptions,
  priceBounds,
  currentFilters,
  idPrefix,
  onApplied,
}: ProductFiltersProps) {
  const router = useRouter();
  const [brands, setBrands] = useState(currentFilters.brands);
  const [minPrice, setMinPrice] = useState(currentFilters.minPrice?.toString() ?? "");
  const [maxPrice, setMaxPrice] = useState(currentFilters.maxPrice?.toString() ?? "");
  const [stock, setStock] = useState<StockFilter>(currentFilters.stock);
  const [rating, setRating] = useState<"" | RatingFilter>(currentFilters.rating ?? "");

  const fieldId = (name: string) => `${idPrefix}-${categorySlug}-${name}`;
  const formId = `${UI_IDS.categoryFilterForm}-${idPrefix}`;

  const toggleBrand = (brand: string) => {
    setBrands((selectedBrands) =>
      selectedBrands.includes(brand)
        ? selectedBrands.filter((item) => item !== brand)
        : [...selectedBrands, brand].sort((first, second) => first.localeCompare(second)),
    );
  };

  const parsePriceInput = (value: string) => {
    if (!value.trim()) {
      return null;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(
      buildCategoryHref(categorySlug, {
        ...currentFilters,
        brands,
        minPrice: parsePriceInput(minPrice),
        maxPrice: parsePriceInput(maxPrice),
        stock,
        rating: rating === "" ? null : rating,
        page: 1,
      }, { hash: CATEGORY_RESULTS_HASH }),
    );
    onApplied?.();
  };

  return (
    <div className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-[0_10px_24px_rgba(11,31,53,0.05)] lg:sticky lg:top-36">
      <form id={formId} className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-1">
          <h2 className="text-lg font-black text-[var(--navy)]">Filters</h2>
          <p className="text-sm font-semibold text-[var(--muted)]">Refine products in this category.</p>
        </div>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-black text-[var(--navy)]">Brand</legend>
          <div className="grid gap-2">
            {brandOptions.map((brand) => {
              const id = fieldId(`brand-${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
              return (
                <label key={brand.name} className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold text-[var(--foreground)]" htmlFor={id}>
                  <span className="flex items-center gap-2">
                    <input
                      id={id}
                      className="size-4 accent-[var(--blue)]"
                      type="checkbox"
                      checked={brands.includes(brand.name)}
                      onChange={() => toggleBrand(brand.name)}
                    />
                    {brand.name}
                  </span>
                  <span className="text-xs font-black text-[var(--muted)]">{brand.count}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-black text-[var(--navy)]">Price</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <label className="grid gap-1 text-sm font-bold text-[var(--foreground)]" htmlFor={fieldId("min-price")}>
              Minimum price
              <input
                id={fieldId("min-price")}
                className="min-h-11 rounded-lg border border-[var(--border)] px-3 outline-none focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15"
                type="number"
                min="0"
                placeholder={String(priceBounds.min)}
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-bold text-[var(--foreground)]" htmlFor={fieldId("max-price")}>
              Maximum price
              <input
                id={fieldId("max-price")}
                className="min-h-11 rounded-lg border border-[var(--border)] px-3 outline-none focus:border-[var(--blue)] focus:ring-2 focus:ring-[var(--blue)]/15"
                type="number"
                min="0"
                placeholder={String(priceBounds.max)}
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-black text-[var(--navy)]">Availability</legend>
          {stockOptions.map((option) => (
            <label key={option.value} className="flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold" htmlFor={fieldId(`stock-${option.value}`)}>
              <input
                id={fieldId(`stock-${option.value}`)}
                className="size-4 accent-[var(--blue)]"
                type="radio"
                name={`${idPrefix}-${categorySlug}-stock`}
                checked={stock === option.value}
                onChange={() => setStock(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-black text-[var(--navy)]">Minimum rating</legend>
          {ratingOptions.map((option) => (
            <label key={String(option.value)} className="flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-bold" htmlFor={fieldId(`rating-${String(option.value || "any")}`)}>
              <input
                id={fieldId(`rating-${String(option.value || "any")}`)}
                className="size-4 accent-[var(--blue)]"
                type="radio"
                name={`${idPrefix}-${categorySlug}-rating`}
                checked={rating === option.value}
                onChange={() => setRating(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <div className="grid gap-2">
          <button className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--blue)] px-4 text-sm font-black text-white transition hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none" type="submit">
            Apply Filters
          </button>
          <Link className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-black text-[var(--navy)] hover:border-[var(--blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]" href={`/category/${categorySlug}#${CATEGORY_RESULTS_HASH}`} onClick={onApplied}>
            Reset / Clear All
          </Link>
        </div>
      </form>
    </div>
  );
}
