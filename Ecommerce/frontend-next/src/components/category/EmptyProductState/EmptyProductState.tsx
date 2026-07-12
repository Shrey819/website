import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";

type EmptyProductStateProps = {
  categoryHref: string;
};

export default function EmptyProductState({ categoryHref }: EmptyProductStateProps) {
  return (
    <section id={UI_IDS.categoryEmptyState} className="grid gap-4 rounded-xl border border-dashed border-[var(--border)] bg-white p-6 text-center" aria-labelledby="empty-products-title">
      <div className="grid gap-2">
        <h2 id="empty-products-title" className="text-2xl font-black text-[var(--navy)]">
          No products match these filters
        </h2>
        <p className="mx-auto max-w-xl text-sm leading-7 text-[var(--muted)]">
          Try clearing filters or widening the selected price, stock, brand or rating range.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Link className="button-link min-h-11 px-4" href={categoryHref}>
          Clear All Filters
        </Link>
        <Link className="button-link secondary-link min-h-11 px-4" href="/search">
          Browse All Products
        </Link>
      </div>
    </section>
  );
}
