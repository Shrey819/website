import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  variant?: "home" | "category";
};

export default function ProductGrid({ products, id, ariaLabel, ariaLabelledBy, variant = "home" }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div id={id} className="rounded-xl border border-dashed border-[var(--border)] bg-white p-6 text-center" role="status">
        <p className="mx-auto text-sm font-semibold text-[var(--muted)]">No products are available for this section yet.</p>
      </div>
    );
  }

  const gridClass = variant === "category" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-4 sm:grid-cols-2 xl:grid-cols-4";

  return (
    <div
      id={id}
      className={gridClass}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
