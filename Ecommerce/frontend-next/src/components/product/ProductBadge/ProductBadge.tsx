import type { ReactNode } from "react";

export type ProductBadgeVariant = "featured" | "new" | "sale" | "outOfStock";

type ProductBadgeProps = {
  variant: ProductBadgeVariant;
  children: ReactNode;
};

const variantClass: Record<ProductBadgeVariant, string> = {
  featured: "border-[var(--blue)]/20 bg-[var(--blue)]/10 text-[var(--blue-dark)]",
  new: "border-emerald-200 bg-emerald-50 text-emerald-700",
  sale: "border-[var(--accent)]/35 bg-[var(--accent)]/15 text-[#8a5a00]",
  outOfStock: "border-slate-300 bg-slate-100 text-slate-700",
};

export default function ProductBadge({ variant, children }: ProductBadgeProps) {
  return (
    <span className={`inline-flex min-h-7 items-center rounded-full border px-2.5 text-xs font-black ${variantClass[variant]}`}>
      {children}
    </span>
  );
}
