import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";
import type { CategoryFilterState, PaginationState } from "@/types/categoryFilters";
import { buildCategoryHref, CATEGORY_RESULTS_HASH } from "@/utils/categoryFilters";

type PaginationProps = {
  categorySlug: string;
  filters: CategoryFilterState;
  pagination: PaginationState;
};

const getPageItems = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);
  return Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((first, second) => first - second)
    .reduce<(number | "ellipsis")[]>((items, page) => {
      const previous = items[items.length - 1];
      if (typeof previous === "number" && page - previous > 1) {
        items.push("ellipsis");
      }
      items.push(page);
      return items;
    }, []);
};

export default function Pagination({ categorySlug, filters, pagination }: PaginationProps) {
  if (pagination.totalPages <= 1) {
    return null;
  }

  const pageItems = getPageItems(pagination.currentPage, pagination.totalPages);

  const hrefForPage = (page: number) =>
    buildCategoryHref(categorySlug, { ...filters, page }, { hash: CATEGORY_RESULTS_HASH });

  return (
    <nav id={UI_IDS.categoryPagination} className="rounded-xl border border-[var(--border)] bg-white p-4" aria-label="Product pagination">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--muted)]">
          Page {pagination.currentPage} of {pagination.totalPages}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {pagination.currentPage > 1 ? (
            <Link className="pagination-link" href={hrefForPage(pagination.currentPage - 1)} aria-label="Go to previous product page">
              Previous
            </Link>
          ) : (
            <span className="pagination-link-disabled" aria-disabled="true">
              Previous
            </span>
          )}

          {pageItems.map((item, index) =>
            item === "ellipsis" ? (
              <span key={`ellipsis-${index + 1}`} className="px-2 text-sm font-black text-[var(--muted)]" aria-hidden="true">
                ...
              </span>
            ) : item === pagination.currentPage ? (
              <span key={item} className="pagination-link-active" aria-current="page">
                {item}
              </span>
            ) : (
              <Link key={item} className="pagination-link" href={hrefForPage(item)} aria-label={`Go to product page ${item}`}>
                {item}
              </Link>
            ),
          )}

          {pagination.currentPage < pagination.totalPages ? (
            <Link className="pagination-link" href={hrefForPage(pagination.currentPage + 1)} aria-label="Go to next product page">
              Next
            </Link>
          ) : (
            <span className="pagination-link-disabled" aria-disabled="true">
              Next
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
