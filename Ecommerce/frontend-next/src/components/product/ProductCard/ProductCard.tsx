import Link from "next/link";
import { FaStar } from "react-icons/fa";
import ProductBadge from "@/components/product/ProductBadge";
import ProductCardActions from "@/components/product/ProductCardActions";
import type { Product } from "@/types/product";
import { formatCurrency } from "@/utils/formatCurrency";

type ProductCardProps = {
  product: Product;
};

const clampRating = (rating: number) => Math.min(5, Math.max(0, rating));

const getDiscountPercentage = (price: number, originalPrice?: number) => {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) {
    return null;
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export default function ProductCard({ product }: ProductCardProps) {
  const productHref = `/product/${product.id}`;
  const rating = clampRating(product.rating);
  const discountPercentage = getDiscountPercentage(product.price, product.originalPrice);
  const hasOriginalPrice = Boolean(product.originalPrice && product.originalPrice > product.price);

  return (
    <article className="group grid min-h-full grid-rows-[auto_1fr_auto] overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-[0_12px_28px_rgba(11,31,53,0.06)] transition hover:-translate-y-1 hover:border-[var(--blue)]/45 hover:shadow-[0_18px_38px_rgba(11,31,53,0.12)] focus-within:border-[var(--blue)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative border-b border-[var(--border)] bg-slate-50 p-4">
        <Link
          className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
          href={productHref}
          aria-label={`View ${product.name}`}
        >
          <ProductVisual product={product} />
        </Link>

        <div className="absolute left-4 top-4">
          {!product.inStock ? (
            <ProductBadge variant="outOfStock">Out of Stock</ProductBadge>
          ) : discountPercentage ? (
            <ProductBadge variant="sale">-{discountPercentage}%</ProductBadge>
          ) : product.featured ? (
            <ProductBadge variant="featured">Featured</ProductBadge>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.08em] text-[var(--muted)]">
          <span>{product.category}</span>
          <span aria-hidden="true">/</span>
          <span>{product.brand}</span>
        </div>

        <div className="grid gap-2">
          <h3 className="text-base font-black leading-snug text-[var(--navy)]">
            <Link
              className="transition hover:text-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
              href={productHref}
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-xs font-bold text-[var(--muted)]">SKU: {product.sku}</p>
          <p className="text-sm leading-6 text-[var(--muted)]">{product.shortDescription}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--navy)]" aria-label={`${rating.toFixed(1)} out of 5 rating from ${product.reviewCount} reviews`}>
            <FaStar aria-hidden="true" className="text-[var(--accent)]" />
            <span>{rating.toFixed(1)} out of 5</span>
            <span className="text-[var(--muted)]">({product.reviewCount})</span>
          </div>
          <span className={product.inStock ? "text-sm font-black text-emerald-700" : "text-sm font-black text-slate-600"}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <strong className="text-xl font-black text-[var(--navy)]">{formatCurrency(product.price)}</strong>
          {hasOriginalPrice ? (
            <s className="text-sm font-bold text-[var(--muted)]">{formatCurrency(product.originalPrice as number)}</s>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 border-t border-[var(--border)] p-4">
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-black text-[var(--navy)] transition hover:border-[var(--blue)] hover:bg-white hover:text-[var(--blue-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-reduce:transition-none"
          href={productHref}
        >
          View Product
        </Link>
        <ProductCardActions productName={product.name} inStock={product.inStock} />
      </div>
    </article>
  );
}

function ProductVisual({ product }: { product: Product }) {
  const visualTone = {
    sensors: {
      accent: "bg-[var(--blue)]",
      border: "border-[var(--blue)]/25",
      label: "Signal",
    },
    plcs: {
      accent: "bg-[var(--navy)]",
      border: "border-[var(--navy)]/20",
      label: "Logic",
    },
    drives: {
      accent: "bg-[var(--accent)]",
      border: "border-[var(--accent)]/35",
      label: "Motion",
    },
  }[product.categorySlug] ?? {
    accent: "bg-[var(--blue)]",
    border: "border-[var(--blue)]/25",
    label: "Part",
  };

  return (
    <div className={`grid min-h-44 overflow-hidden rounded-lg border ${visualTone.border} bg-white p-4`} aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-black text-[var(--navy)]">{visualTone.label}</span>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-black text-[var(--muted)]">{product.image}</span>
      </div>

      <div className="mt-5 grid grid-cols-[0.8fr_1.2fr] items-end gap-4">
        <div className="grid gap-2">
          <span className={`h-16 rounded-lg ${visualTone.accent}`} />
          <span className="h-4 rounded bg-slate-200" />
          <span className="h-4 w-3/4 rounded bg-slate-200" />
        </div>
        <div className="grid gap-2">
          {Array.from({ length: 8 }, (_, index) => (
            <span key={`${product.id}-terminal-${index + 1}`} className={index % 3 === 0 ? `h-4 rounded ${visualTone.accent}` : "h-4 rounded bg-slate-200"} />
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className={`size-2 rounded-full ${visualTone.accent}`} />
        <span className="h-2 flex-1 rounded-full bg-slate-200" />
        <span className="h-2 w-10 rounded-full bg-slate-300" />
      </div>
    </div>
  );
}
