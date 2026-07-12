import Link from "next/link";
import { UI_IDS } from "@/constants/identifiers";
import { categories } from "@/data/categories";

export default function ProductNotFound() {
  return (
    <section id={UI_IDS.productNotFound} className="page-shell">
      <div className="placeholder-panel text-center" aria-labelledby="product-not-found-title">
        <span className="eyebrow">Product lookup</span>
        <h1 id="product-not-found-title">Product Not Found</h1>
        <p className="mx-auto">
          The requested automation part could not be found. The product ID may be unavailable, mistyped, or no longer listed in the current catalogue.
        </p>

        <div className="link-row justify-center">
          <Link href="/">Return Home</Link>
          <Link className="secondary-link" href="/search">Browse Products</Link>
        </div>

        <div className="grid gap-3 pt-4">
          <h2 className="text-lg font-black text-[var(--navy)]">Browse categories</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Link key={category.slug} className="button-link secondary-link min-h-11 px-4" href={`/category/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
