import { UI_IDS } from "@/constants/identifiers";
import { brands } from "@/data/brands";
import { products } from "@/data/products";

const brandCounts = products.reduce<Record<string, number>>((counts, product) => {
  counts[product.brand] = (counts[product.brand] ?? 0) + 1;
  return counts;
}, {});

const displayedBrands = brands
  .filter((brand) => brandCounts[brand.name])
  .map((brand) => ({
    ...brand,
    productCount: brandCounts[brand.name],
  }))
  .sort((first, second) => first.name.localeCompare(second.name));

export default function BrandsSection() {
  return (
    <section id={UI_IDS.brandsSection} className="grid gap-6 py-4 sm:py-6" aria-labelledby="brands-section-title">
      <div className="grid gap-3">
        <span className="eyebrow">Brands in Our Catalogue</span>
        <h2 id="brands-section-title" className="max-w-3xl text-3xl font-black leading-tight text-[var(--navy)] sm:text-4xl">
          Product names organized by recognized industrial brands
        </h2>
        <p className="max-w-3xl text-base leading-7 text-[var(--muted)]">
          Browse catalogue entries that reference the brands currently present in the central product data.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" aria-label="Brands represented in product data">
        {displayedBrands.map((brand) => (
          <article
            key={brand.id}
            className="grid min-h-32 content-between rounded-xl border border-[var(--border)] bg-white p-4 shadow-[0_10px_24px_rgba(11,31,53,0.05)] transition hover:border-[var(--blue)]/35 hover:shadow-[0_14px_30px_rgba(11,31,53,0.09)] motion-reduce:transition-none"
          >
            <div className="grid size-11 place-items-center rounded-lg bg-[var(--surface)] text-sm font-black text-[var(--blue-dark)]" aria-hidden="true">
              {brand.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <h3 className="text-base font-black leading-tight text-[var(--navy)]">{brand.name}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--muted)]">{brand.productCount} products</p>
            </div>
          </article>
        ))}
      </div>

      <p className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-sm font-semibold text-[var(--muted)]">
        Brand names are shown for product identification. Availability may vary.
      </p>
    </section>
  );
}
