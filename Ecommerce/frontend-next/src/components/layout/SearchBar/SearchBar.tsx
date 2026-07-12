"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSearch } from "react-icons/fa";
import { UI_IDS } from "@/constants/identifiers";
import { categories } from "@/data/categories";

const allCategoriesValue = "all";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [categorySlug, setCategorySlug] = useState(allCategoriesValue);
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    const params = new URLSearchParams({ q: trimmedQuery });
    if (categorySlug !== allCategoriesValue) {
      params.set("category", categorySlug);
    }

    router.push(`/search?${params.toString()}`);
  };

  return (
    <form className="grid min-h-11 grid-cols-1 overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-sm focus-within:ring-2 focus-within:ring-[var(--blue)]/20 sm:grid-cols-[minmax(0,1fr)_180px_auto]" role="search" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor={UI_IDS.siteSearch}>Search products</label>
      <input
        id={UI_IDS.siteSearch}
        className="min-h-11 min-w-0 px-3 text-sm outline-none"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search sensors, PLCs, drives..."
      />

      <label className="sr-only" htmlFor={UI_IDS.searchCategory}>Select category</label>
      <select
        id={UI_IDS.searchCategory}
        className="min-h-11 border-t border-[var(--border)] bg-white px-3 text-sm outline-none sm:border-l sm:border-t-0"
        value={categorySlug}
        onChange={(event) => setCategorySlug(event.target.value)}
      >
        <option value={allCategoriesValue}>All Categories</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>{category.name}</option>
        ))}
      </select>

      <button className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--blue)] px-4 text-sm font-black text-white transition hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none" type="submit" aria-label="Search products">
        <FaSearch aria-hidden="true" />
        <span>Search</span>
      </button>
    </form>
  );
}
