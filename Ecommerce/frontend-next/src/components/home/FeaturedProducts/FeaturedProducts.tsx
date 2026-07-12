import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import { UI_IDS } from "@/constants/identifiers";
import { products } from "@/data/products";

const FEATURED_PRODUCT_LIMIT = 8;

const featuredProducts = products.filter((product) => product.featured).slice(0, FEATURED_PRODUCT_LIMIT);

export default function FeaturedProducts() {
  return (
    <section
      id={UI_IDS.featuredProducts}
      className="grid gap-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 lg:p-8"
      aria-labelledby="featured-products-title"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end md:gap-6">
        <div className="grid gap-3">
          <span className="eyebrow">Featured Products</span>
          <h2 id="featured-products-title" className="max-w-3xl text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
            Frequently requested automation parts
          </h2>
          <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
            A focused selection of sensors, PLC controls and drive components from the central product catalogue, ready
            for future cart and wishlist integration.
          </p>
        </div>
        <Link
          className="button-link min-h-11 w-fit bg-[var(--navy)] px-4 hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          href="/search"
        >
          View All Products
        </Link>
      </div>

      <ProductGrid id={UI_IDS.featuredProductGrid} products={featuredProducts} ariaLabelledBy="featured-products-title" />
    </section>
  );
}
