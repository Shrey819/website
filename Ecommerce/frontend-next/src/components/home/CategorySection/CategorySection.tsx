import Link from "next/link";
import CategoryCard from "@/components/category/CategoryCard";
import { UI_IDS } from "@/constants/identifiers";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const getProductCount = (categorySlug: string) =>
  products.filter((product) => product.categorySlug === categorySlug).length;

export default function CategorySection() {
  return (
    <section id={UI_IDS.homeCategories} className="grid gap-6 py-4 sm:py-6" aria-labelledby="home-categories-title">
      <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end md:gap-6">
        <div className="grid gap-3">
          <span className="eyebrow">Product Categories</span>
          <h2 id="home-categories-title" className="max-w-3xl text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
            Automation parts organized by industrial application
          </h2>
          <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
            Find components by the role they play in your machine or control panel, from field detection to PLC control
            and motor speed management.
          </p>
        </div>
        <Link
          className="button-link min-h-11 w-fit bg-[var(--navy)] px-4 hover:bg-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          href="/search"
        >
          View All Products
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} productCount={getProductCount(category.slug)} />
        ))}
      </div>
    </section>
  );
}
